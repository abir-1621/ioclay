'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, m, LazyMotion, domAnimation, useReducedMotion } from 'motion/react';
import { Link } from '@/i18n/navigation';
import { Icon } from '@/components/ui/Icon';
import type { NavData } from './nav-types';

/**
 * Services mega-menu (disclosure pattern). Opens on click or keyboard, and on hover for mouse users.
 * Escape, outside click or tabbing away closes it.
 */
export function MegaMenu({ data }: { data: NavData }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onDoc = (e: PointerEvent) => {
      if (!wrapper.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDoc);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDoc);
    };
  }, [open]);

  const hover = (next: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(next), next ? 80 : 160);
  };

  return (
    <li
      ref={wrapper}
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(e) => {
        if (!wrapper.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 items-center gap-1 rounded-full px-3 text-sm text-muted transition-colors hover:text-fg aria-expanded:text-fg"
      >
        {data.servicesLabel}
        <Icon name="chevronDown" size={16} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <LazyMotion features={domAnimation} strict>
        <AnimatePresence>
          {open && (
            <m.div
              id={panelId}
              initial={reduce ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full border-b border-line bg-bg/95 shadow-2xl shadow-black/30 backdrop-blur-xl"
            >
              <div className="container-page grid grid-cols-12 gap-8 py-10">
                {data.columns.map((col) => (
                  <div key={col.href} className="col-span-4">
                    <Link
                      href={col.href}
                      onClick={() => setOpen(false)}
                      className="group inline-flex items-center gap-2 font-display text-lg font-semibold text-fg no-underline hover:text-accent-text"
                    >
                      {col.title}
                      <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <p className="mt-2 text-sm text-muted">{col.description}</p>
                    <ul className="mt-5 space-y-1">
                      {col.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-[var(--radius-md)] px-3 py-2.5 no-underline hover:bg-surface-2"
                          >
                            <span className="block text-sm font-medium text-fg">{item.label}</span>
                            {item.summary && <span className="mt-0.5 block text-xs text-muted">{item.summary}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="col-span-4 flex flex-col justify-between rounded-[var(--radius-lg)] border border-line bg-surface p-6">
                  <p className="text-sm text-muted">{data.servicesOverview.summary}</p>
                  <Link
                    href={data.servicesOverview.href}
                    onClick={() => setOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold no-underline"
                  >
                    {data.servicesOverview.label}
                    <Icon name="arrowRight" size={16} />
                  </Link>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </LazyMotion>
    </li>
  );
}
