"use client";

import { useId } from "react";
import Link from "next/link";
import Script from "next/script";
import { ArrowRight, CalendarDays } from "lucide-react";
import { InkButtonFace, inkButton, PlanButton } from "@/components/ui/PlanButton";
import { contactForm as c, projectTypes } from "@/content/final-cta";
import { site } from "@/content/site";
import { useContactForm } from "@/hooks/useContactForm";
import { HONEYPOT, type ContactField } from "@/lib/contact";
import { cn } from "@/lib/utils";

// Secondary path beside the call (docs/cta.md), always open (user's choice). Validated in the browser first (errors linked with aria-describedby, focus moves to the
// first one), then again by the server action, which emails the enquiry via Resend. A hidden honeypot field
// and Cloudflare Turnstile catch bots; the Turnstile script loads only where this form renders.
// A failed send keeps what they typed and offers email and WhatsApp instead. The logic is in
// hooks/useContactForm.ts and hooks/useTurnstile.ts; this file is the markup.

const fieldClass = (invalid: boolean) =>
  cn(
    "mt-1.5 min-h-11 w-full rounded-lg border bg-paper-card px-unit-3 py-2.5 font-sans text-body-md text-ink-black placeholder:text-ink-muted",
    invalid ? "border-error" : "border-border-strong",
  );

export function ContactForm() {
  const { state, pending, errors, onSubmit, widgetEl, renderTurnstile } = useContactForm();
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;

  const describe = (f: ContactField) => (errors[f] ? id(`${f}-error`) : undefined);
  const error = (f: ContactField) =>
    errors[f] && (
      <p id={id(`${f}-error`)} className="mt-1 font-sans text-body-sm text-error">
        {errors[f]}
      </p>
    );
  const label = (f: ContactField) => (
    <label htmlFor={id(f)} className="font-sans text-body-sm font-medium text-ink-black">
      {c.fields[f].label}
    </label>
  );

  if (state.status === "success") {
    return (
      <div aria-live="polite" className="rounded-2xl bg-white p-unit-6 text-ink-black sm:p-unit-8">
        <p className="font-display text-headline-sm font-bold">
          {state.name ? c.success.heading.replace("{name}", state.name) : c.success.heading.replace(", {name}", "")}
        </p>
        <p className="mt-unit-2 font-sans text-body-md text-on-surface-variant">{c.success.text}</p>
        <div className="mt-unit-6">
          <PlanButton href={c.success.cta.href} label={c.success.cta.label} icon={CalendarDays} external />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-unit-6 text-ink-black sm:p-unit-8">
      <p className="font-display text-headline-sm font-bold">{c.heading}</p>
      <p className="mt-1 font-sans text-body-md text-on-surface-variant">{c.subtext}</p>

      <form
        onSubmit={onSubmit}
        noValidate
        className="relative mt-unit-6 space-y-unit-4"
      >
        {/* Honeypot: off-screen and skipped by keyboard and assistive tech; only bots fill it */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            {c.honeypot}
            <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="grid gap-unit-4 sm:grid-cols-2">
          <div>
            {label("name")}
            <input id={id("name")} name="name" type="text" autoComplete="name" required placeholder={c.fields.name.placeholder}
              aria-invalid={Boolean(errors.name)} aria-describedby={describe("name")} className={fieldClass(Boolean(errors.name))} />
            {error("name")}
          </div>
          <div>
            {label("email")}
            <input id={id("email")} name="email" type="email" autoComplete="email" required placeholder={c.fields.email.placeholder}
              aria-invalid={Boolean(errors.email)} aria-describedby={describe("email")} className={fieldClass(Boolean(errors.email))} />
            {error("email")}
          </div>
        </div>
        <div>
          {label("projectType")}
          <select id={id("projectType")} name="projectType" required defaultValue=""
            aria-invalid={Boolean(errors.projectType)} aria-describedby={describe("projectType")} className={fieldClass(Boolean(errors.projectType))}>
            <option value="" disabled>
              {c.fields.projectType.placeholder}
            </option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {error("projectType")}
        </div>
        <div>
          {label("message")}
          <textarea id={id("message")} name="message" rows={4} required placeholder={c.fields.message.placeholder}
            aria-invalid={Boolean(errors.message)} aria-describedby={describe("message")} className={cn(fieldClass(Boolean(errors.message)), "resize-y")} />
          {error("message")}
        </div>

        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onReady={renderTurnstile} />
        <div ref={widgetEl} />

        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          className={cn(inkButton(), "cursor-pointer disabled:cursor-wait disabled:opacity-70")}
        >
          <InkButtonFace icon={ArrowRight} label={pending ? c.sending : c.submit} />
        </button>

        <div aria-live="polite">
          {state.status === "error" && !pending && (
            <p className="font-sans text-body-sm text-error">
              {c.error.text}{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-ink-black underline underline-offset-2">
                {c.error.email}
              </a>{" "}
              ({site.email}) or{" "}
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink-black underline underline-offset-2">
                {c.error.whatsapp}
              </a>
              .
            </p>
          )}
        </div>
        <p className="font-sans text-body-sm text-ink-muted">
          {c.consent.before}{" "}
          <Link href={c.consent.href} className="font-medium text-ink-black underline underline-offset-2">
            {c.consent.link}
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
