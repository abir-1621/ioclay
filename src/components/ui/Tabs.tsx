'use client';

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

/**
 * Accessible tabs (WAI-ARIA tabs pattern, automatic activation).
 * Arrow keys follow reading direction, so they work naturally in RTL.
 */
export function Tabs({ label, tabs }: { label: string; tabs: { id: string; label: ReactNode; panel: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    let next = active;
    if (e.key === forward) next = (active + 1) % tabs.length;
    else if (e.key === back) next = (active - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="flex gap-1 overflow-x-auto rounded-full border border-line bg-surface p-1"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${uid}-tab-${tab.id}`}
            aria-selected={i === active}
            aria-controls={`${uid}-panel-${tab.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="min-h-10 shrink-0 rounded-full px-4 text-sm font-medium text-muted transition-colors hover:text-fg aria-selected:bg-surface-2 aria-selected:text-fg"
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${uid}-panel-${tab.id}`}
          aria-labelledby={`${uid}-tab-${tab.id}`}
          hidden={i !== active}
          tabIndex={0}
          className="mt-6 rounded-[var(--radius-md)] focus-visible:outline-2 focus-visible:outline-focus"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
