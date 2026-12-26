import { site } from "@/content/site";

// First-visit loader on phones and small tablets (below md): Toki's name, animated.
//   1. "Toki" rises in letter by letter (large, logo font)
//   2. a canary highlight box sweeps open and "Osman" rises inside it (the hero's highlight-box language)
//   3. the canary dot pops, the job title fades in, a canary bar fills along the bottom
//   4. the whole panel lifts away like a curtain, revealing the page
// CSS only, so it never waits for JavaScript or window load: gone 0.95s after the first paint. Once per
// session: the inline script in app/layout.tsx sets html[data-loader-done] before paint for repeat views.
// Hidden from screen readers, from md (invisible, not display: none, so rotating a phone doesn't replay it)
// and with reduced motion (the global rule turns animations off, so it would never leave).

const [FIRST, LAST] = site.person.split(" ");
const STEP = 25; // ms between letters
const ease = "cubic-bezier(0.22,1,0.36,1)";

function Letters({ word, delay }: { word: string; delay: number }) {
  return word.split("").map((ch, i) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
      <span className="inline-block animate-[splash-rise_0.35s_var(--splash-ease)_both]" style={{ animationDelay: `${delay + i * STEP}ms` }}>
        {ch}
      </span>
    </span>
  ));
}

export function SplashLoader() {
  const lastAt = 200; // "Osman" starts once its box has swept open
  return (
    <div
      aria-hidden
      style={{ ["--splash-ease" as string]: ease }}
      className="fixed inset-0 z-100 flex flex-col bg-white px-page-pad-mobile pt-24 pb-[max(2rem,env(safe-area-inset-bottom))] animate-[splash-out_0.3s_cubic-bezier(0.76,0,0.24,1)_0.65s_both] md:invisible motion-reduce:hidden [html[data-loader-done]_&]:hidden"
    >
      <div className="flex flex-1 flex-col justify-center">
        <p className="font-logo text-[clamp(3.75rem,19vw,6rem)] leading-[0.95] font-bold tracking-tight text-ink-black">
          <Letters word={FIRST} delay={0} />
        </p>
        <p className="mt-2 flex items-end font-logo text-[clamp(3.75rem,19vw,6rem)] leading-[0.95] font-bold tracking-tight">
          {/* canary box sweeps open from the left, then the letters rise inside it */}
          <span className="relative inline-block px-2">
            <span
              className="absolute inset-0 origin-left animate-[splash-sweep_0.3s_var(--splash-ease)_both] rounded-md border-2 border-on-accent bg-canary-yellow shadow-[4px_4px_0_var(--color-on-accent)]"
              style={{ animationDelay: "100ms" }}
            />
            <span className="relative text-on-accent">
              <Letters word={LAST} delay={lastAt} />
            </span>
          </span>
          <span
            className="mb-[0.12em] ml-2 inline-block size-[0.22em] animate-[splash-dot_0.25s_var(--splash-ease)_both] rounded-[0.05em] border-[0.05em] border-ink-black bg-canary-yellow"
            style={{ animationDelay: `${lastAt + LAST.length * STEP + 75}ms` }}
          />
        </p>
        <p
          className="mt-unit-6 animate-[splash-fade_0.25s_var(--splash-ease)_both] font-mono text-mono-tag tracking-widest text-ink-muted uppercase"
          style={{ animationDelay: `${lastAt + LAST.length * STEP}ms` }}
        >
          {site.jobTitle} · Design to deploy
        </p>
      </div>

      {/* progress: a canary bar filling across the bottom */}
      <span className="block h-0.75 w-full overflow-hidden rounded-full bg-border-hairline">
        <span className="block h-full origin-left animate-[splash-bar_0.65s_var(--splash-ease)_both] rounded-full bg-canary-yellow" />
      </span>
    </div>
  );
}
