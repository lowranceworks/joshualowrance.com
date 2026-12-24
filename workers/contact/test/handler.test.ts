import { test } from "node:test";
import assert from "node:assert/strict";
import { handle, type Env } from "../src/index.ts";

const origin = "https://joshualowrance.com";

function makeEnv(options: { failSend?: boolean } = {}) {
  const sent: Parameters<Env["EMAIL"]["send"]>[0][] = [];
  const hits = new Map<string, number>();
  const env: Env = {
    EMAIL: {
      async send(message) {
        if (options.failSend) throw Object.assign(new Error("boom"), { code: "E_SENDER_NOT_VERIFIED" });
        sent.push(message);
        return { messageId: "test" };
      },
    },
    RATE_LIMITER: {
      async limit({ key }) {
        const n = (hits.get(key) ?? 0) + 1;
        hits.set(key, n);
        return { success: n <= 3 };
      },
    },
    CONTACT_TO: "joshua@lowranceworks.com",
    CONTACT_FROM: "contact@joshualowrance.com",
    ALLOWED_ORIGINS: origin,
  };
  return { env, sent };
}

const valid = { name: "Ada Lovelace", email: "ada@example.com", message: "Hello there.\nSecond line." };

// Each request comes from a new address unless a test pins one, so only the
// rate limit test runs into the limiter.
let nextIp = 1;

function post(body: unknown, init: { headers?: Record<string, string>; raw?: string; ip?: string } = {}) {
  return new Request("https://joshualowrance.com/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin,
      "cf-connecting-ip": init.ip ?? `203.0.113.${nextIp++}`,
      ...init.headers,
    },
    body: init.raw ?? JSON.stringify(body),
  });
}

test("sends a valid message with a verified sender and the visitor as Reply-To", async () => {
  const { env, sent } = makeEnv();
  const res = await handle(post(valid), env);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "joshua@lowranceworks.com");
  assert.deepEqual(sent[0].from, { email: "contact@joshualowrance.com", name: "joshualowrance.com" });
  assert.deepEqual(sent[0].replyTo, { email: "ada@example.com", name: "Ada Lovelace" });
  assert.equal(sent[0].subject, "New message from Ada Lovelace");
  assert.match(sent[0].text, /^Hello there\.\nSecond line\.\n\n--\nFrom: Ada Lovelace <ada@example.com>/);
  assert.equal(res.headers.get("cache-control"), "no-store");
});

test("rejects anything but POST", async () => {
  const { env } = makeEnv();
  const res = await handle(new Request("https://joshualowrance.com/api/contact"), env);
  assert.equal(res.status, 405);
  assert.equal(res.headers.get("allow"), "POST");
});

test("rejects other origins and requests without one", async () => {
  const { env, sent } = makeEnv();
  assert.equal((await handle(post(valid, { headers: { origin: "https://evil.example" } }), env)).status, 403);
  const noOrigin = new Request("https://joshualowrance.com/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(valid),
  });
  assert.equal((await handle(noOrigin, env)).status, 403);
  assert.equal(sent.length, 0);
});

test("rejects unsupported content types", async () => {
  const { env } = makeEnv();
  const res = await handle(post(valid, { headers: { "content-type": "text/plain" } }), env);
  assert.equal(res.status, 415);
});

test("requires all three fields", async () => {
  const { env, sent } = makeEnv();
  const res = await handle(post({ name: " ", email: "", message: "" }), env);
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(body.ok, false);
  assert.deepEqual(Object.keys(body.fields).sort(), ["email", "message", "name"]);
  assert.equal(sent.length, 0);
});

test("validates email addresses", async () => {
  const { env } = makeEnv();
  for (const email of ["ada", "ada@example", "ada@@example.com", "a b@example.com", "ada@example.com, eve@example.com", "<ada@example.com>"]) {
    const res = await handle(post({ ...valid, email }), env);
    assert.equal(res.status, 400, email);
    assert.ok((await res.json()).fields.email, email);
  }
});

