'use client';

import { useEffect, useRef } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { Icon } from '@/components/ui/Icon';
import { buttonClasses } from '@/components/ui/Button';
import type { NavData } from './nav-types';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

/** Mobile navigation in a native modal <dialog>: focus trap, Escape and inert background for free. */
export function MobileNav({
  data,
  labels,
}: {
  data: NavData;
  labels: { open: string; close: string; language: string; theme: { theme: string; toLight: string; toDark: string } };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label={labels.open}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="grid size-11 place-items-center rounded-full text-fg hover:bg-surface-2 lg:hidden"
      >
        <Icon name="menu" />
      </button>
      <dialog
        ref={dialog}
        aria-label={labels.open}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-fg backdrop:bg-black/60"
      >
        <div className="flex h-full flex-col">
          <div className="container-page flex h-[var(--header-h)] shrink-0 items-center justify-end gap-1 border-b border-line">
            <ThemeToggle labels={labels.theme} />
            <button
              type="button"
              aria-label={labels.close}
              onClick={close}
              className="grid size-11 place-items-center rounded-full hover:bg-surface-2"
            >
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label={labels.open} className="container-page flex-1 overflow-y-auto py-6">
            <p className="eyebrow mb-3">{data.servicesLabel}</p>
            {data.columns.map((col) => (
              <div key={col.href} className="mb-6">
                <Link href={col.href} onClick={close} className="font-display text-xl font-semibold text-fg no-underline">
                  {col.title}
                </Link>
                <ul className="mt-2 space-y-0.5 border-s border-line ps-4">
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} onClick={close} className="block py-2 text-muted no-underline hover:text-fg">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {data.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    className="flex min-h-14 items-center justify-between font-display text-xl text-fg no-underline"
                  >
                    {link.label}
                    <Icon name="chevronRight" size={18} className="text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <LanguageSwitcher label={labels.language} align="start" placement="up" />
            </div>
          </nav>
          <div className="container-page shrink-0 border-t border-line py-4">
            <Link href={data.cta.href} onClick={close} className={buttonClasses('primary', 'lg', 'w-full')}>
              {data.cta.label}
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
