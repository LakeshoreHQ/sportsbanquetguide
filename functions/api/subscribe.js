/**
 * Email signup handler for SportsBanquetGuide.com (Cloudflare Pages Function).
 *
 * POST /api/subscribe              -> stores { email, at, src } in the KV buffer (key: subscribers-sbg.json)
 * GET  /api/subscribe              -> { ok, count } (public)
 * GET  /api/subscribe?admin=<token> -> { ok, count, subscribers } (private)
 *
 * The buffer is drained into a local file on this PC by scripts/sync-subscribers.js.
 */

const KEY = 'subscribers-sbg.json';

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' },
  });
}

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

async function readList(env) {
  try {
    const raw = await env.ANALYTICS.get(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    let email = '';
    let src = '';
    const type = request.headers.get('content-type') || '';
    if (type.includes('application/json')) {
      const body = await request.json().catch(() => ({}));
      email = body.email || '';
      src = body.src || '';
    } else {
      const form = await request.formData();
      email = form.get('email') || '';
      src = form.get('src') || '';
    }
    email = String(email).trim().toLowerCase();

    if (!email || !isValidEmail(email)) return json({ ok: false, error: 'invalid email' }, 400);

    const list = await readList(env);
    if (!list.some((s) => s.email === email)) {
      list.push({ email, at: new Date().toISOString(), src: String(src).slice(0, 60) || 'site' });
      await env.ANALYTICS.put(KEY, JSON.stringify(list));
    }

    return json({ ok: true, count: list.length });
  } catch {
    return json({ ok: false, error: 'server error' }, 500);
  }
}

export async function onRequestGet(context) {
  const { env, request } = context;
  const url = new URL(request.url);
  const list = await readList(env);
  if (env.ADMIN_TOKEN && url.searchParams.get('admin') === env.ADMIN_TOKEN) {
    if (url.searchParams.get('clear') === '1') {
      await env.ANALYTICS.delete(KEY);
      return json({ ok: true, cleared: true });
    }
    return json({ ok: true, count: list.length, subscribers: list });
  }
  return json({ ok: true, count: list.length });
}
