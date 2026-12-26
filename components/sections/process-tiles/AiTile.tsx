"use client";

import { Sparkles, UserRound } from "lucide-react";
import { processTiles } from "@/content/process";
import { useAutoplay } from "@/hooks/useAutoplay";
import { cn } from "@/lib/utils";
import { Tile, TileTitle, TileText } from "./Tile";

/* ── AI: pick a stage; the panel shows what AI does and what I do ── */

export function AiTile({ className }: { className?: string }) {
  const t = processTiles.ai;
  const { ref, index, select, stop } = useAutoplay<HTMLDivElement>(t.steps.length, 3200);
  const step = t.steps[index];
  return (
    <Tile className={cn("p-2.5", className)}>
      <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col p-unit-4 sm:p-unit-6">
          <TileTitle>{t.title}</TileTitle>
          <TileText>{t.text}</TileText>
          <div ref={ref} onPointerEnter={stop} onFocus={stop} role="group" aria-label={t.title} className="mt-unit-6 flex flex-col gap-1">
            {t.steps.map((s, i) => (
              <button
                key={s.name}
                type="button"
                aria-pressed={i === index}
                onClick={() => select(i)}
                className={cn(
                  "flex items-center gap-unit-3 rounded-lg px-unit-3 py-2.5 text-left transition-colors",
                  i === index ? "bg-white shadow-xs" : "hover:bg-white/60",
                )}
              >
                <span className="font-mono text-mono-tag text-ink-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className={cn("flex-1 font-sans text-body-md font-medium", i === index ? "text-ink-black" : "text-ink-muted")}>
                  {s.name}
                </span>
                <span
                  aria-hidden
                  className={cn("size-2 rounded-full transition-colors", i === index ? "bg-canary-yellow ring-1 ring-ink-black" : "bg-border-strong")}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-xl bg-white p-unit-4 sm:p-unit-8">
          <div key={index} className="flex animate-[tile-in_0.3s_ease-out] flex-col">
            <p className="font-mono text-mono-tag tracking-widest text-ink-muted uppercase">{step.name}</p>
            <div className="mt-unit-4 rounded-lg border border-border-hairline bg-white p-unit-4">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-canary-yellow px-2 py-0.5 font-mono text-mono-tag font-bold text-ink-black">
                <Sparkles aria-hidden className="size-3.5 shrink-0" />
                {t.aiLabel}
              </span>
              <p className="mt-unit-2 font-sans text-body-md text-ink-charcoal">{step.ai}</p>
            </div>
            <span aria-hidden className="ml-unit-6 h-unit-4 w-px bg-border-strong" />
            <div className="rounded-lg border border-ink-black bg-white p-unit-4">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-ink-black px-2 py-0.5 font-mono text-mono-tag font-bold text-white">
                <UserRound aria-hidden className="size-3.5 shrink-0" />
                {t.meLabel}
              </span>
              <p className="mt-unit-2 font-sans text-body-md text-ink-black">{step.me}</p>
            </div>
          </div>
        </div>
      </div>
    </Tile>
  );
}
