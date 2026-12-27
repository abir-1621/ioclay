'use client';

import { useCallback, useEffect, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/Button';

const KEY = 'ioclay-consent';
type Choice = 'granted' | 'denied';

/**
 * GDPR-friendly consent. Nothing optional loads until the visitor chooses.
 * Analytics: Plausible (cookie-less). It loads only after "Allow analytics".
 * Configure with NEXT_PUBLIC_PLAUSIBLE_DOMAIN (and optionally NEXT_PUBLIC_PLAUSIBLE_SRC for self-hosting).
 */
function loadPlausible() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain || document.getElementById('plausible')) return;
  const s = document.createElement('script');
  s.id = 'plausible';
  s.defer = true;
  s.dataset.domain = domain;
  s.src = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC ?? 'https://plausible.io/js/script.js';
  document.head.appendChild(s);
}

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function CookieConsent({
  labels,
}: {
  labels: { title: string; body: string; accept: string; reject: string; policy: string };
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choice = readChoice();
    if (choice === 'granted') loadPlausible();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!choice) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener('ioclay:consent-open', reopen);
    return () => window.removeEventListener('ioclay:consent-open', reopen);
  }, []);

  const decide = useCallback((choice: Choice) => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      /* ignore */
    }
    if (choice === 'granted') loadPlausible();
    else document.getElementById('plausible')?.remove();
    setOpen(false);
  }, []);

  if (!open) return null;

  return (
    <section
      role="region"
      aria-labelledby="consent-title"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-[var(--radius-lg)] border border-line bg-surface p-5 shadow-2xl shadow-black/40 sm:inset-x-auto sm:end-4 sm:bottom-4"
    >
      <h2 id="consent-title" className="text-base">
        {labels.title}
      </h2>
      <p className="mt-2 text-sm text-muted">
        {labels.body}{' '}
        <Link href="/legal/cookies">{labels.policy}</Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="md" onClick={() => decide('granted')}>
          {labels.accept}
        </Button>
        <Button size="md" variant="secondary" onClick={() => decide('denied')}>
          {labels.reject}
        </Button>
      </div>
    </section>
  );
}

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('ioclay:consent-open'))}
      className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
    >
      {label}
    </button>
  );
}
