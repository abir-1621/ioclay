'use server';

import { z } from 'zod';
import { checkRateLimit } from '@/lib/rate-limit';
import { clientKey } from '@/lib/request-meta';

export type NewsletterState = { status: 'idle' | 'success' | 'error' | 'invalid' };

const schema = z.object({
  email: z.email().max(200),
  website: z.string().max(0).optional(), // honeypot
});

/**
 * Adds a subscriber to a Resend audience (RESEND_API_KEY + RESEND_AUDIENCE_ID).
 * Swap the fetch for your newsletter provider if you use a different one.
 */
export async function subscribe(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const parsed = schema.safeParse({
    email: formData.get('email'),
    website: formData.get('website') ?? undefined,
  });
  if (!parsed.success) {
    // A filled honeypot looks like success to the bot.
    if (formData.get('website')) return { status: 'success' };
    return { status: 'invalid' };
  }
  if (!(await checkRateLimit(await clientKey('newsletter')))) return { status: 'error' };

  const key = process.env.RESEND_API_KEY;
  const audience = process.env.RESEND_AUDIENCE_ID;
  if (!key || !audience) {
    console.warn('[newsletter] RESEND_API_KEY or RESEND_AUDIENCE_ID not set; subscription not stored.');
    return { status: process.env.NODE_ENV === 'production' ? 'error' : 'success' };
  }
  try {
    const res = await fetch(`https://api.resend.com/audiences/${audience}/contacts`, {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ email: parsed.data.email, unsubscribed: false }),
    });
    return { status: res.ok ? 'success' : 'error' };
  } catch {
    return { status: 'error' };
  }
}
