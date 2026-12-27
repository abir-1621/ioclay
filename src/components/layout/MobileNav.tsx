'use client';
import { useRef } from 'react';
import { Icon } from '@/components/ui/Icon';
import { LanguageSwitcher } from './LanguageSwitcher';

export function MobileNav({
  links,
  labels,
}: {
  links: { href: string; label: string }[];
  labels: { open: string; close: string; language: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  return (
    <div className="small-nav">
      <button
        type="button"
        className="menu-toggle"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={labels.open}
      >
        <Icon name="menu" size={25} />
      </button>
      <dialog
        ref={dialog}
        className="mobile-menu"
        aria-label={labels.open}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="menu-content">
          <div className="menu-tools">
            <LanguageSwitcher label={labels.language} align="start" />
            <button type="button" className="menu-toggle" onClick={close} aria-label={labels.close}>
              <Icon name="close" size={25} />
            </button>
          </div>
          <nav>
            {links.map((link) => (
              <a href={link.href} onClick={close} key={link.href}>
                {link.label}
                <Icon name="arrowRight" size={24} />
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
