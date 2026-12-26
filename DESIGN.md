> **This file follows the code.** The rendered implementation (`app/globals.css` `@theme` + the markup in `app/`, `components/`) is the source of truth. If this document and the code disagree, the code wins — update this file.

## Brand & Style

**Editorial Brutalism with Signature Refinement** — a tactile, high-conviction aesthetic for the TokiOsman portfolio. Swiss-grid discipline (hairline borders, modular zones, generous whitespace) combined with desk ephemera: canary sticky notes, offset "pinned" shadows, highlighted words, and monospaced metadata.

- **Direct:** bold ink-on-paper contrast, uppercase grotesk headlines, little decoration.
- **Physical craft:** warm paper whites, hairline guides, hard offset shadows, slightly rotated notes and highlight boxes.
- **Technical precision:** JetBrains Mono for tags, dates, prices and system labels; mock UI (browser windows, a Figma tab, a phone lock screen, chat, a video call, dashboards) as illustration.

## Colors

Tokens live in `app/globals.css` `@theme`. `--color-*: initial` removes Tailwind's default palette, so **only these tokens (and arbitrary values) exist** — `bg-gray-*`, `bg-red-*` etc. generate nothing.

### Core palette (tokens)

| Token | Value | Role |
|---|---|---|
| `ink-black` | `#121212` | Primary text, emphasis borders, dark chips, offset shadows |
| `ink-charcoal` | `#1A1A1A` | Secondary text |
| `on-surface` | `#1b1c1a` | Body default |
| `on-surface-variant` | `#444748` | Lead and body paragraphs |
| `ink-muted` | `#6C6B66` | Meta text (AA on paper-subtle) |
| `ink-faint` | `#75736D` | Labels (AA on paper-card) |
| `white` | `#ffffff` | **Page and section background** (`bg-white` everywhere) |
| `paper-card` | `#FAFAF7` | Card surfaces |
| `surface` | `#faf9f5` | Selected/quoted inner surfaces |
| `paper-canvas` | `#F7F6F2` | Mock-UI panels (rare) |
| `surface-container-low` / `surface-container` | `#f5f4f0` / `#efeeea` | Process panels, image frames |
| `paper-subtle` | `#EFECE6` | Chips, tags, skeleton bars |
| `border-hairline` | `#E5E4DE` | All hairlines and card borders |
| `border-strong` | `#D6D4CC` | Stronger frames |
| `surface-tint` | `#5f5e5e` | Dividers/glows on dark card |
| `primary-container` / `on-primary-container` / `on-primary` | `#1c1b1b` / `#B1B0B0` / `#ffffff` | Dark "Behind the scenes" card |
| `canary-yellow` | `#FDF175` | Highlights, sticky note, accent dots, "NEW"/"SYSTEM OK" badges |
| `signal-green` | `#22C55E` | Fills only: dots, bars, tints. **Never as text** |
| `signal-green-ink` | `#157A3A` | Green text and icons (outcomes, "verified", status labels) |
| `signal-blue` | `#60A5FA` | Checks, avatar (with ink text), progress bars |
| `highlight-green` | `#4ae176` | Highlight box fill |
| `graphite` / `graphite-hover` | `#454545` / `#383838` | Client avatar tone in What I build (hover value unused) |

Contrast rule: all real (non-mock) text meets WCAG AA. Text inside the decorative mock UIs keeps its imitation colors.

### Accent colors used as literals

