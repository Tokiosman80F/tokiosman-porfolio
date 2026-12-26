// State rules for the self-playing Process tiles (components/sections/ProcessTiles.tsx), as pure reducers.
// The timers that drive them live in hooks/useAutoplay.ts and hooks/useSearchDemo.ts.

/** A tile that steps through `index` on its own while `auto` is on. */
export type AutoplayState = { index: number; auto: boolean };
export type AutoplayAction =
  | { type: "advance" }
  | { type: "jump"; index: number } // move without taking control from autoplay (reduced motion)
  | { type: "select"; index: number } // the visitor picked a step
  | { type: "stop" } // the visitor is on the tile
  | { type: "replay" };

export const autoplayStart: AutoplayState = { index: 0, auto: true };

export function autoplayReducer(state: AutoplayState, action: AutoplayAction): AutoplayState {
  switch (action.type) {
    case "advance":
      return { ...state, index: state.index + 1 };
    case "jump":
      return state.index === action.index ? state : { ...state, index: action.index };
    case "select":
      return { index: action.index, auto: false };
    case "stop":
      return state.auto ? { ...state, auto: false } : state;
    case "replay":
      return autoplayStart;
  }
}

/** The search tile: which `query` is showing and how many of its characters are `typed`. */
export type SearchState = { query: number; typed: number; auto: boolean };
export type SearchAction =
  | { type: "type" }
  | { type: "fill"; length: number } // the whole query at once (reduced motion)
  | { type: "advance" } // autoplay moves to the next query
  | { type: "next"; count: number }; // the visitor asked for another one (wraps, ends autoplay)

export const searchStart: SearchState = { query: 0, typed: 0, auto: true };

export function searchReducer(state: SearchState, action: SearchAction): SearchState {
  switch (action.type) {
    case "type":
      return { ...state, typed: state.typed + 1 };
    case "fill":
      return { ...state, typed: action.length };
    case "advance":
      return { ...state, query: state.query + 1, typed: 0 };
    case "next":
      return { query: (state.query + 1) % action.count, typed: 0, auto: false };
  }
}
