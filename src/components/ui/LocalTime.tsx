'use client';

import { useEffect, useState } from 'react';

/** Live local time for an office, formatted for the visitor's locale. */
export function LocalTime({ timeZone, locale }: { timeZone: string; locale: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (!now) return <span className="tabular-nums text-muted">{'--:--'}</span>;

  const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone }).format(now);
  return (
    <time dateTime={now.toISOString()} className="tabular-nums">
      {time}
    </time>
  );
}
