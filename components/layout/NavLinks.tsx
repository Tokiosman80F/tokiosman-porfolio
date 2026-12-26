"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { NavLink } from "@/content/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useCompactHeader } from "@/hooks/useCompactHeader";
import { cn } from "@/lib/utils";

// Desktop nav links in an inset tray, with a canary highlight chip (ink edge, the site's highlight-box
// style) that slides to the section currently in view (useActiveSection). Also drives the header's size
// (useCompactHeader).
//
// Chip motion: it slides between links only while visible. When it appears it is placed under the link
// instantly and fades in; when it hides it fades out where it is (it never grows out of, or shrinks into,
// the tray's edge).

type Chip = { left: number; width: number; visible: boolean; slide: boolean };

export function NavLinks({ links, servicesMenu }: { links: NavLink[]; servicesMenu: ReactNode }) {
  const active = useActiveSection(links);
  useCompactHeader();
  const [chip, setChip] = useState<Chip>({ left: 0, width: 0, visible: false, slide: false });
  const trayRef = useRef<HTMLUListElement>(null);

  // Place the chip under the active link, relative to the tray (not the link's own list item)
  useEffect(() => {
    const tray = trayRef.current;
    if (!tray) return;
    const measure = () => {
      const el = active ? tray.querySelector<HTMLElement>(`a[href="${active}"]`) : null;
      setChip((prev) => {
        if (!el) return { ...prev, visible: false, slide: false };
        const left = el.getBoundingClientRect().left - tray.getBoundingClientRect().left;
        return { left, width: el.offsetWidth, visible: true, slide: prev.visible };
      });
    };
    measure();
    // Re-measure when the tray resizes (web fonts loading, viewport changes)
    const ro = new ResizeObserver(measure);
    ro.observe(tray);
    return () => ro.disconnect();
  }, [active]);

  return (
    <ul ref={trayRef} className="relative flex items-center gap-1 rounded-xl bg-surface-container-low p-1">
      <span
        aria-hidden
        className={cn(
          "absolute top-1 bottom-1 left-0 rounded-lg border border-ink-black bg-canary-yellow shadow-offset-sm duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          chip.slide ? "transition-[translate,width,opacity]" : "transition-opacity",
          chip.visible ? "opacity-100" : "opacity-0",
        )}
        style={{ translate: `${chip.left}px 0`, width: chip.width }}
      />
      {links.map(({ label, href }) => {
        const current = href === active;
        const isServices = href === "/#services";
        return (
          <li key={href} className={cn("relative", isServices && "group/services")}>
            <a
              href={href}
              aria-current={current ? "true" : undefined}
              className={cn(
                "block rounded-lg px-unit-3 py-1.5 font-mono text-mono-meta tracking-wider uppercase transition-colors",
                current ? "font-bold text-on-accent" : "text-on-surface-variant hover:bg-white hover:text-ink-black",
              )}
            >
              {label}
            </a>
            {isServices && servicesMenu}
          </li>
        );
      })}
    </ul>
  );
}
