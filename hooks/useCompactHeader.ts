import { useEffect } from "react";

// Drives the header's size (and shows the WhatsApp button): html[data-compact] once the visitor has scrolled
// 40% of the way through the hero (#home), removed when they scroll back. html[data-nav-ready] is set one frame
// after the first check, so the header only animates on real scrolling, never on load (a mid-page reload
// starts compact).
export function useCompactHeader() {
  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("home");
      const past = hero ? -hero.getBoundingClientRect().top > hero.offsetHeight * 0.4 : window.scrollY > 8;
      document.documentElement.toggleAttribute("data-compact", past);
    };
    onScroll();
    const ready = requestAnimationFrame(() => document.documentElement.setAttribute("data-nav-ready", ""));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(ready);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}
