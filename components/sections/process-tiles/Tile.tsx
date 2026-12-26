import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Tile({ dark, className, children }: { dark?: boolean; className?: string; children: ReactNode }) {
  return (
    <article
      className={cn(
        "relative flex flex-col overflow-hidden rounded-2xl",
        dark
          ? "ink-card bg-ink-black bg-[radial-gradient(90%_60%_at_0%_100%,rgb(255_255_255/0.12),transparent_60%)]"
          : "bg-surface-container-low",
        className,
      )}
    >
      {children}
    </article>
  );
}

export function TileTitle({ dark, children }: { dark?: boolean; children: ReactNode }) {
  return (
    <h3 className={cn("max-w-xs font-sans text-body-md font-semibold", dark ? "text-on-primary" : "text-ink-black")}>
      {children}
    </h3>
  );
}

export function TileText({ dark, children }: { dark?: boolean; children: ReactNode }) {
  return (
    <p className={cn("mt-unit-2 max-w-sm font-sans text-body-sm", dark ? "text-on-primary-container" : "text-ink-muted")}>
      {children}
    </p>
  );
}
