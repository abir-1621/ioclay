import 'server-only';
import { headers } from 'next/headers';
import { createHash } from 'node:crypto';

/** Hashed client IP: used as a rate-limit key without storing the raw address. */
export async function clientKey(scope: string) {
  const h = await headers();
  const ip = h.get('x-real-ip') ?? h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  return `${scope}:${createHash('sha256').update(ip).digest('hex').slice(0, 32)}`;
}

/** Cloudflare Turnstile verification. Skipped when TURNSTILE_SECRET_KEY is not configured. */
export async function verifyTurnstile(token: string | undefined | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
      cache: 'no-store',
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
