import { useEffect, useReducer, useRef } from "react";
import { autoplayReducer, autoplayStart } from "@/lib/tile-state";
import { useInView } from "./useInView";
import { useReducedMotion } from "./useReducedMotion";

// Steps through `count` states once, `ms` apart, when the element is 40% on screen, then rests. The visitor
// takes over with select / stop; replay runs it again.
// `finishOnReduce`: with reduced motion, jump straight to the last state instead of staying on the first.
// Never branch the render itself on useReducedMotion(): the server can't know it, so the first client
// render must match; the reduced-motion state is applied right after hydration instead.
export function useAutoplay<T extends HTMLElement>(count: number, ms: number, finishOnReduce = false) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [{ index, auto }, dispatch] = useReducer(autoplayReducer, autoplayStart);

  useEffect(() => {
    if (reduce) {
      if (!finishOnReduce || !auto) return;
      const t = setTimeout(() => dispatch({ type: "jump", index: count - 1 }), 0);
      return () => clearTimeout(t);
    }
    if (!inView || !auto || index >= count - 1) return;
    const t = setTimeout(() => dispatch({ type: "advance" }), ms);
    return () => clearTimeout(t);
  }, [inView, reduce, auto, index, count, ms, finishOnReduce]);

  return {
    ref,
    index,
    select: (i: number) => dispatch({ type: "select", index: i }),
    stop: () => dispatch({ type: "stop" }),
    replay: () => dispatch({ type: "replay" }),
  };
}
