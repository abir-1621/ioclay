'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon';

export const THEME_STORAGE_KEY = 'ioclay-theme';

/** Inline script for <head>: applies the stored theme before first paint (no flash). Dark is the default. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark')}catch(e){}})();`;

type Labels = { theme: string; toLight: string; toDark: string };

export function ThemeToggle({ labels, className = '' }: { labels: Labels; className?: string }) {
  const [theme, setTheme] = useState<'light' | 'dark' | null>(null);

  useEffect(() => {
    // Sync with the attribute set by the inline script before hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  }, []);

  function toggle() {
    const next = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable: theme still applies for this page view */
    }
    setTheme(next);
    window.dispatchEvent(new CustomEvent('ioclay:theme', { detail: next }));
  }

  const label = theme === null ? labels.theme : theme === 'light' ? labels.toDark : labels.toLight;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg ${className}`}
    >
      <Icon name="sun" className="hidden dark:block" />
      <Icon name="moon" className="hidden light:block" />
    </button>
  );
}
