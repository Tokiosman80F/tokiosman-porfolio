import { useCallback, useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: { sitekey: string; theme: string; size: string }) => string;
      reset: (id?: string) => void;
      remove: (id: string) => void;
    };
  }
}

const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

// Cloudflare Turnstile widget. Put `widgetEl` on an empty div and pass `render` to the script's onReady.
// Rendered explicitly, not by the script's one-off page scan, so the widget also appears after a
// client-side navigation. Its theme follows the site's at render time.
// ponytail: toggling the theme later doesn't restyle the widget; re-render on data-theme change if it matters.
export function useTurnstile() {
  const widgetEl = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  const render = useCallback(() => {
    if (!window.turnstile || !widgetEl.current || widgetId.current) return;
    // Turnstile throws on a missing or malformed key. Uncaught in an effect, that would replace the whole page
    // with Next's error screen; without the widget only sending fails, and the form then offers email and WhatsApp.
    try {
      widgetId.current = window.turnstile.render(widgetEl.current, {
        sitekey,
        theme: document.documentElement.dataset.theme === "dark" ? "dark" : "light",
        size: "flexible",
      });
    } catch (e) {
      console.error("[contact] Turnstile (is NEXT_PUBLIC_TURNSTILE_SITE_KEY set?):", e);
    }
  }, []);

  const reset = useCallback(() => {
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }, []);

  useEffect(() => {
    render(); // script already loaded (remount); otherwise its onReady renders it
    return () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [render]);

  return { widgetEl, render, reset };
}
