// Cloudflare Worker: приймає заявки з сайту і шле їх у Telegram.
// Токен і chat id зберігаються у Settings → Variables and Secrets (НЕ в коді):
//   TG_TOKEN        — токен бота від @BotFather (тип Secret)
//   TG_CHAT_ID      — id чату/групи (наприклад -5421259694)
//   ALLOWED_ORIGIN  — (необов'язково) https://ваш-домен.com
const cors = (env) => ({
  'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
});
const esc = (s) => String(s ?? '').slice(0, 900).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors(env) });
    if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: cors(env) });
    let body;
    try { body = await request.json(); } catch { return new Response('Bad Request', { status: 400, headers: cors(env) }); }
    const rows = Object.entries(body.fields || {}).filter(([, v]) => v).slice(0, 10);
    if (!rows.length) return new Response('Empty', { status: 400, headers: cors(env) });
    const text = `🆕 <b>Нова заявка · ${esc(body.source)}</b>\n\n` +
      rows.map(([k, v]) => `<b>${esc(k)}:</b> ${esc(v)}`).join('\n') +
      `\n\n🔗 ${esc(body.page)}`;
    const r = await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: env.TG_CHAT_ID, text, parse_mode: 'HTML', disable_web_page_preview: true }),
    });
    return new Response(JSON.stringify({ ok: r.ok }), {
      status: r.ok ? 200 : 502,
      headers: { ...cors(env), 'content-type': 'application/json' },
    });
  },
};
