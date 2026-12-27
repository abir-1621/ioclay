import type { ReactNode } from 'react';
import '@/styles/globals.css';
import '@/styles/landing.css';

/**
 * The <html> element lives in app/[locale]/layout.tsx so `lang` and `dir` are set per locale.
 * This root layout only exists so that app/not-found.tsx and app/global-error.tsx have a parent.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
