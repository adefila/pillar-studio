// Cloudflare Worker entry. Static pages are served from ./dist as before; only POST /api/contact runs code here.
// It emails the enquiry to the studio inbox and sends the visitor a confirmation, through Cloudflare Email Service.

interface SendEmail {
  send(message: {
    to: string | string[];
    from: string | { email: string; name: string };
    subject: string;
    text: string;
    html?: string;
    replyTo?: string | { email: string; name: string };
  }): Promise<{ messageId: string }>;
}
interface Env {
  EMAIL: SendEmail;
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const STUDIO = 'hello@thepillarstudio.com';
const ALLOWED_ORIGINS = ['https://thepillarstudio.com', 'https://www.thepillarstudio.com', 'https://pillar-studio.samuel-cb7.workers.dev'];

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const line = (s: unknown, max: number) => String(s ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

async function handleContact(request: Request, env: Env): Promise<Response> {
  const origin = request.headers.get('Origin') ?? '';
  if (!ALLOWED_ORIGINS.includes(origin)) return json({ ok: false, error: 'forbidden' }, 403);

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const name = line(data.name, 100);
  const email = line(data.email, 200);
  const type = line(data.type, 60);
  const budget = line(data.budget, 80);
  const message = String(data.message ?? '').trim().slice(0, 4000);

  if (data.company) return json({ ok: true }); // honeypot: pretend success
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) return json({ ok: false, error: 'invalid' }, 422);

  const first = name.split(' ')[0];
  try {
    // 1) Enquiry to the studio inbox. Reply goes straight to the visitor.
    await env.EMAIL.send({
      to: STUDIO,
      from: { email: 'website@thepillarstudio.com', name: 'Pillar Studio website' },
      replyTo: { email, name },
      subject: `New enquiry from ${name}`,
      text: `${message}\n\nName: ${name}\nEmail: ${email}\nProject: ${type}\nBudget: ${budget}`,
      html: `<p style="white-space:pre-wrap">${esc(message)}</p><hr><p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Project:</b> ${esc(type)}<br><b>Budget:</b> ${esc(budget)}</p>`,
    });
  } catch (e) {
    const err = e as { code?: string; message?: string };
    console.error('studio email failed', err.code, err.message);
    return json({ ok: false, error: 'send_failed' }, 502);
  }

  try {
    // 2) Confirmation to the visitor. A failure here must not fail the enquiry, which is already delivered.
    await env.EMAIL.send({
      to: email,
      from: { email: STUDIO, name: 'Pillar Studio' },
      replyTo: STUDIO,
      subject: 'We got your message',
      text: `Hi ${first},\n\nThanks for getting in touch. We have your message and a real person will reply within one working day with next steps and a fixed price. The first call is free, with no obligation.\n\nWhat you sent us:\n${message}\n\nPillar Studio\nhttps://thepillarstudio.com`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#14110f"><p>Hi ${esc(first)},</p><p>Thanks for getting in touch. We have your message and a real person will reply within one working day with next steps and a fixed price. The first call is free, with no obligation.</p><p style="color:#6b6560">What you sent us:</p><blockquote style="margin:0;padding-left:12px;border-left:3px solid #de542d;white-space:pre-wrap">${esc(message)}</blockquote><p>Pillar Studio<br><a href="https://thepillarstudio.com">thepillarstudio.com</a></p></div>`,
    });
  } catch (e) {
    const err = e as { code?: string; message?: string };
    console.error('confirmation email failed', err.code, err.message);
    /* enquiry delivered; confirmation is best effort */
  }
  return json({ ok: true });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
