# ioclay website: milestones

> These planning notes describe the original website, preserved on `design-v1`. See [README.md](README.md) for the current homepage, contact details and release checks.

Hosting: Vercel. Every milestone ends with a review on a preview URL and approval before the next starts.

| # | Milestone | Status |
|---|---|---|
| M0 | Decisions and accounts (accent, fonts, domain, Vercel, services) | Accent: cobalt glaze on stoneware grey. Fonts: Space Grotesk + Inter (provisional). Rest open. |
| M1 | Foundation | **Done, awaiting review** |
| M2 | Component library + `/styleguide` | Not started (several components already exist, see below) |
| M3 | Core pages in English + contact form | Not started (homepage already built) |
| M4 | Remaining pages | Not started |
| M5 | SEO layer | Not started (metadata helpers and JSON-LD builders exist) |
| M6 | Translation of all copy | Not started (shell strings drafted in 8 languages) |
| M7 | Quality, security, compliance | Not started (security headers + consent banner exist) |
| M8 | Launch on Vercel | Not started |

## M1 Foundation: what was built

- Next.js 16 (App Router), TypeScript strict, Tailwind CSS 4 with a CSS-variable token layer, ESLint, Prettier.
- Design tokens (`src/styles/globals.css`): stoneware grey scale, cobalt glaze accent, status colours, dark (default) and light themes, fluid type scale with `clamp()`, 12-column grid, 8px spacing. Contrast ratios noted next to each text pair.
- Fonts, all self-hosted: Space Grotesk + Inter via `next/font/local` (preloaded, size-adjusted fallbacks). Script fonts for Bangla, Arabic, Japanese and Chinese load only on their own locale.
- i18n with next-intl: 9 locale-prefixed routes, `/` redirects by cookie then `Accept-Language`, manual choice stored in `NEXT_LOCALE` for a year. Untranslated keys fall back to English.
- RTL: `dir="rtl"` for Arabic, logical CSS properties throughout, directional icons mirror.
- Theme switching without a flash on load; preference stored locally.
- Layout shell: skip link, sticky header with Services mega-menu, mobile menu (native modal dialog), language switcher in each language's own script, theme toggle, footer with sitemap, Dhaka office and live local time, newsletter form, social slot, legal links, cookie settings.
- SVG wordmark: the "i" carries the flag of a 1 and the "o" is the narrow oval of a 0.
- Already in place for later milestones: production 3D hero, homepage with all 11 sections, base UI components, security headers, consent banner, SEO and JSON-LD helpers.

## Verified in M1

- `tsc`, ESLint and `next build` pass; all 9 locales prerender statically.
- `/` redirects to `/de` for a German browser and `/ar` for Arabic; a `NEXT_LOCALE=ja` cookie wins over the header.
- `/ar` renders `<html lang="ar" dir="rtl">` with the Arabic font stylesheet and Arabic shell text.
- Unknown paths return a localized 404 (HTTP 404).
- Security headers present (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy).
- Exactly one `<h1>` on the homepage.

Not yet verified: visual rendering in a real browser (no browser available in the build sandbox), Lighthouse scores, screen-reader pass. These are part of M2 and M7.