test("enforces length limits", async () => {
  const { env } = makeEnv();
  const long = await handle(post({ ...valid, message: "x".repeat(5001) }), env);
  assert.equal(long.status, 400);
  assert.ok((await long.json()).fields.message);
  const longName = await handle(post({ ...valid, name: "x".repeat(101) }), env);
  assert.ok((await longName.json()).fields.name);
});

test("blocks email header injection", async () => {
  const { env, sent } = makeEnv();
  // Line breaks in the name collapse to spaces, so the subject stays one line.
  await handle(post({ ...valid, name: "Eve\r\nBcc: victim@example.com" }), env);
  assert.equal(sent[0].subject, "New message from Eve Bcc: victim@example.com");
  assert.doesNotMatch(sent[0].subject, /[\r\n]/);
  assert.doesNotMatch((sent[0].replyTo as { name: string }).name, /[\r\n]/);
  // Line breaks in the email make it invalid rather than a second header.
  const res = await handle(post({ ...valid, email: "eve@example.com\r\nBcc: victim@example.com" }), env);
  assert.equal(res.status, 400);
  assert.equal(sent.length, 1);
});

test("strips control characters from the message", async () => {
  const { env, sent } = makeEnv();
  await handle(post({ ...valid, message: "Hi\u0000\u0007 there\r\nbye" }), env);
  assert.equal(sent[0].text.split("\n\n--")[0], "Hi there\nbye");
});

test("a filled honeypot looks accepted but sends nothing", async () => {
  const { env, sent } = makeEnv();
  const res = await handle(post({ ...valid, website: "https://spam.example" }), env);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.length, 0);
});

test("rate limits by IP address", async () => {
  const { env, sent } = makeEnv();
  const ip = "192.0.2.10";
  for (let i = 0; i < 3; i++) assert.equal((await handle(post(valid, { ip }), env)).status, 200);
  const limited = await handle(post(valid, { ip }), env);
  assert.equal(limited.status, 429);
  assert.deepEqual(await limited.json(), { ok: false, error: "rate_limited" });
  assert.equal((await handle(post(valid, { ip: "198.51.100.7" }), env)).status, 200);
  assert.equal(sent.length, 4);
});

test("rejects oversized and malformed bodies", async () => {
  const { env } = makeEnv();
  assert.equal((await handle(post(null, { raw: JSON.stringify({ ...valid, message: "x".repeat(40_000) }) }), env)).status, 413);
  assert.equal((await handle(post(null, { raw: "{not json" }), env)).status, 400);
  assert.equal((await handle(post(null, { raw: "[1,2]" }), env)).status, 400);
});

test("reports a failed send without logging personal information", async () => {
  const { env } = makeEnv({ failSend: true });
  const logged: unknown[][] = [];
  const original = console.error;
  console.error = (...args: unknown[]) => logged.push(args);
  try {
    const res = await handle(post(valid, { ip: "203.0.113.250" }), env);
    assert.equal(res.status, 502);
    assert.deepEqual(await res.json(), { ok: false, error: "failed" });
  } finally {
    console.error = original;
  }
  const text = JSON.stringify(logged);
  assert.match(text, /E_SENDER_NOT_VERIFIED/);
  for (const value of Object.values(valid)) assert.ok(!text.includes(value.split("\n")[0]), "log leaked a field");
  assert.ok(!text.includes("203.0.113.250"), "log leaked the IP address");
});

test("a form post without JavaScript gets an HTML page back", async () => {
  const { env, sent } = makeEnv();
  const res = await handle(
    post(null, {
      headers: { "content-type": "application/x-www-form-urlencoded" },
      raw: new URLSearchParams({ ...valid, website: "" }).toString(),
    }),
    env,
  );
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type") ?? "", /text\/html/);
  assert.match(await res.text(), /Thanks for reaching out\. Your message has been sent\./);
  assert.equal(sent.length, 1);

  const bad = await handle(
    post(null, { headers: { "content-type": "application/x-www-form-urlencoded" }, raw: "name=&email=&message=" }),
    env,
  );
  assert.equal(bad.status, 400);
  assert.match(await bad.text(), /Check your message/);
});
