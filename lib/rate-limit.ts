// Sliding-window limit: true while `key` has made fewer than `max` allowed calls in the last `windowMs`.
// In memory: each server instance counts on its own and restarts reset it. The fallback for allowShared().
const hits = new Map<string, number[]>();
const MAX_KEYS = 10_000;

export function allow(key: string, max: number, windowMs: number, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  const ok = recent.length < max;
  if (ok) recent.push(now);
  if (hits.size >= MAX_KEYS && !hits.has(key)) hits.clear(); // keeps memory bounded under a flood
  hits.set(key, recent);
  return ok;
}

// The same limit counted in Upstash Redis (the store the blog view counter uses), so every server instance
// shares it and a restart doesn't reset it. Fixed window: the count expires `windowMs` after the first call.
// Without the env vars, or if Redis fails or is slow, it falls back to allow(), so the form keeps working.
export async function allowShared(key: string, max: number, windowMs: number) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return allow(key, max, windowMs);
  try {
    const res = await fetch(`${url}/multi-exec`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([["SET", `limit:${key}`, 0, "PX", windowMs, "NX"], ["INCR", `limit:${key}`]]),
      cache: "no-store",
      signal: AbortSignal.timeout(2_000),
    });
    const count = Number(((await res.json()) as { result?: unknown }[])[1]?.result);
    if (!res.ok || !(count > 0)) throw new Error(`HTTP ${res.status}`);
    return count <= max;
  } catch (e) {
    console.error("[rate-limit] Redis:", e);
    return allow(key, max, windowMs);
  }
}
