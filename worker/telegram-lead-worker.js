// Cloudflare Worker: приймає заявки з сайту і автоматично надсилає їх у Telegram через бота.
// Токен і chat id зберігаються в Settings → Variables and Secrets (НЕ в коді):
//   TG_TOKEN        — токен бота від @BotFather (тип Secret)
//   TG_CHAT_ID      — ваш id або id групи (наприклад 123456789 або -100…)
//   ALLOWED_ORIGIN  — (необов'язково) домени через кому; за замовчуванням нижче
const DEFAULT_ORIGINS = 'https://worldisyourit.com,https://www.worldisyourit.com,http://localhost:8080';
const MAX_FIELDS = 15, MAX_LEN = 1000;
const RATE = { max: 6, windowMs: 10 * 60 * 1000 }; // не більше 6 заявок з однієї IP за 10 хв
const hits = new Map();

const allowed = (env) => (env.ALLOWED_ORIGIN || DEFAULT_ORIGINS).split(',').map((s) => s.trim()).filter(Boolean);
const cors = (origin) => ({
  'Access-Control-Allow-Origin': origin || 'null',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  Vary: 'Origin',
});
const esc = (s) => String(s ?? '').slice(0, MAX_LEN).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const json = (obj, status, origin) => new Response(JSON.stringify(obj), { status, headers: { ...cors(origin), 'content-type': 'application/json' } });

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE.windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > RATE.max;
}

// Робимо контакти клікабельними: @нік → посилання на Telegram, email → mailto
function linkify(v) {
  const s = String(v).trim();
  if (/^@[a-zA-Z0-9_]{4,32}$/.test(s)) return `<a href="https://t.me/${s.slice(1)}">${esc(s)}</a>`;
  if (/^https?:\/\/t\.me\/[a-zA-Z0-9_]{4,32}$/.test(s)) return `<a href="${esc(s)}">${esc(s)}</a>`;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return `<a href="mailto:${esc(s)}">${esc(s)}</a>`;
  return esc(s);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const ok = allowed(env).includes(origin);

    if (request.method === 'GET') {
      return new Response(`Worker працює ✅\nTG_TOKEN: ${env.TG_TOKEN ? 'є' : 'НЕМАЄ'}\nTG_CHAT_ID: ${env.TG_CHAT_ID ? 'є' : 'НЕМАЄ'}`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
    if (request.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers: cors(ok ? origin : '') });
    if (request.method !== 'POST') return json({ ok: false }, 405, ok ? origin : '');
    if (!ok) return json({ ok: false, error: 'origin' }, 403, '');

    let body;
    try { body = await request.json(); } catch { return json({ ok: false }, 400, origin); }

    // Антиспам: заповнене приховане поле або форма надіслана миттєво після відкриття сторінки → тихо ігноруємо
    if (body.hp || (typeof body.t === 'number' && body.t < 1500)) return json({ ok: true }, 200, origin);
    if (limited(request.headers.get('CF-Connecting-IP') || 'x')) return json({ ok: false, error: 'rate' }, 429, origin);

    const rows = Object.entries(body.fields || {}).filter(([, v]) => v && String(v).trim()).slice(0, MAX_FIELDS);
    if (!rows.length) return json({ ok: false }, 400, origin);

    const when = new Date().toLocaleString('uk-UA', { timeZone: 'Europe/Kyiv', dateStyle: 'short', timeStyle: 'short' });
    const text =
      `🔥 <b>Нова заявка</b> · ${esc(body.source)}\n\n` +
      rows.map(([k, v]) => `<b>${esc(k)}:</b> ${/контакт|email|telegram/i.test(k) ? linkify(v) : esc(v)}`).join('\n') +
      `\n\n🕒 ${when}\n🔗 ${esc(String(body.page || '').slice(0, 300))}`;

    const r = await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: env.TG_CHAT_ID, text: text.slice(0, 4000), parse_mode: 'HTML', disable_web_page_preview: true }),
    });
    return json({ ok: r.ok }, r.ok ? 200 : 502, origin);
  },
};
