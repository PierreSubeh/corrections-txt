// Basic in memory rate limiting, per serverless instance. It stops casual
// hammering of the public APIs; it is not a distributed quota.

type Hits = { stamps: number[] };
const buckets = new Map<string, Hits>();

export function clientIp(headers: Headers): string {
  const fwd = headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return headers.get('x-real-ip') || 'unknown';
}

export function rateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const entry = buckets.get(key) ?? { stamps: [] };
  entry.stamps = entry.stamps.filter((t) => now - t < windowMs);
  if (entry.stamps.length >= limit) {
    buckets.set(key, entry);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - entry.stamps[0])) / 1000) };
  }
  entry.stamps.push(now);
  buckets.set(key, entry);
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (!v.stamps.some((t) => now - t < windowMs)) buckets.delete(k);
    }
  }
  return { ok: true, retryAfter: 0 };
}
