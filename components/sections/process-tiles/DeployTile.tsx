"use client";

import { Check, Lock, RotateCw } from "lucide-react";
import { processTiles } from "@/content/process";
import { useAutoplay } from "@/hooks/useAutoplay";
import { cn } from "@/lib/utils";
import { Tile, TileTitle, TileText } from "./Tile";

/* ── Deploy: Build → Preview → Production, then live on the domain; "Redeploy" replays it ── */

export function DeployTile({ className }: { className?: string }) {
  const t = processTiles.deploy;
  // reduced motion: lands on "Live" (and Redeploy lands there again) without stepping through
  const { ref, index: step, replay } = useAutoplay<HTMLDivElement>(t.stages.length + 1, 900, true);
  const isLive = step === t.stages.length;
  return (
    <Tile dark className={cn("p-unit-6", className)}>
      {/* Dot field: a nod to the reference's dotted world map */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.14)_1px,transparent_1px)] mask-[radial-gradient(80%_80%_at_70%_40%,black,transparent)] bg-size-[14px_14px]"
      />
      <div className="relative">
        <TileTitle dark>{t.title}</TileTitle>
        <TileText dark>{t.text}</TileText>
      </div>
      <div ref={ref} className="relative mt-auto flex flex-col gap-unit-4 pt-unit-8">
        {/* Fixed 3 columns (icon over label) so the pipeline never wraps; connectors run behind the icons */}
        <ol className="grid max-w-md grid-cols-3">
          {t.stages.map((stage, i) => {
            const done = i < step;
            const current = i === step;
            return (
              <li key={stage} className="relative flex flex-col items-center gap-1.5">
                {i > 0 && (
                  <span
                    aria-hidden
                    className={cn("absolute top-3 right-1/2 h-px w-full", i <= step ? "bg-signal-green" : "bg-surface-tint")}
                  />
                )}
                <span
                  aria-hidden
                  className={cn(
                    "relative flex size-6 items-center justify-center rounded-full border bg-ink-black transition-colors",
                    done && "border-signal-green bg-signal-green text-ink-black",
                    current && "animate-pulse border-canary-yellow",
                    !done && !current && "border-surface-tint",
                  )}
                >
                  {done && <Check className="size-3.5 shrink-0" strokeWidth={3} />}
                </span>
                <span className={cn("font-sans text-body-sm", done || current ? "text-on-primary" : "text-on-primary-container")}>
                  {stage}
                </span>
              </li>
            );
          })}
        </ol>
        <div className="flex flex-wrap items-center justify-between gap-unit-3">
          <div className="flex items-center gap-unit-3 rounded-lg border border-white/15 bg-white/5 px-unit-3 py-2">
            <Lock aria-hidden className="size-4 shrink-0 text-on-primary-container" />
            <span className="font-mono text-mono-meta text-on-primary">{t.domain}</span>
            <span
              className={cn(
                "flex items-center gap-1.5 font-mono text-mono-meta",
                isLive ? "text-signal-green-on-primary" : "text-on-primary-container",
              )}
            >
              <span aria-hidden className={cn("size-1.5 rounded-full", isLive ? "bg-signal-green" : "animate-pulse bg-canary-yellow")} />
              {isLive ? t.live : t.deploying}
            </span>
          </div>
          <button
            type="button"
            onClick={replay}
            className="tap-target flex items-center gap-1.5 rounded-md border border-surface-tint px-unit-3 py-1.5 font-sans text-body-sm text-on-primary transition-colors hover:bg-white/10 focus-visible:outline-white"
          >
            <RotateCw aria-hidden className="size-4 shrink-0" />
            {t.action}
          </button>
        </div>
      </div>
    </Tile>
  );
}
