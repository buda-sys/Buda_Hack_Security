/* ════════════════════════════════════════
   BUDA HACK SECURITY — POST /api/subscribe  (Vercel Serverless Function)

   Flow: same-origin check → JSON body validation → honeypot →
         Cloudflare Turnstile verification → Brevo double opt-in.

   Secrets live only in Vercel environment variables (see .env.example).
   Responses are deliberately generic: the endpoint never reveals whether
   an address is already subscribed.
════════════════════════════════════════ */
'use strict';

const BREVO_DOI_URL = 'https://api.brevo.com/v3/contacts/doubleOptinConfirmation';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

const MAX_EMAIL = 254;
const MAX_NAME = 60;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
/* Names end up in the confirmation email: refuse markup and links (spam relay abuse). */
const NAME_FORBIDDEN_RE = /[<>{}[\]\\]|https?:|:\/\/|www\./i;

const isProduction = () => process.env.VERCEL_ENV === 'production';

function reply(res, status, body) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.status(status).json(body);
}

function getConfig() {
  const cfg = {
    apiKey: process.env.BREVO_API_KEY,
    listId: Number.parseInt(process.env.BREVO_LIST_ID, 10),
    templateId: Number.parseInt(process.env.BREVO_DOI_TEMPLATE_ID, 10),
    redirectUrl: process.env.BREVO_DOI_REDIRECT_URL,
    turnstileSecret: process.env.TURNSTILE_SECRET_KEY
  };
  const missing = [];
  if (!cfg.apiKey) missing.push('BREVO_API_KEY');
  if (!Number.isInteger(cfg.listId)) missing.push('BREVO_LIST_ID');
  if (!Number.isInteger(cfg.templateId)) missing.push('BREVO_DOI_TEMPLATE_ID');
  if (!cfg.redirectUrl || !cfg.redirectUrl.startsWith('https://')) missing.push('BREVO_DOI_REDIRECT_URL');
  /* Never run without the captcha in production */
  if (!cfg.turnstileSecret && isProduction()) missing.push('TURNSTILE_SECRET_KEY');
  return { cfg, missing };
}

function isSameOrigin(req) {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!origin || !host) return false;
  try {
    if (new URL(origin).host !== host) return false;
  } catch (e) {
    return false;
  }
  const site = req.headers['sec-fetch-site'];
  return !site || site === 'same-origin';
}

function clientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '');
  return fwd.split(',')[0].trim() || undefined;
}

function cleanName(value) {
  if (value == null || value === '') return '';
  if (typeof value !== 'string') return null;
  const name = value.replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim();
  if (name.length > MAX_NAME || NAME_FORBIDDEN_RE.test(name)) return null;
  return name;
}

async function verifyTurnstile(secret, token, req) {
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  const form = new URLSearchParams({ secret, response: token });
  const ip = clientIp(req);
  if (ip) form.set('remoteip', ip);

  const res = await fetch(TURNSTILE_VERIFY_URL, {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(8000)
  });
  if (!res.ok) return false;
  const data = await res.json();
  if (!data.success) return false;
  /* In production the token must have been issued for this very host */
  if (isProduction() && data.hostname && data.hostname !== String(req.headers.host).split(':')[0]) return false;
  return true;
}

async function brevoDoubleOptIn(cfg, email, name) {
  const payload = {
    email,
    includeListIds: [cfg.listId],
    templateId: cfg.templateId,
    redirectionUrl: cfg.redirectUrl
  };
  if (name) payload.attributes = { FIRSTNAME: name };

  const res = await fetch(BREVO_DOI_URL, {
    method: 'POST',
    headers: {
      'api-key': cfg.apiKey,
      'accept': 'application/json',
      'content-type': 'application/json'
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000)
  });

  if (res.ok) return true;

  /* Existing contact: answer exactly like a new one (no account enumeration) */
  let code = '';
  try { code = (await res.json()).code || ''; } catch (e) {}
  if (res.status === 400 && code === 'duplicate_parameter') return true;

  console.error('[subscribe] Brevo error', res.status, code);
  return false;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(res, 405, { ok: false, error: 'method_not_allowed' });
  }
  if (!isSameOrigin(req)) {
    return reply(res, 403, { ok: false, error: 'forbidden' });
  }
  if (!String(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) {
    return reply(res, 415, { ok: false, error: 'unsupported_media_type' });
  }

  const body = (req.body && typeof req.body === 'object') ? req.body : null;
  if (!body) return reply(res, 400, { ok: false, error: 'invalid_request' });

  /* Honeypot: bots fill every field. Pretend success, do nothing. */
  if (body.website) return reply(res, 200, { ok: true });

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!email || email.length > MAX_EMAIL || !EMAIL_RE.test(email)) {
    return reply(res, 400, { ok: false, error: 'invalid_email' });
  }
  const name = cleanName(body.name);
  if (name === null) return reply(res, 400, { ok: false, error: 'invalid_name' });

  const { cfg, missing } = getConfig();
  if (missing.length) {
    console.error('[subscribe] Missing/invalid env vars:', missing.join(', '));
    return reply(res, 503, { ok: false, error: 'unavailable' });
  }

  try {
    if (cfg.turnstileSecret) {
      const human = await verifyTurnstile(cfg.turnstileSecret, body.token, req);
      if (!human) return reply(res, 400, { ok: false, error: 'captcha_failed' });
    }
    const ok = await brevoDoubleOptIn(cfg, email, name);
    if (!ok) return reply(res, 502, { ok: false, error: 'provider_error' });
    return reply(res, 200, { ok: true });
  } catch (err) {
    console.error('[subscribe] Unexpected error:', err && err.name);
    return reply(res, 502, { ok: false, error: 'provider_error' });
  }
};
