/**
 * Read-only analytics report.
 *   GET /api/stats?admin=<ADMIN_TOKEN>              -> JSON
 *   GET /api/stats?admin=<ADMIN_TOKEN>&format=html   -> simple dashboard
 *   GET /api/stats?admin=<ADMIN_TOKEN>&days=30       -> window size (default 30)
 *
 * Aggregates the page-view events written by /api/track (KV keys `v:<site>:<date>:...`).
 * Also reports how many email signups are sitting in the buffer.
 */

const SITE_LABELS = {
  sbp: 'sportsbirthdayparties.com',
  sbg: 'sportsbanquetguide.com',
  other: 'other',
};

const SUB_KEY = {
  sbp: 'subscribers.json',
  sbg: 'subscribers-sbg.json',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

async function collect(env, site, days) {
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const events = [];
  let cursor;
  for (let page = 0; page < 20; page++) {
    const res = await env.ANALYTICS.list({ prefix: `v:${site}:`, cursor, limit: 1000 });
    for (const k of res.keys) {
      const date = k.name.split(':')[2];
      if (date && date >= cutoff) events.push(k.name);
    }
    if (res.list_complete) break;
    cursor = res.cursor;
  }

  // Fetch values in batches.
  const records = [];
  for (let i = 0; i < events.length; i += 10) {
    const batch = events.slice(i, i + 10);
    const vals = await Promise.all(batch.map((k) => env.ANALYTICS.get(k).catch(() => null)));
    vals.forEach((v) => {
      if (!v) return;
      try {
        records.push(JSON.parse(v));
      } catch {}
    });
  }

  const paths = new Map();
  const refs = new Map();
  const byDay = new Map();
  const sessions = new Set();
  let mobile = 0;

  for (const r of records) {
    paths.set(r.p, (paths.get(r.p) || 0) + 1);
    refs.set(r.r || '(direct)', (refs.get(r.r || '(direct)') || 0) + 1);
    const day = String(r.t || '').slice(0, 10);
    byDay.set(day, (byDay.get(day) || 0) + 1);
    if (r.s) sessions.add(r.s);
    if (r.w && r.w < 768) mobile++;
  }

  const top = (map, n) =>
    [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => ({ key: k, views: v }));

  let subscribers = 0;
  try {
    const raw = await env.ANALYTICS.get(SUB_KEY[site] || '');
    if (raw) subscribers = (JSON.parse(raw) || []).length;
  } catch {}

  return {
    site,
    label: SITE_LABELS[site] || site,
    days,
    pageviews: records.length,
    sessions: sessions.size,
    mobilePercent: records.length ? Math.round((mobile / records.length) * 100) : 0,
    subscribers,
    byDay: [...byDay.entries()].sort().map(([date, views]) => ({ date, views })),
    topPages: top(paths, 15),
    topReferrers: top(refs, 10),
  };
}

export async function onRequestGet(context) {
  const { env, request } = context;
  const url = new URL(request.url);
  if (!env.ADMIN_TOKEN || url.searchParams.get('admin') !== env.ADMIN_TOKEN) {
    return json({ ok: false, error: 'unauthorized' }, 401);
  }

  const days = Math.min(Math.max(Number(url.searchParams.get('days')) || 30, 1), 120);
  const sites = (url.searchParams.get('site') || 'sbp,sbg').split(',').filter((s) => SITE_LABELS[s]);
  const reports = [];
  for (const s of sites) reports.push(await collect(env, s, days));

  if (url.searchParams.get('format') === 'html') {
    const rows = (arr) => arr.map((x) => `<tr><td>${esc(x.key)}</td><td class="n">${x.views}</td></tr>`).join('');
    const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Traffic report</title><style>
body{font:15px/1.5 -apple-system,Segoe UI,Roboto,sans-serif;margin:0;padding:24px;background:#0f1115;color:#e8eaed}
h1{font-size:20px;margin:0 0 4px} h2{font-size:16px;margin:28px 0 8px;color:#9fb4cc}
.cards{display:flex;gap:12px;flex-wrap:wrap;margin:12px 0 4px}
.card{background:#181c23;border:1px solid #262c36;border-radius:10px;padding:12px 16px;min-width:120px}
.card b{display:block;font-size:22px} .card span{color:#8b98a8;font-size:12px;text-transform:uppercase;letter-spacing:.5px}
table{border-collapse:collapse;width:100%;margin:6px 0 16px;font-size:14px}
td,th{border-bottom:1px solid #262c36;padding:6px 8px;text-align:left} .n{text-align:right;color:#9fb4cc}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}@media(max-width:720px){.grid{grid-template-columns:1fr}}
.date{color:#8b98a8} .muted{color:#8b98a8;font-size:13px}
</style></head><body>
<h1>Traffic report</h1><p class="muted">Last ${days} days · cookie-free first-party tracking</p>
${reports
  .map(
    (r) => `<h2>${esc(r.label)}</h2>
<div class="cards">
  <div class="card"><b>${r.pageviews}</b><span>pageviews</span></div>
  <div class="card"><b>${r.sessions}</b><span>sessions</span></div>
  <div class="card"><b>${r.mobilePercent}%</b><span>mobile</span></div>
  <div class="card"><b>${r.subscribers}</b><span>email signups</span></div>
</div>
<div class="grid">
<div><h3>Top pages</h3><table><tr><th>Page</th><th class="n">Views</th></tr>${rows(r.topPages) || '<tr><td class="muted">no data yet</td><td></td></tr>'}</table></div>
<div><h3>Where they came from</h3><table><tr><th>Source</th><th class="n">Views</th></tr>${rows(r.topReferrers) || '<tr><td class="muted">no data yet</td><td></td></tr>'}</table></div>
</div>
<h3>By day</h3><table><tr><th>Date</th><th class="n">Views</th></tr>${r.byDay
    .map((d) => `<tr><td class="date">${d.date}</td><td class="n">${d.views}</td></tr>`)
    .join('') || '<tr><td class="muted">no data yet</td><td></td></tr>'}</table>`
  )
  .join('')}
</body></html>`;
    return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
  }

  return json({ ok: true, reports });
}
