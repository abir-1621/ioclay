import 'server-only';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

/**
 * Rate limiting for form submissions.
 * Production: Upstash Redis (set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN, e.g. via the
 * Vercel Marketplace integration) so limits hold across serverless instances.
 * Fallback: an in-memory window per instance, which is fine for development and better than nothing.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_IN_WINDOW = 5;

let upstash: Ratelimit | null = null;
if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  upstash = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(MAX_IN_WINDOW, '10 m'),
    prefix: 'ioclay:forms',
    analytics: false,
  });
}

const memory = new Map<string, number[]>();

export async function checkRateLimit(key: string): Promise<boolean> {
  if (upstash) {
    const { success } = await upstash.limit(key);
    return success;
  }
  const now = Date.now();
  const hits = (memory.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_IN_WINDOW) {
    memory.set(key, hits);
    return false;
  }
  hits.push(now);
  memory.set(key, hits);
  if (memory.size > 5000) memory.clear();
  return true;
}
