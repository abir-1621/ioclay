'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { localeMeta, locales, type Locale } from '@/i18n/locales';
import { Icon } from '@/components/ui/Icon';

/**
 * Language switcher showing every language in its own script.
 * Choosing a language navigates to the same page in that locale; the proxy stores the choice
 * in the NEXT_LOCALE cookie, so "/" remembers it next time.
 */
export function LanguageSwitcher({
  label,
  align = 'end',
  placement = 'down',
}: {
  label: string;
  align?: 'start' | 'end';
  placement?: 'down' | 'up';
}) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: PointerEvent) => {
      if (!wrapper.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      ref={wrapper}
      className="relative"
      onBlur={(e) => {
        if (!wrapper.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className="text-muted hover:bg-surface-2 hover:text-fg flex min-h-11 items-center gap-2 rounded-full px-3 text-sm transition-colors"
      >
        <Icon name="globe" size={18} />
        <span className="sr-only">{`${label}: `}</span>
        <span lang={localeMeta[locale].hreflang}>{localeMeta[locale].nativeName}</span>
        <Icon name="chevronDown" size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <ul
        id={listId}
        hidden={!open}
        className={`border-line bg-surface absolute z-50 max-h-[min(60svh,30rem)] min-w-48 overflow-y-auto rounded-[var(--radius-md)] border p-1.5 shadow-2xl shadow-black/30 ${align === 'end' ? 'end-0' : 'start-0'} ${placement === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'}`}
      >
        {locales.map((l) => {
          const meta = localeMeta[l];
          const current = l === locale;
          return (
            <li key={l}>
              <Link
                href={pathname}
                locale={l}
                lang={meta.hreflang}
                hrefLang={meta.hreflang}
                dir={meta.dir}
                aria-current={current ? 'true' : undefined}
                onClick={() => setOpen(false)}
                className="text-fg hover:bg-surface-2 hover:text-fg aria-[current]:text-accent-text flex min-h-11 items-center justify-between gap-4 rounded-[var(--radius-sm)] px-3 text-sm no-underline"
              >
                <span>{meta.nativeName}</span>
                {current && <Icon name="check" size={16} />}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
