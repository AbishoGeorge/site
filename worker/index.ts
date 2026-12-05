/**
 * Worker in front of the static site. POST /api/contact validates the contact form and emails it through Resend;
 * every other request is served from the built site in dist/.
 *
 * Secrets and variables (set in the Cloudflare dashboard, never in code):
 *   RESEND_API_KEY      secret: the Resend API key
 *   CONTACT_TO_EMAIL    where submissions are sent
 *   CONTACT_FROM_EMAIL  the sender, on a domain verified in Resend, e.g. "Databery <abisho@databery.com>"
 */

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

/** The fields the contact form sends, in the order they appear in the email. */
interface Field {
  key: string;
  label: string;
  required?: boolean;
  max: number;
  check?: (value: string) => string | null;
}

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const DOMAIN = /^(?!-)[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

const FIELDS: Field[] = [
  { key: 'name', label: 'Name', required: true, max: 100 },
  {
    key: 'email',
    label: 'Email',
    required: true,
    max: 254,
    check: (v) => (EMAIL.test(v) ? null : 'Enter a valid email address.'),
  },
  // Taken from the work email by the form, or typed in when the email is a personal one.
  {
    key: 'website',
    label: 'Website',
    required: true,
    max: 253,
    check: (v) => (DOMAIN.test(v) ? null : 'Enter a website like yourcompany.com.'),
  },
  // The answer to "What do you sell?", if given.
  { key: 'message', label: 'Message', max: 2000 },
];

const SUBJECT = 'Contact request';

// The honeypot input is hidden from people; anything typed into it came from a bot. Must match HONEYPOT_FIELD in
// src/components/contact/lead.ts.
const HONEYPOT = 'leave_blank';
const MAX_BODY = 16_000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

async function handleContact(request: Request, env: Env): Promise<Response> {
  if (!(request.headers.get('Content-Type') ?? '').includes('application/json')) {
    return json({ error: 'Send the form as JSON.' }, 415);
  }
  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ error: 'That message is too long.' }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: 'The form data could not be read.' }, 400);
  }

  // Quietly accept bot submissions so they don't retry, but send nothing.
  if (typeof body[HONEYPOT] === 'string' && body[HONEYPOT].trim() !== '') {
    // Logged, so a real message dropped by mistake shows up in the Worker's logs.
    console.warn('Dropped a form submission: the hidden honeypot field was filled in.', { type: body.type });
    return json({ ok: true });
  }

  if (body.type !== 'contact') {
    console.warn('Rejected a form submission of unknown type', body.type);
    return json({ error: 'Unknown form.' }, 400);
  }

  const values: { label: string; value: string }[] = [];
  let replyTo = '';
  let name = '';
  let website = '';
  for (const field of FIELDS) {
    const rawValue = body[field.key];
    if (rawValue !== undefined && typeof rawValue !== 'string') {
      return json({ error: `${field.label} must be text.`, field: field.key }, 400);
    }
    const value = (rawValue ?? '').trim();
    if (!value) {
      if (field.required) return json({ error: `${field.label} is required.`, field: field.key }, 400);
      continue;
    }
    if (value.length > field.max) {
      return json({ error: `${field.label} must be ${field.max} characters or fewer.`, field: field.key }, 400);
    }
    const problem = field.check?.(value);
    if (problem) return json({ error: problem, field: field.key }, 400);
    values.push({ label: field.label, value });
    if (field.key === 'email') replyTo = value;
    if (field.key === 'name') name = value;
    if (field.key === 'website') website = value;
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    console.error('Contact form is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.');
    return json({ error: "We couldn't send your message right now. Please email us instead." }, 503);
  }

  // Names never go into the subject line raw: strip anything that could break the header.
  const subject = `${SUBJECT} from ${name.replace(/[\r\n]+/g, ' ')} (${website})`;
  const text = values.map(({ label, value }) => `${label}: ${value}`).join('\n');
  const html = `<h2 style="font-family:sans-serif">${SUBJECT}</h2><table style="font-family:sans-serif;border-collapse:collapse">${values
    .map(
      ({ label, value }) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#64748b;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
    )
    .join('')}</table>`;

  let res: Response;
  try {
    res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: env.CONTACT_TO_EMAIL.split(',').map((s) => s.trim()).filter(Boolean),
        reply_to: replyTo,
        subject,
        text,
        html,
      }),
    });
  } catch (err) {
    console.error('Resend request failed', err);
    return json({ error: "We couldn't send your message right now. Please try again." }, 502);
  }
  if (!res.ok) {
    console.error('Resend rejected the email', res.status, await res.text());
    return json({ error: "We couldn't send your message right now. Please try again." }, 502);
  }
  // Resend's id for the email, to look it up in the Resend dashboard (Emails) and see whether it was delivered.
  const sent = (await res.json().catch(() => null)) as { id?: string } | null;
  console.log('Contact form emailed through Resend', { id: sent?.id });
  return json({ ok: true });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return json({ error: 'Use POST.' }, 405);
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
