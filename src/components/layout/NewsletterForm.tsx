'use client';

import { useActionState, useId } from 'react';
import { subscribe, type NewsletterState } from '@/app/actions/newsletter';
import { Button } from '@/components/ui/Button';

type Labels = {
  emailLabel: string;
  submit: string;
  success: string;
  error: string;
  invalid: string;
  privacy: string;
  honeypot: string;
};

export function NewsletterForm({ labels }: { labels: Labels }) {
  const [state, action, pending] = useActionState<NewsletterState, FormData>(subscribe, { status: 'idle' });
  const id = useId();
  const msgId = `${id}-msg`;
  const message =
    state.status === 'success'
      ? labels.success
      : state.status === 'error'
        ? labels.error
        : state.status === 'invalid'
          ? labels.invalid
          : null;

  return (
    <form action={action} className="mt-4" noValidate>
      <label htmlFor={`${id}-email`} className="sr-only">
        {labels.emailLabel}
      </label>
      <div className="flex gap-2">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={labels.emailLabel}
          aria-describedby={`${msgId} ${id}-privacy`}
          aria-invalid={state.status === 'invalid' || undefined}
          className="min-h-11 w-full min-w-0 rounded-full border border-line-strong bg-surface px-4 text-sm text-fg placeholder:text-muted focus-visible:outline-2 focus-visible:outline-focus"
        />
        <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${id}-website`}>{labels.honeypot}</label>
          <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <Button type="submit" size="md" loading={pending} disabled={pending}>
          {labels.submit}
        </Button>
      </div>
      <p
        id={msgId}
        role="status"
        className={`mt-2 min-h-5 text-sm ${state.status === 'success' ? 'text-success' : 'text-error'}`}
      >
        {message}
      </p>
      <p id={`${id}-privacy`} className="text-xs text-muted">
        {labels.privacy}
      </p>
    </form>
  );
}
