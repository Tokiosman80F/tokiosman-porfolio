# tokiosman.

Portfolio and sales site for **Toki Osman**, a full-stack developer who designs, builds and launches Next.js websites and web apps connected to CRM, payments, bookings and AI.

Domain: [tokiosman.com](https://tokiosman.com).

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) and React 19
- [Tailwind CSS v4](https://tailwindcss.com) with design tokens in `app/globals.css`
- TypeScript, [Lucide](https://lucide.dev) icons
- Fonts via `next/font`: Space Grotesk, Inter, JetBrains Mono, Sora (logo)
- Light and dark theme (token swap on `html[data-theme]`)

## Getting started

Requires Node.js 20+ and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm start    # serve the production build
pnpm lint
pnpm test     # contact form, rate limit and tile rules
```

## Environment variables

Needed by the contact form (`app/actions/contact.ts`), which emails each enquiry via Resend:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Sends the enquiry to me and the auto-reply to the visitor, from `hello@tokiosman.com` (the domain must be verified in Resend) |
| `CONTACT_TO_EMAIL` | Where enquiries are delivered |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile widget and its server-side check |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Optional. Upstash Redis for blog view counts and the form's rate limit (falls back to memory) |

Put them in `.env.local` for local development and in the Vercel project settings for production.

## Editing content

Copy lives in `content/*.ts`, sourced from the notes in `docs/`:

| File | Section |
| --- | --- |
| `site.ts` | Name, email, phone, WhatsApp, **booking link** (`bookingUrl`), page title and description |
| `hero.ts` | Landing hero, proof strip, client logos |
| `services.ts`, `pricing.ts`, `process.ts` | What I build, prices, how it works |
| `about.ts`, `projects.ts`, `testimonials.ts`, `faq.ts` | About, case studies, testimonials, FAQ |
| `final-cta.ts`, `footer.ts`, `navigation.ts` | Contact section, footer, nav links |

Case study pages (`/work/[slug]`) are generated from `content/projects.ts`; add `gallery`, `stack`, `challenge`, `approach`, `results` or `liveUrl` to a project to fill its page.

## Project structure

```
app/            routes, layout, global styles, server actions (contact form)
components/     layout (header, dock, footer), sections, ui primitives
content/        all site copy and data
hooks/          client hooks (contact form, navigation, tile autoplay)
lib/            contact-form validation, rate limit, tile-state reducers
public/         images, client logos, tech logos, avatars
docs/           source notes and reference images from the owner
```

Design and product context: [`DESIGN.md`](DESIGN.md) (design system), [`PRODUCT.md`](PRODUCT.md) (audience, positioning, principles).

## Before launch

- Set `bookingUrl` in `content/site.ts` to the real Cal.com event link (the "Book a call" buttons open it as a modal).
- Set the contact form environment variables above and verify `tokiosman.com` in Resend.
- Replace the placeholder case studies (`content/projects.ts`) and testimonials (`content/testimonials.ts`, currently hidden).

## Deploy

Deployed on [Vercel](https://vercel.com): push to GitHub and Vercel builds with `pnpm build`. Pages are statically prerendered.
