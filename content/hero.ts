import { site } from "./site";

/** One line of an example plan: AI's wording, the part Toki cuts, and what he writes instead. */
export type PlanLine = { before: string; cut: string; fix: string; after?: string };
export type HeroNeed = {
  /** The visitor's problem, in their words */
  need: string;
  /** The service that solves it: its name, price and timeline come from content/service-pages.ts */
  slug: string;
  lines: PlanLine[];
  /** Toki's reason for the edits */
  note: string;
};

// DRAFT copy (2026-12-26). The claims come from the owner: AI speeds up every stage, Toki reviews everything that
// ships (content/process.ts), fixed price and direct contact (PRODUCT.md). The plans are examples, and say so.
export const hero = {
  eyebrow: "AI-native software engineer",
  // Set in two voices: the first line as a machine draft (mono), the second as the finished work (display)
  headline: { draft: "AI drafts it fast.", final: "I make it work for your business." },
  lead: "Tell me what's slowing you down. I design and build the software that fixes it, with AI as my tool and every line checked by me, at a price fixed before we start.",
  // The call is the main action (PRODUCT.md); services and prices are the secondary path
  primary: { label: "Book a free 30-min call", href: site.bookingUrl },
  secondary: { label: "See services and prices", href: "#all-services" },
  note: "You'll talk to me directly, from the first call to launch.",
  // The interactive sheet: pick a problem, see AI's draft plan with my edits on it
  plan: {
    question: "What's slowing you down?",
    example: "Example plan",
    draftKey: "AI's draft",
    editKey: "My edits",
    changedTo: "changed to",
    signature: "Toki",
    link: "See this service",
    needs: [
      {
        need: "We run on spreadsheets",
        slug: "web-app-development",
        lines: [
          { before: "Build a dashboard with ", cut: "14 screens", fix: "the 3 screens you open daily", after: "." },
          { before: "Ask the team to ", cut: "re-enter their data", fix: "import their spreadsheets", after: "." },
          { before: "Give each person a login that shows ", cut: "everything", fix: "only their own work", after: "." },
        ],
        note: "Start small. We add the rest once your team is using it.",
      },
      {
        need: "Leads slip away",
        slug: "crm-payments-automation",
        lines: [
          { before: "Send every enquiry to ", cut: "a shared inbox", fix: "your CRM, with an owner", after: "." },
          { before: "Reply to new leads ", cut: "within two days", fix: "right away, with a booking link", after: "." },
          { before: "Take deposits by ", cut: "bank transfer", fix: "card, as they book", after: "." },
        ],
        note: "The first reply often wins the job, so it shouldn't wait for you.",
      },
      {
        need: "Same questions, every day",
        slug: "ai-chatbot-for-website",
        lines: [
          { before: "Answer customers from ", cut: "the whole internet", fix: "your own documents", after: "." },
          { before: "When it isn't sure, ", cut: "make a best guess", fix: "pass the customer to you", after: "." },
          { before: "Show ", cut: "just the answer", fix: "the answer and its source", after: "." },
        ],
        note: "A wrong answer costs you more than no answer.",
      },
      {
        need: "Our website brings no work",
        slug: "nextjs-website-development",
        lines: [
          { before: "Open the page with ", cut: "our company story", fix: "what the customer gets", after: "." },
          { before: "Put the contact form ", cut: "on its own page", fix: "where people decide", after: "." },
          { before: "Test it on ", cut: "a big monitor", fix: "real phones and slow internet", after: "." },
        ],
        note: "Visitors decide in seconds. The first screen has to earn the rest.",
      },
    ] satisfies HeroNeed[],
  },
  trustedBy: {
    label: "20+ projects shipped in 3+ years, for clients and companies like these",
    clients: ["PICTURE TV", "REDAXIFY", "LOGIC MATRIX", "WEBERMELON", "EASYGROWDIGITAL"],
    // Logos from docs/ (trimmed and resized into public/clients). `name` shows next to logos that are only a
    // mark; Redaxify has no file: it is a vector redraw (RedaxifyLogo), the supplied logo was a 146×30 screenshot.
    logos: [
      { name: "Picture TV", src: "/clients/picture-tv.png", width: 480, height: 480, mark: true },
      { name: "Redaxify" },
      { name: "Logic Matrix", src: "/clients/logic-matrix-icon.png", width: 537, height: 492, mark: true },
      { name: "Webermelon", src: "/clients/webermelon.png", width: 600, height: 600, mark: true },
      { name: "easygrow", src: "/clients/easygrow.png", width: 792, height: 160 },
    ] as { name: string; src?: string; width?: number; height?: number; mark?: boolean }[],
  },
};
