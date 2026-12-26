import { useEffect, useState, type RefObject } from "react";

/** True while at least `amount` (0 to 1) of the element is on screen. `once`: stays true after the first time. */
export function useInView(ref: RefObject<Element | null>, { amount, once = false }: { amount: number; once?: boolean }) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        const seen = once ? entries.some((e) => e.isIntersecting) : entries[entries.length - 1].isIntersecting;
        setInView(seen);
        if (seen && once) io.disconnect();
      },
      { threshold: amount },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, amount, once]);
  return inView;
}
