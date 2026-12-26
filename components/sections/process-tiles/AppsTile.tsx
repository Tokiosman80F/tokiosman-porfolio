"use client";

import { CreditCard, FileText, LayoutDashboard, Users } from "lucide-react";
import { processTiles, type AppRow } from "@/content/process";
import { useAutoplay } from "@/hooks/useAutoplay";
import { cn } from "@/lib/utils";
import { Tile, TileTitle, TileText } from "./Tile";

/* ── Web apps: a small admin app; the sidebar steps through its modules (users & roles, overview, payments,
   content). Tap a module to open it. Fixed hex colours inside the window (it's a product screen). ── */

const appIcons = [Users, LayoutDashboard, CreditCard, FileText];
const pill = "shrink-0 rounded-full px-1.5 py-px font-sans text-[7px] font-medium";
const tones: Record<string, string> = {
  green: "bg-[#dcfce7] text-[#166534]",
  blue: "bg-[#dbeafe] text-[#1e40af]",
  amber: "bg-[#fef3c7] text-[#92400e]",
  grey: "bg-[#f1f5f9] text-[#475569]",
};
const row = "flex items-center gap-1.5 border-b border-[#f1f1f1] py-1.25 last:border-0";

function AppPanel({ index }: { index: number }) {
  const t = processTiles.apps;
  if (index === 1) {
    return (
      <>
        <div className="grid grid-cols-2 gap-1.5">
          {t.stats.map((s) => (
            <div key={s.label} className="rounded-md border border-[#ececec] px-1.5 py-1">
              <p className="font-sans text-[7px] text-[#71717a]">{s.label}</p>
              <p className="font-sans text-[11px] font-semibold text-[#121212]">
                {s.value} <span className="text-[7px] font-medium text-[#16a34a]">{s.delta}</span>
              </p>
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex h-12 items-end gap-0.75 rounded-md border border-[#ececec] px-1.5 pt-1.5">
          {[40, 55, 35, 70, 60, 85, 75, 95].map((h, i) => (
            <span key={i} className={cn("flex-1 rounded-t-xs", i === 7 ? "bg-[#121212]" : "bg-[#e4e4e7]")} style={{ height: `${h}%` }} />
          ))}
        </div>
      </>
    );
  }
  const rows: AppRow[] = index === 0 ? t.users : index === 2 ? t.payments : t.posts;
  return (
    <ul>
      {rows.map((r) => (
        <li key={r.a} className={row}>
          {index === 0 && (
            <span className="flex size-3.5 shrink-0 items-center justify-center rounded-full bg-[#e4e4e7] font-sans text-[6px] font-semibold text-[#3f3f46]">
              {r.initials}
            </span>
          )}
          <span className="min-w-0 flex-1 truncate font-sans text-[8px] text-[#121212]">{r.a}</span>
          <span className={cn(pill, tones[r.tone])}>{r.b}</span>
        </li>
      ))}
    </ul>
  );
}

export function AppsTile({ className }: { className?: string }) {
  const t = processTiles.apps;
  const { ref, index, select, stop } = useAutoplay<HTMLDivElement>(t.modules.length, 1600);
  return (
    <Tile className={cn("p-unit-6", className)}>
      <div className="relative z-10">
        <TileTitle>{t.title}</TileTitle>
        <TileText>{t.text}</TileText>
      </div>
      <div
        ref={ref}
        onPointerEnter={stop}
        onFocus={stop}
        className="mt-auto pt-unit-6"
      >
        <div className="flex overflow-hidden rounded-lg bg-[#fff] shadow-[0_16px_32px_-14px_rgb(0_0_0/0.35),0_0_0_0.5px_rgb(0_0_0/0.15)]">
          {/* sidebar: the modules */}
          <div className="flex w-19 shrink-0 flex-col gap-px bg-[#fafafa] p-1 shadow-[inset_-0.5px_0_0_#e5e5e5]">
            <span className="mb-1 flex items-center gap-1 px-1 pt-0.5 font-sans text-[8px] font-bold text-[#121212]">
              <span className="size-2 rounded-xs bg-[#121212]" />
              {t.appName}
            </span>
            {t.modules.map((m, i) => {
              const Icon = appIcons[i];
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => select(i)}
                  className={cn(
                    "flex items-center gap-1 rounded-sm px-1 py-0.75 text-left font-sans text-[8px] transition-colors",
                    i === index ? "bg-canary-yellow font-semibold text-[#121212]" : "text-[#52525b] hover:bg-[#f0f0f0]",
                  )}
                >
                  <Icon aria-hidden className="size-2.25 shrink-0" />
                  {m}
                </button>
              );
            })}
          </div>
          {/* the open module */}
          <div aria-hidden className="min-w-0 flex-1 p-1.5">
            <p className="mb-1 flex items-center justify-between font-sans text-[9px] font-semibold text-[#121212]">
              {t.screens[index]}
              <span className="rounded-[3px] bg-[#121212] px-1 py-px text-[6.5px] font-medium text-[#fff]">{t.actions[index]}</span>
            </p>
            <div key={index} className="animate-[tile-in_0.3s_ease-out]">
              <AppPanel index={index} />
            </div>
          </div>
        </div>
      </div>
    </Tile>
  );
}
