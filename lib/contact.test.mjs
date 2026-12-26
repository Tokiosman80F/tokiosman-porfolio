// Run: pnpm test
// The contact form's server action, start to finish. Resend, Turnstile and next/headers are stand-ins, so
// nothing is sent.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { beforeEach, test } from "node:test";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const stub = (code) => ({ url: `data:text/javascript,${encodeURIComponent(code)}`, shortCircuit: true });
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "next/headers") return stub("export const headers = async () => new Headers(globalThis.fake.headers);");
    if (specifier === "resend")
      return stub("export class Resend { emails = { send: async (m) => { globalThis.fake.sent.push(m); return { error: globalThis.fake.sendError }; } }; }");
    // "@/x" and "./x" the way the bundler reads them: from the project root, without the extension
    const base = specifier.startsWith("@/") ? new URL(specifier.slice(2), root) : specifier.startsWith(".") ? new URL(specifier, context.parentURL) : null;
    if (base && existsSync(fileURLToPath(base) + ".ts")) return next(`${base}.ts`, context);
    return next(specifier, context);
  },
});

delete process.env.KV_REST_API_URL; // in-memory rate limit
process.env.CONTACT_TO_EMAIL = "owner@example.com";
const { sendContact } = await import("../app/actions/contact.ts");
const { ELAPSED, HONEYPOT } = await import("./contact.ts");
const { projectTypes } = await import("../content/final-cta.ts");

let visitor = 0;
beforeEach(() => {
  globalThis.fake = { headers: { "x-forwarded-for": `10.0.0.${++visitor}` }, sent: [], sendError: null, human: true };
  globalThis.fetch = async () => Response.json({ success: globalThis.fake.human });
});

const send = (changes = {}) => {
  const form = new FormData();
  const fields = { name: "Ada", email: "ada@example.com", projectType: projectTypes[0], message: "I need a new website.", [ELAPSED]: "9000", "cf-turnstile-response": "token", ...changes };
  for (const [k, v] of Object.entries(fields)) form.set(k, v);
  return sendContact({ status: "idle" }, form);
};

test("a real enquiry reaches the owner, and the visitor gets a reply", async () => {
  assert.deepEqual(await send(), { status: "success", name: "Ada" });
  const [notify, reply] = fake.sent;
  assert.equal(notify.to, "owner@example.com");
  assert.equal(notify.replyTo, "ada@example.com");
  assert.match(notify.text, /I need a new website\./);
  assert.equal(reply.to, "ada@example.com");
});

test("missing or wrong fields come back as errors", async () => {
  const state = await send({ name: " ", email: "nope", message: "short", projectType: "made up" });
  assert.equal(state.status, "invalid");
  assert.deepEqual(Object.keys(state.errors).sort(), ["email", "message", "name", "projectType"]);
  assert.equal(fake.sent.length, 0);
});

test("bots send nothing: honeypot, too fast, failed Turnstile", async () => {
  assert.equal((await send({ [HONEYPOT]: "x" })).status, "success"); // looks accepted, so they don't retry
  assert.equal((await send({ [ELAPSED]: "500" })).status, "error");
  assert.equal((await send({ "cf-turnstile-response": "" })).status, "error");
  fake.human = false;
  assert.equal((await send()).status, "error");
  assert.equal(fake.sent.length, 0);
});

test("the sixth message in an hour from one address is refused", async () => {
  for (let i = 0; i < 5; i++) assert.equal((await send()).status, "success");
  assert.equal((await send()).status, "error");
  assert.equal(fake.sent.length, 10);
});

test("if the email can't be sent, the visitor is told", async (t) => {
  t.mock.method(console, "error", () => {});
  fake.sendError = { message: "down" };
  assert.equal((await send()).status, "error");
});
