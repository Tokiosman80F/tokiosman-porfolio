"use client";

import { Mic } from "lucide-react";
import { GoogleIcon } from "@/components/ui/brand-icons";
import { processTiles } from "@/content/process";
import { useSearchDemo } from "@/hooks/useSearchDemo";
import { cn } from "@/lib/utils";
import { Tile, TileTitle, TileText } from "./Tile";

/* ── SEO: a search types itself out, then the result appears; tap the bar for another search ── */

export function SeoTile({ className }: { className?: string }) {
  const t = processTiles.seo;
  const { ref, query, typed, done, next } = useSearchDemo<HTMLDivElement>(t.searches.map((x) => x.query));
  const s = t.searches[query];
  return (
    <Tile className={cn("p-unit-6", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-border-hairline)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border-hairline)_1px,transparent_1px)] mask-[radial-gradient(70%_70%_at_60%_60%,black,transparent)] bg-size-[4rem_4rem]"
      />
      <div className="relative">
        <TileTitle>{t.title}</TileTitle>
        <TileText>{t.text}</TileText>
      </div>
      <div ref={ref} className="relative mt-unit-6 flex max-w-lg flex-col gap-unit-3">
        <button
          type="button"
          onClick={next}
          className="flex min-h-11 items-center gap-unit-3 rounded-full border border-border-hairline bg-white px-unit-4 py-2.5 text-left shadow-sm transition-colors hover:border-ink-black"
        >
          <GoogleIcon />
          <span className="min-w-0 flex-1 truncate font-sans text-body-sm text-ink-charcoal">
            {s.query.slice(0, typed)}
            {!done && <span aria-hidden className="ml-px inline-block h-4 w-px translate-y-0.5 animate-pulse bg-ink-black" />}
          </span>
          <Mic aria-hidden className="size-4 shrink-0 text-ink-muted" />
          <span className="sr-only"> ({t.nextLabel})</span>
        </button>
        <div
          className={cn(
            "rounded-xl border border-border-hairline bg-white p-unit-4 shadow-sm transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
            done ? "opacity-100" : "translate-y-1 opacity-0",
          )}
        >
          <div className="flex items-center gap-unit-3">
            <span
              aria-hidden
              className="flex size-8 items-center justify-center rounded-full bg-canary-yellow font-display text-body-md font-bold text-ink-black uppercase"
            >
              {s.domain[0]}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-sans text-body-sm text-ink-black">{s.domain}</span>
              <span className="block truncate font-sans text-[12px] leading-4 text-ink-muted">
                {s.domain} › {s.path}
              </span>
            </span>
          </div>
          <p className="mt-unit-3 font-sans text-body-md font-medium text-ink-black">{s.title}</p>
          <div aria-hidden className="mt-unit-3 space-y-1.5">
            <div className="h-1.5 w-11/12 rounded-full bg-paper-subtle" />
            <div className="h-1.5 w-3/5 rounded-full bg-paper-subtle" />
          </div>
        </div>
      </div>
    </Tile>
  );
}
