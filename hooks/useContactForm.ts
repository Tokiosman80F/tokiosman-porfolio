import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { sendContact } from "@/app/actions/contact";
import { ELAPSED, readContact, validateContact, type ContactErrors, type ContactField, type ContactState } from "@/lib/contact";
import { useTurnstile } from "./useTurnstile";

const initial: ContactState = { status: "idle" };

// Everything the contact form does, apart from its markup (components/sections/ContactForm.tsx): validates in
// the browser and focuses the first error, then sends to the server action, which validates again.
export function useContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const [clientErrors, setClientErrors] = useState<ContactErrors>({});
  const { widgetEl, render: renderTurnstile, reset: resetTurnstile } = useTurnstile();

  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  // A Turnstile token works once, so a failed send needs a new one before the visitor can retry
  useEffect(() => {
    if (state.status === "error") resetTurnstile();
  }, [state, resetTurnstile]);

  // Browser errors win; server errors show once a response is back (not while a new one is pending).
  const errors: ContactErrors = Object.keys(clientErrors).length
    ? clientErrors
    : state.status === "invalid" && !pending
      ? state.errors
      : {};

  // Always handled here, never as a native form action: React resets a form after its `action` runs,
  // which would wipe what the visitor typed when the server answers with an error.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const errs = validateContact(readContact(data));
    setClientErrors(errs);
    const first = Object.keys(errs)[0] as ContactField | undefined;
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    data.set(ELAPSED, String(Date.now() - shownAt.current));
    startTransition(() => action(data));
  };

  return { state, pending, errors, onSubmit, widgetEl, renderTurnstile };
}
