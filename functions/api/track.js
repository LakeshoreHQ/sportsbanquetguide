/**
 * First-party, cookie-free page-view tracker.
 * POST /api/track  { p: path, r: referrer, s: sessionId, w: viewportWidth }
 *
 * Writes one KV entry per page view (unique keys, so no write races):
 *   v:<site>:<YYYY-MM-DD>:<timestamp>:<rand>  ->  { p, r, s, w, t }
 *
 * No cookies, no IP storage, no third-party scripts, no consent banner needed.
 * Entries auto-expire after 120 days.
 */

const TTL = 120 * 24 * 60 * 60;
const SITE_KEYS = {
  'sportsbirthdayparties.com': 'sbp',
  'sportsbanquetguide.com': 'sbg',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function siteKey(request) {
  let host = '';
  try {
    host = new URL(request.url).host.toLowerCase();
  } catch {}
  for (const [domain, key] of Object.entries(SITE_KEYS)) {
    if (host.includes(domain.split('.')[0])) {
      if (host.includes(domain)) return key;
    }
  }
  if (host.includes('sportsbirthdayparties')) return 'sbp';
  if (host.includes('sportsbanquetguide')) return 'sbg';
  return 'other';
}

function refHost(raw) {
  if (!raw || typeof raw !== 'string') return '';
  try {
    return new URL(raw).host.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body.p !== 'string') return json({ ok: false }, 400);

    const site = siteKey(request);
    const now = new Date();
    const date = now.toISOString().slice(0, 10);
    const key = `v:${site}:${date}:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`;

    await env.ANALYTICS.put(
      key,
      JSON.stringify({
        p: String(body.p).slice(0, 140),
        r: refHost(body.r).slice(0, 80),
        s: String(body.s || '').slice(0, 24),
        w: Number(body.w) || 0,
        t: now.toISOString(),
      }),
      { expirationTtl: TTL }
    );

    return json({ ok: true });
  } catch {
    // Never break a page view because of a tracking failure.
    return json({ ok: false }, 200);
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
    },
  });
}

export async function onRequestGet() {
  return json({ ok: false, error: 'POST only' }, 405);
}
