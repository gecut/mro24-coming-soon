/**
 * Sliding-window limiter kept in memory, which is enough for a single instance.
 * A rejected attempt is not recorded, so the block always ends on time.
 */
export function createRateLimiter({
  limit,
  windowMs,
}: {
  limit: number;
  windowMs: number;
}) {
  const hits = new Map<string, number[]>();
  let sweptAt = 0;

  return {
    allow(key: string, now = Date.now()): boolean {
      const cutoff = now - windowMs;

      // Drop keys that went quiet, so the map cannot grow forever.
      if (now - sweptAt >= windowMs) {
        sweptAt = now;
        for (const [other, times] of hits) {
          if ((times.at(-1) ?? 0) <= cutoff) hits.delete(other);
        }
      }

      const recent = (hits.get(key) ?? []).filter((time) => time > cutoff);
      const allowed = recent.length < limit;
      if (allowed) recent.push(now);
      hits.set(key, recent);
      return allowed;
    },
    size: () => hits.size,
  };
}

/**
 * The app sits behind one trusted proxy, which appends the address it saw.
 * Earlier entries come from the client and cannot be trusted.
 */
export function clientIp(forwardedFor: string | null): string {
  return forwardedFor?.split(",").at(-1)?.trim() || "unknown";
}
