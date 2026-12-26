import Image from "next/image";
import { ArrowDown, CalendarDays } from "lucide-react";
import { RedaxifyLogo } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/Button";
import { PlanButton } from "@/components/ui/PlanButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { hero } from "@/content/hero";
import { servicePageHref, servicePages } from "@/content/service-pages";
import { cn } from "@/lib/utils";
import { HeroPlan, type HeroPlanItem } from "./HeroPlan";

// Landing hero, "the marked-up draft": the promise on the left, and on the right a sheet where the visitor picks
// their problem and sees AI's plan corrected by Toki (HeroPlan). The sheet lies on a canary block that runs off
// the page's edge; that block is the one loud thing here, so everything around it stays plain.

// Name, price and timeline come from the service pages, so the hero can't drift from the real prices
const plans: HeroPlanItem[] = hero.plan.needs.flatMap((n) => {
  const p = servicePages.find((x) => x.slug === n.slug);
  return p ? [{ ...n, service: p.name, href: servicePageHref(p), facts: p.hero.facts }] : [];
});

// One row of client tiles; the trailing pad equals the gap, so two rows side by side loop seamlessly
const logoRow = "flex shrink-0 items-center gap-unit-3 pr-unit-3 sm:gap-unit-4 sm:pr-unit-4 lg:pr-0";

// Logo tiles, all the same height; logos that are only a mark get the name beside them. Tiles stay light in
// the dark theme (theme-light) so the brand colours read as designed.
function LogoTiles({ logos }: { logos: typeof hero.trustedBy.logos }) {
  return logos.map((l) => (
    <li
      key={l.name}
      className="theme-light flex h-14 shrink-0 items-center gap-unit-2 rounded-xl border border-border-hairline bg-white px-unit-4 shadow-xs sm:h-16"
    >
      {!l.src ? (
        <RedaxifyLogo className="h-6 w-auto sm:h-7" />
      ) : (
        <Image
          src={l.src}
          alt={l.mark ? "" : l.name}
          width={l.width}
          height={l.height}
          sizes="160px"
          className={cn("w-auto", l.mark ? "h-9 rounded-lg sm:h-10" : "h-5 sm:h-6")}
        />
      )}
      {l.mark && <span className="font-display text-body-md font-semibold tracking-tight whitespace-nowrap text-ink-black">{l.name}</span>}
    </li>
  ));
}

export default function Hero() {
  const { primary, secondary, headline, trustedBy } = hero;
  return (
    <Section id="home" border="none" className="relative overflow-clip pt-28 pb-unit-12 lg:pt-0 lg:pb-unit-16">
      <div className="grid grid-cols-1 gap-unit-12 lg:grid-cols-2 lg:gap-unit-12 xl:gap-unit-16">
        <div className="flex flex-col items-start lg:justify-center lg:pt-32 lg:pb-unit-12">
          <Eyebrow className="mb-unit-4">{hero.eyebrow}</Eyebrow>
          <Heading as="h1" className="mb-unit-6">
            <span className="mb-unit-3 block font-mono text-[1.75rem] leading-tight font-normal tracking-tighter text-on-surface-variant normal-case md:text-[2.5rem] lg:text-[2rem] xl:text-[2.75rem]">
              {headline.draft}
            </span>{" "}
            <span className="block text-display-hero-mobile leading-none text-balance md:text-display-hero md:leading-none lg:text-headline-lg lg:leading-none xl:text-display-hero xl:leading-none">
              {headline.final}
            </span>
          </Heading>
          <p className="mb-unit-8 max-w-xl font-sans text-body-lead leading-relaxed text-pretty text-on-surface-variant">{hero.lead}</p>
          <div className="flex flex-wrap items-center gap-unit-3">
            <PlanButton size="lg" href={primary.href} label={primary.label} icon={CalendarDays} external />
            <Button href={secondary.href}>
              {secondary.label}
              <ArrowDown aria-hidden className="size-5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5 motion-reduce:transition-none" />
            </Button>
          </div>
          <p className="mt-unit-4 font-sans text-body-sm text-ink-muted">{hero.note}</p>
        </div>

        <div className="relative py-unit-8 lg:pt-32 lg:pb-unit-12">
          {/* The canary block: full width behind the sheet on phones; from lg it runs up and right off the page (clipped by the section) */}
          <div aria-hidden className="absolute inset-y-0 right-[-100vw] left-[-100vw] bg-canary-yellow lg:-top-24 lg:left-1/4 lg:rounded-bl-3xl" />
          <HeroPlan items={plans} />
        </div>
      </div>

      <div className="mx-auto mt-unit-12 flex w-full max-w-6xl flex-col items-center lg:mt-unit-16">
        <p className="mb-unit-6 text-center font-sans text-body-md text-balance text-on-surface-variant">{trustedBy.label}</p>
        {/* From lg: one centred row. Below lg: an endless marquee (the row is rendered twice and the track
            slides by half its width, so it loops seamlessly), faded at both edges, paused while touched.
            With reduced motion the global rule stops it and the row scrolls sideways by hand instead. */}
        <div tabIndex={0} role="region" aria-label="Client logos" className="w-full max-lg:overflow-hidden max-lg:mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] max-lg:motion-reduce:overflow-x-auto">
          <div className="flex w-max max-lg:animate-[marquee_26s_linear_infinite] max-lg:active:[animation-play-state:paused] lg:w-full lg:justify-center">
            <ul aria-label="Clients" className={logoRow}>
              <LogoTiles logos={trustedBy.logos} />
            </ul>
            <ul aria-hidden className={cn(logoRow, "lg:hidden")}>
              <LogoTiles logos={trustedBy.logos} />
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
