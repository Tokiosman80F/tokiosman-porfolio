"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { autoReply } from "@/content/final-cta";
import { ELAPSED, HONEYPOT, MIN_FILL_MS, readContact, validateContact, type ContactData, type ContactState } from "@/lib/contact";
import { allow } from "@/lib/rate-limit";

// Contact form → email via Resend. Server-only env: RESEND_API_KEY, TURNSTILE_SECRET_KEY, CONTACT_TO_EMAIL
// (NEXT_PUBLIC_TURNSTILE_SITE_KEY is the public half, used by the widget). The sending domain must be
// verified in Resend.
// Spam guards, cheapest first: honeypot, fill time, rate limit, then Turnstile. Anything a real person could
// trip gets the error state (with email and WhatsApp links), not a fake success.
// Emails are plain text, so nothing a visitor types can inject HTML.

// ponytail: in-memory, so the count resets per serverless instance (and on every cold start or deploy).
// Enough to slow a single abuser; move to a shared store (e.g. Marketplace Redis) if the form is attacked.
const RATE_LIMIT = { max: 5, windowMs: 60 * 60 * 1000 };

const env = (k: string) => process.env[k]?.trim() || "";

async function passesTurnstile(form: FormData, ip: string) {
  const token = String(form.get("cf-turnstile-response") ?? "");
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: env("TURNSTILE_SECRET_KEY"), response: token, remoteip: ip }),
      signal: AbortSignal.timeout(5_000),
    });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch (e) {
    console.error("[contact] Turnstile:", e);
    return false;
  }
}

async function sendEmails(d: ContactData, pageUrl: string) {
  const resend = new Resend(env("RESEND_API_KEY"));

  const notify = await resend.emails.send({
    from: "Toki Osman Website <hello@tokiosman.com>",
    to: env("CONTACT_TO_EMAIL"),
    replyTo: d.email,
    subject: `New enquiry: ${d.name}`,
    text: [
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Project type: ${d.projectType}`,
      `Page: ${pageUrl || "unknown"}`,
      `Time: ${new Date().toISOString()}`,
      "",
      d.message,
    ].join("\n"),
  });
  if (notify.error) throw new Error(`Resend notification: ${notify.error.message}`);

  // The enquiry has reached me by now, so a failed auto-reply is logged, not shown to the visitor
  const reply = await resend.emails.send({
    from: "Toki Osman <hello@tokiosman.com>",
    to: d.email,
    subject: autoReply.subject,
    text: autoReply.text(d.name),
  });
  if (reply.error) console.error("[contact] Resend auto-reply:", reply.error.message);
}

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: people never see or fill this field; bots do. Pretend it worked so they don't retry.
  // Not named "company" or similar, so browser autofill can't fill it for a real visitor.
  if (String(form.get(HONEYPOT) ?? "")) return { status: "success", name: "" };

  const data = readContact(form);
  const errors = validateContact(data);
  if (Object.keys(errors).length) return { status: "invalid", errors };

  if (!(Number(form.get(ELAPSED)) >= MIN_FILL_MS)) return { status: "error" }; // missing counts as too fast
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(ip, RATE_LIMIT.max, RATE_LIMIT.windowMs)) return { status: "error" };
  if (!(await passesTurnstile(form, ip))) return { status: "error" };

  try {
    await sendEmails(data, (h.get("referer") ?? "").slice(0, 500));
    return { status: "success", name: data.name };
  } catch (e) {
    console.error("[contact] Resend:", e);
    return { status: "error" };
  }
}