- **Dark theme:** `html[data-theme="dark"]` swaps every colour token in `app/globals.css` (no `dark:` variants in markup). Page `#121211`, cards `#1D1D1B`/`#242422`, text `#F3F2ED`, muted `#A3A29C`, hairlines `#30302D`. `white` and `ink-black` trade places, so ink surfaces marked `.ink-card` (featured plan, dark tiles, contact card, ink case file) become the deep blue of the Case 2 card (`signal-blue` 18% over the page colour) with light text; the primary button becomes a light gradient. Islands keep light-mode ink: accent fills (canary, greens, blue, neon) keep dark text automatically; text that only overlaps a canary shape (nav chip, SVG tags) uses `on-accent` (#121212, never swapped); `.theme-light` keeps logo tiles light. Canary text on ink cards switches to `on-primary` in dark (`[html[data-theme=dark]_&]:text-on-primary`). Tokens added: `error` (#b91c1c / #F87171), `signal-green-on-primary` (green text on ink cards). Toggle: `ThemeToggle` in the navbar; first visit follows the OS; choice saved in localStorage; set before paint by an inline script (no flash). The Cal.com modal opens in the current theme.
- **Highlight boxes:** canary `#FDF175`, green `#4ae176`, blue `#60A5FA`, neon `rgb(59,255,111)`.
- **Mock UI only** (keep local to the mock): browser traffic lights `#ef4444/#f59e0b/#10b981`; the fixed hex colours inside `ServiceArt`, `ServiceMenu` icons, `ProcessTiles` and `Globe` stay in those files.

## Typography

Loaded with `next/font/google` in `app/layout.tsx` as CSS variables.

All five are **variable fonts** (no weight list), so every weight is real.

| Family | next/font variable | Tailwind family | Use |
|---|---|---|---|
| Space Grotesk | `--font-space-grotesk` | `font-display` | Display, headlines |
| Inter | `--font-inter` | `font-sans` (default) | Body |
| JetBrains Mono | `--font-jetbrains-mono` | `font-mono` | Tags, meta, prices, code |
| Caveat | `--font-caveat` | `font-hand` | Sticky-note quote |
| Sora | `--font-sora` | `font-logo` | The "tokiosman." wordmark only |

Icons: **Lucide React** only (Material Symbols and its font link are gone). **Default size is 24px** (`size-6`): in the Stitch export, Google's Material stylesheet set `font-size: 24px` outside any layer, which overrode every `text-[Npx]` class, so 24px is what the design shows; keep it unless a design decision says otherwise. Add `shrink-0` inside flex rows. Brand marks live in `components/ui/brand-icons.tsx`. Decorative icons get `aria-hidden`; meaningful ones get an accessible label.

### Type scale (`--text-*`; each bundles line-height, tracking, weight)

| Token | Family | Size / LH | Tracking | Weight |
|---|---|---|---|---|
| `display-hero` | Space Grotesk | 64 / 68 | -0.04em | 700 |
| `display-hero-mobile` | Space Grotesk | 40 / 44 | -0.03em | 700 |
| `headline-lg` | Space Grotesk | 44 / 48 | -0.03em | 700 |
| `headline-lg-mobile` | Space Grotesk | 32 / 36 | -0.025em | 700 |
| `headline-md` | Space Grotesk | 28 / 34 | -0.02em | 600 |
| `headline-sm` | Space Grotesk | 20 / 26 | -0.015em | 600 |
| `body-lead` | Inter | 18 / 28 | -0.01em | 400 |
| `body-md` | Inter | 15 / 24 | -0.005em | 400 |
| `body-sm` | Inter | 13 / 20 | 0 | 400 |
| `mono-meta` | JetBrains Mono | 12 / 16 | -0.01em | 500 |
| `mono-tag` | JetBrains Mono | 11 / 14 | 0.04em | 600 |
| `quote-annotated` | Caveat | 20 / 24 | 0.01em | 500 |

Legacy per-size family aliases (`font-headline-sm`, `font-body-md`, `font-mono-meta`, …) still exist in `app/globals.css`. **New code uses `font-display` / `font-sans` / `font-mono` / `font-hand`** plus a `text-*` size token.

**Conventions in the code:** section h2 = `Heading` size `lg` (`font-display font-bold text-headline-lg-mobile uppercase tracking-tight md:text-headline-lg`); h1 = `display-hero(-mobile)` + `uppercase leading-[1.05]`; leads = `body-lead text-on-surface-variant`; tags = `mono-tag uppercase tracking-widest`; eyebrows: see Eyebrow below.

## Layout & Spacing

- **Container:** `max-w-page mx-auto` (`--container-page: 1280px`), via `components/ui/Container`.
- **Page padding:** `px-page-pad-mobile` (1.25rem) → `lg:px-page-pad-desktop` (3rem). No tablet step.
- **Section rhythm:** `py-unit-16 lg:py-unit-24` (4rem → 6rem), `border-b border-border-hairline`, `bg-white`. The Final CTA uses the default rhythm around its ink slab.
- **Section header:** always `components/ui/SectionHeader` (eyebrow, title, lead, optional aside, `align="center"` for centred sections). Eyebrow → title → lead are one tight group (`gap-unit-4`, 16px); the header sits `mb-unit-12 lg:mb-unit-16` (48 → 64px) above the content. The aside ends the row on md+, bottom-aligned with the lead, and hugs its content when stacked.
- **Hero (reference `docs/landing page .png`):** centred column under the floating navbar (`pt-32 lg:pt-40`), `HeroArt` on plain white (no grid, no BeamBackground, no side guides: removed at the user's request). `HeroArt` is an inline token-coloured SVG (`components/sections/HeroArt.tsx`), the site's answer to the reference's mountain photo (its layers shift slightly with the mouse through `HeroParallax`: fine pointers only, off with reduced motion): a "mountain range" of wireframe browser windows, faint paper ones behind and white ink-bordered ones with hard offset shadows in front, peaking on both sides with an open valley for the headline, plus a signal-blue design-tool selection with a cursor and a "Signature" label, and a palette card. Its two badges are a live activity feed (`components/sections/HeroArtBadges.tsx`, client; messages in `content/hero.ts` `art`): the canary cursor tag (left) and the white status card with a green check (right) each step to the next message every 20s, the right one 10s out of phase; the swap is instant (no entrance animation, at the user's request). Each badge sizes to its message (monospace: 6px per glyph, "→" counts as 2), and the feed pauses off screen and in background tabs; with reduced motion it stays on the first message. It fades out with a mask (black 40% → transparent 75%) and shows from `xl` only (narrower, the valley is too small for the headline). The h1 is `max-w-4xl text-balance` so its widest line stays inside the valley. The h1's highlight box is `RotatingOutcome` (client): all outcomes share one grid cell, so the box is as wide as the longest word and the headline never reflows; words slide up (500ms ease-out-quint) every ~3s, one pass through the list, then rest on the first; static with reduced motion. The `<h1>` carries the plain sentence in an `sr-only` span (the visual line is `aria-hidden`). Under the buttons, a proof strip: `<dl>` of three facts in a `rounded-2xl` hairline card with `divide-x`, display-font values over mono labels (smaller on phones). Eyebrow, h1 with highlight, lead, `PlanButton` + outline `Button`, a face-and-name intro line, the proof strip, then the client row: mono label + client logo tiles (`h-14 sm:h-16 rounded-xl border bg-white`), one centred row from lg and an endless marquee below lg (paused while pressed; scrolls by hand with reduced motion). No sticky notes.
- **Spacing tokens:** `unit-{1,2,3,4,6,8,12,16,24,32}` = N × 0.25rem, identical to Tailwind's default numeric scale (both are used). `gutter` = 1.5rem.
- **Grids:** `lg:grid-cols-12` with 7/5 and 5/2/5 splits; `md:grid-cols-12` 3/9 and 5/3/4; card grids `md:grid-cols-2 lg:grid-cols-3`; gaps mostly `gap-unit-6`.
- **Breakpoints:** Tailwind defaults (`sm` 640, `md` 768, `lg` 1024). Nav appears at `md`; headline sizes switch at `md`; padding at `lg`.
- **Header (resizable floating navbar):** fixed bar over the page, `top 0.75rem (sm: 1rem)`, white `rounded-2xl` hairline. **Large** over the hero: `max-w-page` (full content width), `h-16`, wordmark `headline-md` (lg+), `shadow-xs`. **Compact** once the visitor is 40% through the hero (`#home`; `html[data-compact]`, set by `NavLinks`): `max-w-3xl`, `h-14`, wordmark `headline-sm`, `shadow-lg`; scrolling back widens it. Size animates 500ms ease-out-quint, only after `html[data-nav-ready]` (set a frame after the first check), so a mid-page reload starts compact without animating. Write these state classes out in full: Tailwind can't see classes assembled from template strings. Inside: logo ("tokiosman." in Sora bold, `font-logo`; 17px phones / 20px md / 28px lg) | links in an inset tray (`bg-surface-container-low rounded-xl p-1`, mono uppercase) with a sliding canary chip (ink border, `shadow-offset-sm`, ease-out-quint translate/width, 300ms) on the section in view, measured against the tray; `aria-current` on the active link | `PlanButton` "Book a call". Below md: logo + theme toggle + CTA in the top bar, and the section links in a floating dock at the bottom of the screen (`MobileDock`): white/90 blurred `rounded-2xl` bar with a hairline and `shadow-lg`, equal cells, one per link (icon over an 11px mono label, 56px tall), the section in view marked by a sliding canary tile with an ink edge and `shadow-offset-sm` (shared `useActiveSection` scroll-spy; motion under Motion); sits above the safe-area inset; the body gets matching bottom padding and the WhatsApp button rides above it. Wrapper `pointer-events-none`; `scroll-padding-top: 5rem`.

## Elevation & Depth

- **Tier 0:** `bg-white` page.
- **Tier 1 (cards):** `bg-paper-card border border-border-hairline shadow-sm`; interactive cards add `hover:border-ink-black`.
- **Tier 2 (tactile):** `border-ink-black` + hard offset shadow: `shadow-offset-sm` (2px, small CTAs, highlights), `shadow-offset-md` (3px), `shadow-offset-lg` (4px: paper sticky note, FAQ card hover). All `0` blur, ink color.
- **Sticky note (canary):** `shadow-note` (`3px 4px 12px rgb(0 0 0 / 0.08)`), rotated `-3deg`; paper note `+2deg`; both `hover:rotate-0`. Currently unused (the hero notes were removed in the landing redesign).
- **Button:** `shadow-button`, ink buttons only.
- Tailwind `shadow-xs/sm/md/lg/inner` are used inside mock UIs.

## Shapes

Tailwind default radii plus one token. **Decision (Q3): keep the rounded-square look.**

| Class | Value | Use |
|---|---|---|
| `rounded-xs` | 0.125rem | Cards, tags, small buttons (near-square, the house default) |
| `rounded-sm` | 0.25rem | Highlight boxes, sticky notes, mock panels |
| `rounded-lg` | 0.5rem | Mock-UI windows |
| `rounded-pill` | **0.75rem** | "Pills": avatars (rounded rectangles, not circles) |
| `rounded-full` | 9999px | Dots, small chips and pills, progress bars, round photos (e.g. the hero intro) |

## Components (as implemented)

### Buttons (all are `<a>` links)

- **Ink button (`components/ui/PlanButton`, the main action everywhere):** solid `bg-ink-black`, white sentence-case label in `font-sans` semibold, `tracking-[-0.01em]`, radius `0.625rem`, `shadow-button` (top inner highlight + soft drop). A canary icon tile sits inset 4px on the left; on hover or keyboard focus it sweeps across the whole button (300ms, ease-out-quint) and the label turns `on-accent`; active presses down 1px. Sizes: `md` `h-10 text-body-sm`, `lg` `h-12 text-body-md` (hero and service page heroes). On an ink surface pass `dark`: it inverts to `bg-white text-ink-black`. Native buttons reuse it through `inkButton()` + `InkButtonFace`.
- **Outline button (`components/ui/Button`, the secondary action):** `h-12`, same radius and type as the ink button, `border-ink-black/25` on `bg-white`; hover darkens the border to full ink and nudges the trailing arrow. No glow, gradient or animated ring.
- **Text link:** label + arrow icon, `hover:underline` (or `hover:text-ink-black` in nav/footer; dashed underline for mailto).

### Eyebrow

A newspaper kicker (`components/ui/Eyebrow`, always this component): `font-sans text-body-md font-semibold`, underlined in canary (3px, 6px offset), colour inherited, `gap` 16px above the headline. Copy is 1–3 plain words in sentence case. No pill, dot, caps, tracking, or "A · B" chains.

### Highlight word

`renderHighlighted()` glues punctuation that directly follows a box ("close deals" + ",") to it with `whitespace-nowrap`, so the comma can't wrap onto the next line alone.

Inline box inside headings: `px-2 border border-ink-black rounded-sm shadow-offset-sm`, canary/green/blue fill, optional `-rotate-3` / `rotate-2`.

### Cards

- **About me (reference `docs/about-me.png`, content `docs/about-me.md`):** `#about`, white section, no eyebrow (`SectionHeader` eyebrow is optional). Bento of `rounded-2xl bg-surface-container-low` cards: lg `[photo ↕3][stat ↕2][bio ↕2]` / `[tech ⟷2]` (the companies marquee was cut; the client list shows in the hero and on the What I build closer). Photo card: 4×4 grid of empty `rounded-xl` tiles, wider than the card and radially masked, with the headshot (`/images/toki-osman.jpg`, 900px crop) as the centre 2×2 cell; greeting + contact links. Stat card: display-font "20+" (`clamp(4.5rem,9vw,7.5rem)`), fact chips, description at the bottom. Bio: testimonial-style quote over faint canary tiles. Tech: title on top, then a grid (4 columns, 8 from md) of white tiles, each a 28px brand logo over the name; the first 8 show, the rest fold behind a `FoldList` "Show all N tools" toggle (the count comes from `content/about.ts`). Logos are self-hosted SVGs in `public/logos/` from the dashboard-icons MCP catalogs (Dashboard Icons, Apache-2.0; Simple Icons, CC0; LobeHub, MIT), checked for scripts before use; Framer Motion uses the mark in `brand-icons`; Zustand has no logo in any catalog and shows the symbol "Zu".
- **Case study (case-file stack):** `<ol>` of `rounded-3xl` cards in rotating tones (grey `surface-container-low` → sky blue: `signal-blue` 18% tint, `signal-blue/40` border → ink). Tab row: `CASE 0N` chip (ink, or canary on the dark card), mono client + tag, green outcome pill pushed right. Body `lg:grid-cols-12`: 5 cols h3 (`headline-md`), summary, quote as a soft bubble (`rounded-xl rounded-tl-xs`), service chips, "View Case Study →" (arrow nudges on card hover); 7 cols the image in a browser frame (traffic lights + mono URL bar), capped `max-w-xl` (sources are 512px), zooms 3% on card hover. From `lg` width **and** 56rem height the cards are `sticky` (top `6.5rem + i × 3.85rem`, one tab height, so earlier tabs stay readable as the next card slides over; soft upward shadow); smaller windows get plain stacked cards.
- **Service ("What I build", reference `docs/what-we-build-1.png`):** white section, centred header with a canary highlight ("start to finish", short enough for one box at 375px). `md:grid-cols-2` of `rounded-2xl bg-surface-container-low` cards (no border): a fixed-height art area (`h-60 sm:h-64`, bottom mask fade) over a `body-lead` medium title and a `body-md` muted line. Art (`components/sections/ServiceArt.tsx`, HTML/CSS in tokens, decorative, lifts 4px on card hover): browser window with a mini of this site's hero + a Figma tab; realistic iPhone lock screen (titanium frame, side buttons, Dynamic Island, status bar, clock on a canary/blue wallpaper, frosted notifications with Zoho / Stripe / Calendar app icons; fixed hex colours, same in both themes); AI chat answering with a source file over a keyboard; video call with the "TO" tile, guest self-view and controls; and in the full-width closer, a dotted 3D globe on a canvas (`Globe.tsx`: ~620 Fibonacci dots + a 30° graticule on a tilted axis, depth-shaded, blue rim glow, soft highlight; one turn per 48s; canary home point with a pulse ring and arcs out to illustrated-avatar pins (`public/avatars/person-1…5.svg`: simple drawn people, not photos of real clients; the initial letter shows until an image loads), a dot travelling along each; pins hide behind the sphere; animates only on screen, still with reduced motion), cropped into the bottom-right (from `sm`), beside the client avatar stack.
- **Every service (`ServiceMenu` + `ServiceShowcase`, `#all-services`, after What I build):** a `rounded-3xl bg-surface-container-low` tray. Left 5 cols: every service page grouped by need (groups in `content/services.ts`), each row a link with a colour icon, name, starting price and a canary arrow tile; the active row is white with an ink border and `shadow-offset-sm`. Right 7 cols (lg only): a white `rounded-2xl` preview of the service last hovered or focused (illustration, summary, fact pills, plan prices, ink button), hidden from assistive tech because the rows carry the same links. Below lg each row shows its own summary instead. The navbar's "Services" link opens a condensed dropdown of the same groups on hover or focus (`NavLinks`).
- **Process bento (user-directed exception):** white band; 4-column grid at `lg` (2 at `md`, 1 below) of `rounded-2xl` tiles, `surface-container-low` or `ink-black` with a soft radial highlight: Design & development (tall, browser mock switching the 3 homepage directions + `PlanButton` to `#all-services`), Updates (canary progress ring + stacked notification card), Hosting & deployment (dark, dot field, Build → Preview → Production pipeline + domain status + Redeploy), Get found on Google (self-typing search + result card on a faded 4rem grid), Web apps (a small admin app whose sidebar steps through its modules), and a full-width How I use AI tile (step list + AI / Me cards). Tile titles `body-md` semibold sans, text `body-sm` muted.
- **Testimonial (carousel, NOT RENDERED until real client quotes exist; `content/testimonials.ts` is placeholder), user-directed, reference `docs/testimonial.png`):** white band (the cards are ink); header with a `PlanButton` aside ("Book a free call"). Native horizontal scroll-snap track that starts at the container's left edge (inset `max(page-pad, (100% − container) / 2)`) and bleeds off the right edge of the viewport. Cards `rounded-2xl bg-ink-black`, 3rem white/6% grid texture + white corner glow: company wordmark (`headline-sm` bold) and mono "DELIVERED: …" tag (LinkedIn variant: "LinkedIn" chip + reactions / READ THREAD footer), semibold `body-md` quote in curly quotes, name + muted role. Dots in a white `rounded-full` pill (24px hit areas, `aria-current`) scroll to a card and follow manual scrolling; the track is focusable for arrow keys.
- **Final CTA (closing slab, `docs/cta.md`):** `#contact`, a `rounded-3xl bg-ink-black` slab inside the container with the testimonial cards' 4rem white/5% grid (radially masked) and corner glow. `lg:grid-cols-12`: left 7 = `Eyebrow` (`CurrentMonth` fills the month), display h2 (40 → 56px, uppercase, green highlight box), lead, `PlanButton` booking (dark) + outline "See my work" link; right 5 = white `rounded-2xl` form card (`ContactForm`, client), always open (it started collapsed behind a "Prefer to write?" toggle; the user asked to keep it open). Fields: `bg-paper-card border-border-strong rounded-lg`, visible labels, errors in the `error` token linked by `aria-describedby`; submit is a black button with a canary icon tile. Bottom: trust line, mono uppercase, canary dot separators, on a white/10 rule.
- **Floating WhatsApp button (`components/layout/WhatsAppButton`):** fixed bottom-right (`1rem` / `sm:1.5rem`, safe-area aware), `z-40` under the navbar. White `rounded-2xl` tile, hairline border, `shadow-lg`, the WhatsApp logo in a 10% WhatsApp-green tile with a `signal-green` online dot. Hover/focus: lifts 2px, ink border, and a "Chat on WhatsApp" label slides out to the left (`max-width` transition, ease-out-quint). Shows once the navbar compacts (`html[data-compact]`). Opens a native popover chat panel: greeting plus one link per topic in `site.whatsappButton.topics`, each opening WhatsApp with that topic's message.
- **Footer (`docs/footer.md`, kept simple):** white, hairline top border (a canary-tinted background was tried and reverted; the yellow lives in the tile band), Container `py-unit-16`. Grid `sm:2 → lg:12`: brand (4 cols: `Logo sm`, tagline, mono location with MapPin, social logo buttons `size-10` when a URL is set in `site.socials`), Navigate (2), Services (3), Contact (3). Column titles mono uppercase muted; links `body-sm on-surface-variant → ink`. Contact rows lead with a `size-8 rounded-md border bg-white` tile with an icon from `public/logos`: a mail envelope in `signal-blue` (fixed colour, reads in both themes) and the WhatsApp logo. Bottom bar on a hairline: © year · built-with line · "Back to top" (`#top`). Person JSON-LD lives in `app/layout.tsx`. Closes with a `TileBand`: a deterministic mosaic of `rounded-lg` canary tiles (`/20`, `/45`, solid with an ink/15 edge), 2.75rem min, masked in from the top, `h-28 sm:h-36`; hover lights a tile solid with an ink border instantly and it fades back over 1s, so the pointer leaves a trail (CSS only, decorative, nothing moves on its own).
- **Case study page (`app/work/[slug]`, static, one per `content/projects.ts` entry):** the Work deck's case file, opened, in its card's tone (grey / sky / ink, `tones` exported from `Work.tsx`). Breadcrumb row ("All case studies" → `/work`, "Case 01 / 03"); file card with the same tab, display-scale uppercase h1 + lead, and a facts label (client, location or `tagLabel`, scope, outcome; 2×2 on phones, a column at lg); the screenshots as a slider inside one ink-bordered browser window with `shadow-offset-lg` (`CaseGallery`: cover + `gallery`, native scroll-snap, swipe/keys, square ink-bordered prev/next with `shadow-offset-sm`, "02 / 03" counter in the address bar, pill dots that stretch for the current slide, canary on the ink tone; one image = no controls) on a tinted, grid-textured stage (max 672px: sources are 512px); bento of "What I did" (numbered uppercase rows) + dark "Outcome" card (canary display text); "Technologies I used" logo tiles (names matched to the About tech list for logos, 3 → 8 columns); the client quote as a canary card with an ink border and offset shadow; optional challenge / approach / results / stack / live link, each shown only when filled in; optional "What the site does now" (numbered `rounded-2xl` feature cards, 1 → 2 → 3 columns); "How I run every project" (4 canary-numbered steps, connector line at lg); the next case as a full-width card in its tone; then the contact section and footer. Section links are `/#id` everywhere so the shared header and footer work on these pages.
- **Work archive (`/work`):** breadcrumb, `SectionHeader` as h1 with a mono case count, then `WorkTabs` (client work / open source: mono uppercase `rounded-full` pills, ink when selected, arrow keys move between them) over a 1 → 2 → 3 grid of `rounded-3xl` case cards in their deck tones: `CASE 0N` tab row, screenshot, title, summary, outcome pill. Cards lift 4px on hover.
- **Blog (`/blogs`, `/blogs/[slug]`, content in `content/blog.ts`):** linked from the footer, not the navbar. Index: a 1 → 2 → 3 grid of `rounded-3xl bg-surface-container-low` cards (generated banner, date and reading time, title, description), newest first. Post: one `max-w-3xl` column with topic tags, a sentence-case h1, lead, meta line with the view count, banner, a contents card built from the h2s, `body-lead` text, image credits, and an ink link card to the matching service. Body blocks: h2, h3, text, lists, image, canary callout, diagram, table.
- **Splash loader (`components/layout/SplashLoader`):** below md, once per session. "Toki" rises letter by letter, a canary box sweeps open for "Osman", the dot pops, the job title fades in and a canary bar fills along the bottom; the panel then lifts away. Leaves after window load, held about 2.3s and capped at about 3.2s of waiting. Hidden from screen readers and without JS; fades instead of sliding with reduced motion.
- **Legal pages (`components/layout/LegalPage`, content in `content/legal.ts`):** `/privacy` and `/terms`. One `max-w-3xl` column under the header: uppercase h1, mono "Last updated" line, `body-lead` intro, then numbered `Heading` `sm` sections (each `id` is an anchor) with `body-md` text and ink-dot lists. No cards or illustrations: these pages are for reading.
- **404 (`app/not-found.tsx`):** header and footer, an eyebrow, a display-size uppercase h1, a lead and two `PlanButton`s (services, booking).
- **FAQ (help-desk thread):** `lg:grid-cols-12`: left 5 cols sticky (`top-28`) with the header (side tag as a chip under the lead) and a dark "ask me" card over a faint plus-sign pattern (`Pattern` "plus", on-primary 25%, from the top-right; photo avatar, prompt, copy-email button); right 7 cols an accordion in a `bg-surface-container-low` tray. Each question is a native `<details name="faq">` (one open at a time; first open), white `rounded-xl` row, `open:border-ink-black`; summary = mono index (from `sm`), `<h3>` question (`body-lead` medium), mono category, canary ＋ tile that turns ink with the icon rotated to × when open. The answer is a reply bubble (`rounded-xl rounded-tl-xs bg-surface-container-low`) with the photo avatar (from `sm`), meta in mono. Height animates via `.faq-item::details-content` (`interpolate-size`, Chromium; instant elsewhere and with reduced motion). FAQPage JSON-LD is emitted from `content/faq.ts`.

