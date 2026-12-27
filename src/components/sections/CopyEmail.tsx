'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';

export function CopyEmail({
  email,
  copy,
  copied,
  manual,
}: {
  email: string;
  copy: string;
  copied: string;
  manual: string;
}) {
  const [state, setState] = useState<'ready' | 'copied' | 'manual'>('ready');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const field = useRef<HTMLInputElement>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function write() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
      timer.current = setTimeout(() => setState('ready'), 2800);
    } catch {
      setState('manual');
      requestAnimationFrame(() => {
        field.current?.focus();
        field.current?.select();
      });
    }
  }
  return (
    <div className="copy-block">
      <button type="button" onClick={write} className="copy-action">
        <Icon name={state === 'copied' ? 'check' : 'copy'} size={18} />
        <span role="status">{state === 'copied' ? copied : copy}</span>
      </button>
      {state === 'manual' && (
        <label>
          {manual}
          <input readOnly value={email} ref={field} onFocus={(e) => e.target.select()} dir="ltr" />
        </label>
      )}
    </div>
  );
}
