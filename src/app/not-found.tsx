import Link from 'next/link';
import '@/styles/globals.css';

/**
 * Fallback for requests that never reach a locale (e.g. a malformed locale segment).
 * Locale-aware 404s are rendered by app/[locale]/not-found.tsx.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" data-theme="light">
      <body className="bg-bg text-fg grid min-h-dvh place-items-center p-8">
        <main className="max-w-md text-center">
          <p className="text-muted font-mono text-sm">{'404'}</p>
          <h1 className="mt-4 text-3xl">{'Page not found'}</h1>
          <p className="mt-6">
            <Link href="/">{'ioclay home'}</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
