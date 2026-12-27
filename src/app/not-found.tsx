import Link from 'next/link';
import '@/styles/globals.css';

/**
 * Fallback for requests that never reach a locale (e.g. a malformed locale segment).
 * Locale-aware 404s are rendered by app/[locale]/not-found.tsx.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" data-theme="dark">
      <body className="grid min-h-dvh place-items-center bg-bg p-8 text-fg">
        <main className="max-w-md text-center">
          <p className="font-mono text-sm text-muted">{'404'}</p>
          <h1 className="mt-4 text-3xl">{'Page not found'}</h1>
          <p className="mt-6">
            <Link href="/">{'ioclay home'}</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
