# CLAUDE.md

This file guides Claude Code when it works in this repository.

## Project overview

tokiosman.com is the portfolio and sales site for Toki Osman, a software engineer. Its job is to turn visitors into booked calls and project enquiries. It is deployed on Vercel.

- Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict, `@/*` → repo root)
- Tailwind CSS v4, CSS-first: tokens live in `app/globals.css` `@theme`, and there is no `tailwind.config`
- Lucide icons, Resend (contact email), Cloudflare Turnstile
- Package manager: **pnpm**

## Commands

```bash
pnpm dev                              # http://localhost:3000
pnpm build                            # production build (pages are statically prerendered)
pnpm lint                             # ESLint
npx tsc --noEmit                      # type check (run `next typegen` first if route types are missing)
pnpm test                             # contact form, rate-limit and tile-state tests (lib/*.test.mjs)
```

`node_modules` is a normal local install. If it is missing, run `pnpm install --frozen-lockfile`.

## Architecture

```
app/                 routes: / , /work, /work/[slug], /services/[slug], /blogs, /blogs/[slug], /privacy, /terms
  actions/contact.ts server action: honeypot, fill time, rate limit, Turnstile, then Resend email + auto-reply
  api/views/[slug]   blog view counter
components/layout/   Header, NavLinks, MobileDock, Footer, Logo, ThemeToggle, SplashLoader, WhatsAppButton
components/sections/ page sections (Hero, Services, About, Work, Process, Faq, FinalCta, …)
components/ui/       primitives (PlanButton, Button, SectionHeader, Eyebrow, Highlight, …)
content/             all copy and data as typed TS (site.ts holds name, contacts, bookingUrl)
hooks/               client hooks: contact form, Turnstile, section scroll-spy, header size, tile autoplay, in view, reduced motion
lib/                 cn(), contact validation, rate limit (Redis, in-memory fallback), tile-state reducers
public/              images, client logos, tech logos (public/logos), avatars
docs/                the owner's source notes and reference images
```

- Copy belongs in `content/*.ts`, never hard-coded in components.
- Pages are Server Components. Add `"use client"` only to small interactive islands.
- `caseStudiesLive` in `content/projects.ts` toggles the Work section, its links and the `/work` pages.
- Every booking button opens `site.bookingUrl` as a Cal.com modal (`components/BookingModal.tsx`). Keep booking buttons few (see DESIGN.md).

## Environment variables

`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, set in `.env.local` and in Vercel. `KV_REST_API_URL` and `KV_REST_API_TOKEN` (Upstash Redis, from the Vercel integration) hold the blog view counts and the contact form's rate limit; without them the site still works.

GitHub Actions (`.github/workflows/ci.yml`) runs lint, tests and the build on every push to `main` and every pull request.

## Conventions

- Follow `DESIGN.md` for every UI change. The code is the source of truth, so update DESIGN.md when the code changes.
- Use only design tokens: `--color-*: initial` removes Tailwind's default palette, so `bg-gray-*` and similar classes generate nothing.
- Merge classes with `cn()` from `lib/utils`. Put `leading-*` after a `text-*` size token, otherwise tailwind-merge drops it.
- Never branch the first render on `useReducedMotion()`, because it breaks hydration. Apply reduced motion in an effect.
- Real text meets WCAG AA in both the light and dark themes. Dark mode swaps tokens on `html[data-theme="dark"]` and uses no `dark:` variants.
- Product and audience context is in `PRODUCT.md`.
- Commit only when the user asks, and never push, stash, reset or check out unasked. Write every commit message as a [conventional commit](https://www.conventionalcommits.org): `type(scope): subject`, with type `feat`, `fix`, `perf`, `refactor`, `style`, `test`, `docs`, `ci`, `build` or `chore`. One kind of change per commit. This takes precedence over the commit advice in the Next.js block of AGENTS.md.

@AGENTS.md
