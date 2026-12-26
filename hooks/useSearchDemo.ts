import { useEffect, useReducer, useRef } from "react";
import { searchReducer, searchStart } from "@/lib/tile-state";
import { useInView } from "./useInView";
import { useReducedMotion } from "./useReducedMotion";

const TYPE_MS = 45; // per character
const HOLD_MS = 2400; // a finished query rests this long before the next

// Types each query out once the element is half on screen, one after another, and rests on the last. next()
// shows another query and ends the automatic run. With reduced motion the full query appears at once (after
// hydration, so server and client match).
export function useSearchDemo<T extends HTMLElement>(queries: string[]) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [{ query, typed, auto }, dispatch] = useReducer(searchReducer, searchStart);
  const count = queries.length;
  const length = queries[query].length;

  useEffect(() => {
    if (reduce) {
      if (typed >= length) return;
      const id = setTimeout(() => dispatch({ type: "fill", length }), 0);
      return () => clearTimeout(id);
    }
    if (!inView) return;
    if (typed < length) {
      const id = setTimeout(() => dispatch({ type: "type" }), TYPE_MS);
      return () => clearTimeout(id);
    }
    if (auto && query < count - 1) {
      const id = setTimeout(() => dispatch({ type: "advance" }), HOLD_MS);
      return () => clearTimeout(id);
    }
  }, [inView, reduce, typed, query, auto, length, count]);

  return { ref, query, typed, done: typed >= length, next: () => dispatch({ type: "next", count }) };
}