### Tags, badges, status

- **Tag:** `mono-tag bg-paper-subtle border-hairline px-2 py-1 rounded-xs text-ink-charcoal` (archive variant `py-0.5 text-ink-muted`).
- **Status badge:** green tint `bg-signal-green/15 text-signal-green-ink border-signal-green/30`; canary `bg-canary-yellow border-ink-black`; ink `bg-ink-black text-paper-card`.
- **Tool chip:** `px-4 py-2 rounded-xs bg-paper-card border-hairline shadow-xs hover:border-ink-black hover:bg-white` + 16px brand icon + `body-sm font-medium`.

### Backgrounds

No shared backdrop component any more: the light-beam `BeamBackground` was removed with the AI + Human section (its last user). The hero uses `HeroArt`; a few cards draw their own faint 4rem hairline grid inline.

### States

Hover = ink border / text-ink-black / underline / offset shadow; active = press-in on primary CTAs. **Focus:** global `:focus-visible` = `2px solid ink-black`, offset 2px. **Reduced motion:** all CSS animations off. **Scrollbars:** native everywhere; `scrollbar-none` only on scroll areas inside mock UIs. Exception: the testimonial carousel track (dots + arrow keys + touch replace the bar).

### Motion

- **Reveal** (`components/ui/Reveal`, client): renders the grid element itself; its direct children fade in and rise 12px, 0.4s easeOut, 60ms stagger, once, when the group scrolls into view. Not used on any page at the moment.
- **Section links:** `scroll-behavior: smooth` on `html` (with `data-scroll-behavior="smooth"` so Next skips it on page changes; off with reduced motion). A clicked link's highlight goes straight to its target and holds until the scroll settles (`useActiveSection`).
- **Mobile dock:** one canary tile slides between cells (500ms ease-out-quint) and squashes as it lands (`dock-squash`), the new icon hops (`dock-icon-hop`), cells press to 90% under the thumb, and a hairline along the bottom fills with the page's scroll position (`.dock-progress`, CSS scroll-driven, hidden where unsupported). All off with reduced motion.
- **Reduced motion:** `MotionProvider` (`MotionConfig reducedMotion="user"`) wraps the app; Reveal also checks it, so nothing is hidden and nothing moves.
- Keep new motion subtle (≈0.3–0.5s, ≈8–16px, once). Hover/press stays CSS.
- **Process tiles** (`components/sections/ProcessTiles.tsx`, client): each tile plays through its states once when ≥40% in view, then rests; clicking or tapping a control, or hovering or focusing the tile, hands control to the visitor. Nothing loops on its own. With reduced motion nothing autoplays (deploy shows "Live", search shows the full query) and transitions are off. **Never branch the first render on `useReducedMotion()`**: it differs between server and client and breaks hydration; apply the reduced-motion state in an effect.

### Booking buttons

They all open the same calendar, so keep them few: the header (always visible), the hero, one under a page's plans or each home page pricing offer, and the final contact section. Don't add one to a section just because it has room.

### Primitives (`components/ui`)

`Button` (the outline link: `next/link`, no variants or sizes), `Container`, `Section`, `Heading` (`lg` / `md` / `sm`), `Badge` (`neutral` / `muted` / `success` / `accent` / `ink`), `Card` (`default` / `interactive` / `elevated`). `Eyebrow`, `SectionHeader`, `PlanButton` (black button with canary icon tile; `external` opens in a new tab, `dark` for black surfaces), `RichText` (`renderRich()`), `Highlight` (+ `renderHighlighted()` for `HighlightedText` content), `Avatar`, `Reveal`, `brand-icons`. `components/layout/Logo`: the wordmark **"tokiosman."** (lowercase Sora bold, `font-logo`; the full stop is a 0.3em canary block with an ink edge that flips 45° into a canary diamond on hover/focus, springy ease, still with reduced motion; accessible name "tokiosman. Home"). Use these before writing new markup; merge classes with `cn()` from `lib/utils`.
