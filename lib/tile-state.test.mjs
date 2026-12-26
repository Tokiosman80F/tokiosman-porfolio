// Run: node --test lib/tile-state.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { autoplayReducer, autoplayStart, searchReducer, searchStart } from "./tile-state.ts";

test("autoplay: a visitor's pick or hover ends it, replay restarts it", () => {
  const second = autoplayReducer(autoplayStart, { type: "advance" });
  assert.deepEqual(second, { index: 1, auto: true });
  assert.deepEqual(autoplayReducer(second, { type: "jump", index: 3 }), { index: 3, auto: true });
  const picked = autoplayReducer(second, { type: "select", index: 2 });
  assert.deepEqual(picked, { index: 2, auto: false });
  assert.equal(autoplayReducer(picked, { type: "stop" }), picked); // unchanged, so no re-render
  assert.deepEqual(autoplayReducer(second, { type: "stop" }), { index: 1, auto: false });
  assert.deepEqual(autoplayReducer(picked, { type: "replay" }), autoplayStart);
});

test("search: a new query starts untyped; asking for one wraps and ends autoplay", () => {
  const typed = searchReducer(searchReducer(searchStart, { type: "type" }), { type: "fill", length: 9 });
  assert.deepEqual(typed, { query: 0, typed: 9, auto: true });
  assert.deepEqual(searchReducer(typed, { type: "advance" }), { query: 1, typed: 0, auto: true });
  assert.deepEqual(searchReducer({ ...typed, query: 2 }, { type: "next", count: 3 }), { query: 0, typed: 0, auto: false });
});
