# ioclay

A light-first Next.js website for custom software, automation and ongoing IT support. The original design is preserved on the `design-v1` branch. The current site is on `main`.

Read the [website design guidelines](DESIGN.md) before changing the layout, copy or artwork. The guide includes the current colour and type settings, a section template and a review checklist.

## Getting started

Use Node.js 22 or 24 and run `npm ci`, then `npm run dev`. The English homepage is at [localhost:3000/en](http://localhost:3000/en).

## Editing

- The homepage lives in `src/app/[locale]/page.tsx`. Its responsive styles are in `src/styles/landing.css`.
- Edit the `landing` section in each of the nine files in `messages/`. Other sections include unused copy from the original site. The navigation and footer use shared labels.
- Set the public email in `src/config/site.ts`. General and service-specific links open a visitor’s email app. No mail credentials are needed.
- The artwork is served from `public/brand/`. The light theme is the default. The language and theme controls are in the footer.

## Verification

Run `npm run verify` for message coverage, type checks, lint, production build and checks on the generated homepages. The full message catalog includes draft pages, so the overall percentage includes text that is not published. The homepage check separately requires all current landing labels in every locale.

## Before publishing

Confirm the production origin via `NEXT_PUBLIC_SITE_URL`, review the localized copy, and test the layout and contact links on real devices. Analytics are optional and disabled by default. Review the privacy information before enabling them.
