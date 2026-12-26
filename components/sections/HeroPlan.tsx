"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hero, type HeroNeed } from "@/content/hero";
import { cn } from "@/lib/utils";

// The hero's sheet of paper: the visitor picks what's slowing them down and gets an example plan as AI drafted
// it (mono) with Toki's edits on top: the weak part struck out, the better one written in on canary. The edits
// draw themselves in once per pick (CSS, globals.css edit-*); without JS or with reduced motion they're just there.
// All four plans share one grid cell, so the sheet is as tall as the longest and never jumps.

export type HeroPlanItem = HeroNeed & { service: string; href: string; facts: string[] };

const STEP = 450; // ms between edited lines

export function HeroPlan({ items }: { items: HeroPlanItem[] }) {
  const [active, setActive] = useState(0);
  const t = hero.plan;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-ink-black bg-white text-left shadow-offset-lg">
      <fieldset className="border-b border-ink-black bg-surface-container-low p-unit-4 sm:p-unit-6">
        <legend className="float-left mb-unit-3 w-full font-display text-headline-sm font-bold text-ink-black">{t.question}</legend>
        <div className="clear-both grid grid-cols-2 gap-unit-2">
          {items.map((item, i) => (
            <label
              key={item.slug}
              className={cn(
                "flex min-h-12 cursor-pointer items-center rounded-lg border px-unit-3 py-unit-2 font-sans text-body-sm font-medium transition-[background-color,border-color] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink-black motion-reduce:transition-none sm:text-body-md",
                i === active ? "border-on-accent bg-canary-yellow text-on-accent shadow-offset-sm" : "border-border-strong bg-white text-ink-black hover:border-ink-black",
              )}
            >
              <input type="radio" name="hero-need" checked={i === active} onChange={() => setActive(i)} className="sr-only" />
              {item.need}
            </label>
          ))}
        </div>
      </fieldset>

      <p aria-live="polite" className="sr-only">
        {t.example}: {items[active].service}
      </p>
      <div className="grid">
        {items.map((item, i) => (
          <div key={item.slug} className={cn("col-start-1 row-start-1 flex flex-col p-unit-4 sm:p-unit-6", i !== active && "invisible")}>
            <div className="flex flex-wrap items-center justify-between gap-x-unit-4 gap-y-unit-1 font-sans text-body-sm text-ink-muted">
              <span>{t.example}</span>
              <span className="flex items-center gap-unit-3">
                <span className="font-mono">{t.draftKey}</span>
                <span className="rounded-sm bg-canary-yellow px-1.5 font-semibold text-on-accent">{t.editKey}</span>
              </span>
            </div>

            <ul className="mt-unit-4 space-y-unit-3">
              {item.lines.map((l, n) => (
                <li key={l.before} className="font-mono text-[0.875rem] leading-7 text-on-surface-variant sm:text-body-md sm:leading-7">
                  {l.before}
                  <del
                    className={cn(
                      "bg-[linear-gradient(currentColor,currentColor)] bg-size-[100%_2px] bg-position-[0_55%] bg-no-repeat text-ink-muted no-underline",
                      i === active && "animate-[edit-strike_0.25s_ease-out_both]",
                    )}
                    style={{ animationDelay: `${500 + n * STEP}ms` }}
                  >
                    {l.cut}
                  </del>
                  <span className="sr-only"> {t.changedTo}</span>{" "}
                  <ins
                    className={cn(
                      "rounded-sm bg-[linear-gradient(var(--color-canary-yellow),var(--color-canary-yellow))] bg-size-[100%_100%] bg-no-repeat box-decoration-clone px-1 py-0.5 font-sans font-semibold text-on-accent no-underline",
                      i === active && "animate-[edit-write_0.35s_ease-out_both]",
                    )}
                    style={{ animationDelay: `${700 + n * STEP}ms` }}
                  >
                    {l.fix}
                  </ins>
                  {l.after}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center gap-unit-3 pt-unit-6">
              <Image
                src="/images/toki-osman.jpg"
                alt=""
                width={48}
                height={48}
                className="size-11 shrink-0 rounded-full border border-ink-black object-cover object-top"
              />
              <p className="font-sans text-body-sm text-on-surface-variant sm:text-body-md">
                <span className="font-semibold text-ink-black">{t.signature}:</span> {item.note}
              </p>
            </div>

            <div className="mt-unit-4 flex flex-wrap items-center justify-between gap-x-unit-4 gap-y-unit-2 border-t border-border-hairline pt-unit-4 font-sans text-body-sm text-ink-black sm:text-body-md">
              <p>
                <span className="font-semibold">{item.facts[0]}</span>
                <span className="text-ink-muted">, {item.facts[1].charAt(0).toLowerCase() + item.facts[1].slice(1)}</span>
              </p>
              <Link href={item.href} className="group tap-target inline-flex items-center gap-unit-2 font-semibold hover:underline">
                {t.link}
                <span className="sr-only">: {item.service}</span>
                <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
