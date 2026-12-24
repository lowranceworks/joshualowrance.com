// Contact form endpoint: POST /api/contact.
//
// Browser -> origin check -> rate limit -> parse and size limits -> honeypot
// -> validation -> Email Service -> 200. Accepts JSON (the site's script) and
// urlencoded form posts (the same form without JavaScript, which gets a small
// HTML page back). Logs never include what a visitor wrote or who they are.
import { clean, honeypotField, validate, type ContactFields } from "../../../src/lib/contact.ts";

// The parts of the Workers runtime this uses.
export interface EmailAddress {
  email: string;
  name?: string;
}
export interface SendEmail {
  send(message: {
    to: string | EmailAddress;
    from: string | EmailAddress;
    replyTo?: string | EmailAddress;
    subject: string;
    text: string;
  }): Promise<{ messageId: string }>;
}
export interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}
export interface Env {
  EMAIL: SendEmail;
  RATE_LIMITER: RateLimit;
  CONTACT_TO: string;
  CONTACT_FROM: string;
  ALLOWED_ORIGINS: string; // comma-separated
}

const maxBody = 32 * 1024; // far above the field limits; anything bigger is not a real message
const site = "https://joshualowrance.com";

type Outcome = "sent" | "invalid" | "rate_limited" | "failed";

const baseHeaders = { "cache-control": "no-store", "x-content-type-options": "nosniff" };

const json = (status: number, body: Record<string, unknown>, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...baseHeaders, "content-type": "application/json; charset=utf-8", ...extra },
  });

// The no-JavaScript path: a plain page with the outcome and a way back.
const pages: Record<Outcome, [string, string]> = {
  sent: ["Message sent", "Thanks for reaching out. Your message has been sent."],
  invalid: ["Check your message", "Please go back and fill in your name, a valid email address, and a message."],
  rate_limited: ["Too many messages", "Please wait a minute before sending another message."],
  failed: [
    "Message not sent",
    "I couldn't send your message. Please try again or reach out directly at joshua@lowranceworks.com.",
  ],
};
const html = (status: number, outcome: Outcome) => {
  const [title, text] = pages[outcome];
  const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | Joshua Lowrance</title><style>body{font:1.05rem/1.6 system-ui,sans-serif;max-width:36rem;margin:15vh auto;padding:0 1.5rem;color:#16212c;background:#f1f2ee}a{color:#8a6512}</style></head><body><h1>${title}</h1><p>${text}</p><p><a href="${site}/contact">Back to the contact page</a></p></body></html>`;
  return new Response(body, {
    status,
    headers: {
      ...baseHeaders,
      "content-type": "text/html; charset=utf-8",
      "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'",
    },
  });
};

async function readBody(request: Request): Promise<string | null> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > maxBody) return null;
  const text = await request.text();
  return text.length > maxBody ? null : text;
}

export async function handle(request: Request, env: Env): Promise<Response> {
  const contentType = request.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");
  const reply = (status: number, outcome: Outcome, extra: Record<string, unknown> = {}) =>
    isJson ? json(status, { ok: outcome === "sent", ...(outcome === "sent" ? {} : { error: outcome }), ...extra }) : html(status, outcome);

  if (request.method !== "POST") return json(405, { ok: false, error: "method_not_allowed" }, { allow: "POST" });

  // Browsers send Origin on every POST. Anything else is not the site's form.
  const allowed = env.ALLOWED_ORIGINS.split(",").map((o) => o.trim());
  if (!allowed.includes(request.headers.get("origin") ?? "")) return json(403, { ok: false, error: "forbidden" });

  if (!isJson && !contentType.includes("application/x-www-form-urlencoded"))
    return json(415, { ok: false, error: "unsupported_media_type" });

  // The address is only a rate limit key; it is never stored or logged.
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  const { success } = await env.RATE_LIMITER.limit({ key: `contact:${ip}` });
  if (!success) return reply(429, "rate_limited");

  const body = await readBody(request);
  if (body === null) return json(413, { ok: false, error: "too_large" });

  let raw: Record<string, unknown>;
  try {
    raw = isJson ? JSON.parse(body) : Object.fromEntries(new URLSearchParams(body));
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("not an object");
  } catch {
    return reply(400, "invalid");
  }

  // A filled honeypot is a bot. Answer as if it worked so it learns nothing.
  if (typeof raw[honeypotField] === "string" && raw[honeypotField] !== "") return reply(200, "sent");

  const fields = clean(raw as Partial<Record<keyof ContactFields, unknown>>);
  const errors = validate(fields);
  if (Object.keys(errors).length) return reply(400, "invalid", { fields: errors });

  try {
    await env.EMAIL.send({
      to: env.CONTACT_TO,
      from: { email: env.CONTACT_FROM, name: "joshualowrance.com" },
      // The visitor's address goes in Reply-To only; the sender stays verified.
      replyTo: { email: fields.email, name: fields.name },
      subject: `New message from ${fields.name}`,
      text: `${fields.message}\n\n--\nFrom: ${fields.name} <${fields.email}>\nSent with the contact form on joshualowrance.com`,
    });
  } catch (error) {
    // Only the error code: the message and the sender stay out of the logs.
    console.error("contact: email send failed", (error as { code?: string }).code ?? "unknown");
    return reply(502, "failed");
  }
  return reply(200, "sent");
}

export default { fetch: handle };
