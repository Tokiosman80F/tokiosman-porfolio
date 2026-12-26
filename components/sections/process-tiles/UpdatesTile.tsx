"use client";

import { Bell } from "lucide-react";
import { processTiles } from "@/content/process";
import { useAutoplay } from "@/hooks/useAutoplay";
import { cn } from "@/lib/utils";
import { Tile, TileTitle } from "./Tile";

/* ── Updates: progress ring + notification card; tap the card for the next milestone ── */

const RING = 2 * Math.PI * 42;

export function UpdatesTile({ className }: { className?: string }) {
  const t = processTiles.updates;
  const { ref, index, select, stop } = useAutoplay<HTMLDivElement>(t.items.length, 2200);
  const progress = (index + 1) / t.items.length;
  return (
    <Tile className={cn("p-unit-6", className)}>
      <TileTitle>{t.title}</TileTitle>
      <div ref={ref} onPointerEnter={stop} onFocus={stop} className="mt-unit-4 flex flex-1 flex-col items-center">
        <div className="relative size-32">
          <svg aria-hidden viewBox="0 0 100 100" className="size-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" strokeWidth="12" className="stroke-paper-subtle" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              strokeWidth="12"
              strokeDasharray={RING}
              strokeDashoffset={RING * (1 - progress)}
              className="stroke-canary-yellow transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-display text-headline-sm font-bold text-ink-black">
            {Math.round(progress * 100)}%
          </span>
        </div>
        {/* Stacked cards: two ghost cards behind the live one */}
        <div className="relative -mt-6 w-full">
          <div aria-hidden className="absolute inset-x-4 -top-2 h-full rounded-lg border border-border-hairline bg-paper-card" />
          <div aria-hidden className="absolute inset-x-2 -top-1 h-full rounded-lg border border-border-hairline bg-paper-card" />
          <button
            type="button"
            onClick={() => select((index + 1) % t.items.length)}
            className="relative w-full rounded-lg border border-border-hairline bg-white p-unit-4 text-left shadow-sm transition-colors hover:border-ink-black"
          >
            <span className="flex items-center justify-between font-mono text-mono-meta text-ink-muted">
              {t.kicker}
              <Bell aria-hidden className="size-4 shrink-0 text-ink-black" />
            </span>
            <span key={index} className="mt-1 block animate-[tile-in_0.3s_ease-out] font-sans text-body-md text-ink-black">
              {t.items[index]}
            </span>
            <span className="sr-only"> ({t.nextLabel})</span>
          </button>
        </div>
      </div>
    </Tile>
  );
}
