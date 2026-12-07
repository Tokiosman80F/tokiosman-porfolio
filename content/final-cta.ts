import type { HighlightedText } from "@/components/ui/Highlight";
import { caseStudiesLive } from "./projects";
import { site } from "./site";

// Source: docs/cta.md (verbatim; main headline, not the alternative).

export const finalCta = {
  // "{month}" = the visitor's current month. Only show this while it's true (docs/cta.md).
  badge: "Booking projects for {month}",
  title: ["Have a project in mind but ", { highlight: "unsure", color: "green" }, " where to start?"] satisfies HighlightedText,
  lead: "One free 30-minute call is all it takes. We'll talk through your goals, and I'll tell you what to build, how long it takes, and what it costs, with a fixed quote within 24 hours. No pressure, no obligation.",
  primary: { label: "Book a free 30-min call", href: site.bookingUrl },
  secondary: caseStudiesLive ? { label: "See my work", href: "/#work" } : { label: "See my services", href: "/#all-services" },
  trust: ["Fixed price", "Direct with the developer", "Launch date agreed up front"],
};

export const projectTypes = ["Website", "Web app", "AI chatbot", "Custom"] as const;

export const contactForm = {
  heading: "Tell me about your project",
  subtext: "I'll reply within 24 hours.",
  fields: {
    name: { label: "Name", placeholder: "Your name" },
    email: { label: "Email", placeholder: "you@company.com" },
    projectType: { label: "Project type", placeholder: "Select a project type" },
    message: { label: "Message", placeholder: "What are you building, and when do you need it?" },
  },
  submit: "Send message",
  sending: "Sending…",
  success: {
    heading: "Thanks, {name}! 🎉",
    text: "Your message is in. I'll reply within 24 hours. In the meantime, feel free to book a call.",
    cta: { label: "Book a free call", href: site.bookingUrl },
  },
  // The send failed: what they typed is kept, and the direct channels are offered instead
  error: {
    text: "Sorry, your message didn't go through. Nothing you typed is lost. Try again, or reach me directly:",
    email: "email me",
    whatsapp: "message me on WhatsApp",
  },
  honeypot: "Leave this field empty",
  // DRAFT: no pre-ticked box; sending is the agreement, and the link says what happens to the data
  consent: { before: "By sending this, you agree to my", link: "Privacy Policy", href: "/privacy" },
  validation: {
    name: "Please enter your name.",
    email: "Please enter a valid email address.",
    projectType: "Please pick a project type.",
    message: "Please tell me a little about your project.",
  },
};

// The automatic reply a visitor gets after sending the form (plain-text email, from me)
export const autoReply = {
  subject: "Thanks for your message",
  text: (name: string) =>
    [
      `Hi ${name},`,
      "",
      "Thanks for getting in touch. I've got your message and I'll reply within 24 hours with a fixed quote or the next steps.",
      "",
      "If you'd rather talk sooner:",
      `Book a free 30-minute call: ${site.bookingUrl}`,
      `Message me on WhatsApp: ${site.whatsapp}`,
      "",
      "Toki",
      site.url,
    ].join("\n"),
};
