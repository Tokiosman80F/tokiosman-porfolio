// Run: node --test lib/rate-limit.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { allow, allowShared } from "./rate-limit.ts";

test("blocks after the limit, per key, and recovers when the window passes", () => {
  const hour = 3_600_000;
  for (let i = 0; i < 5; i++) assert.equal(allow("a", 5, hour, 1000 + i), true);
  assert.equal(allow("a", 5, hour, 2000), false);
  assert.equal(allow("b", 5, hour, 2000), true);
  assert.equal(allow("a", 5, hour, 1000 + hour + 10), true);
});

test("shared: counts in Redis, and falls back to memory when Redis fails", async (t) => {
  t.mock.method(console, "error", () => {});
  Object.assign(process.env, { KV_REST_API_URL: "https://redis.test", KV_REST_API_TOKEN: "t" });
  let count = 0;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(url, "https://redis.test/multi-exec");
    assert.deepEqual(JSON.parse(init.body), [["SET", "limit:c", 0, "PX", 1000, "NX"], ["INCR", "limit:c"]]);
    return Response.json([{ result: "OK" }, { result: ++count }]);
  });
  assert.deepEqual([await allowShared("c", 2, 1000), await allowShared("c", 2, 1000), await allowShared("c", 2, 1000)], [true, true, false]);
  t.mock.method(globalThis, "fetch", async () => Response.json({ error: "down" }, { status: 500 }));
  assert.deepEqual([await allowShared("d", 1, 60_000), await allowShared("d", 1, 60_000)], [true, false]);
});
