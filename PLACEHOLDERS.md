# Placeholders and claims to confirm

> These planning notes describe the original website, preserved on `design-v1`. See [README.md](README.md) for the current homepage, contact details and release checks.

Nothing here may be invented. Fill each item with real, approved information before launch.
On the site, missing items render as `[PLACEHOLDER: …]` or are left out of structured data.

## Company facts (`src/config/site.ts`)

| Item | Where it appears | Status |
|---|---|---|
| Legal entity name | Imprint, Organization schema | missing |
| HQ street address, postal code (Dhaka) | Footer, contact, LocalBusiness schema | missing |
| Other offices or representatives | Footer, contact | missing |
| Email, phone, WhatsApp | Contact, imprint, schema | missing |
| Booking link (Cal.com / Calendly) | "Book a call" buttons (fall back to contact page) | missing, set `NEXT_PUBLIC_BOOKING_URL` |
| Social profiles | Footer, Organization `sameAs` | missing |
| Founding year, team size | About, schema | missing |
| Response-time promise (hours) | Contact page | missing; only fill with a real commitment |
| Production domain | Canonicals, sitemap, OG | assumed `https://ioclay.com`, set `NEXT_PUBLIC_SITE_URL` |

## Homepage

| Item | File | Status |
|---|---|---|
| Client logos (6) | `src/content/testimonials.ts` → `clientLogos` | placeholder |
| Certifications, partner badges | `src/content/testimonials.ts` → `certifications` | placeholder |
| 3 featured case studies | `content/work/<slug>/<locale>.mdx` | placeholder |
| Numbers: projects, countries, team, engagement length | `src/config/site.ts` → `stats` | placeholder |
| Testimonials (quote, name, role, company, photo) | `src/content/testimonials.ts` | placeholder |

## Copy claims that need confirmation

These are written as statements of how ioclay works. Confirm each is true, or edit `messages/en.json`.

- "An engineer reads every message" (contact)
- "Code reviews on every change, automated tests, documented architecture" (home, why ioclay)
- "NDAs as standard", "least-privilege access", "encrypted data at rest and in transit" (home, security)
- "Fixed-price discovery, then a fixed scope per phase or a dedicated team at a monthly rate" (home, pricing)
- "We have no reseller agreements" (AI strategy FAQ)
- "Practical exercise, paid if it takes more than two hours" (careers)
- "We read every application and reply to all of them" (Ventures)
- Typical durations: discovery 1–2 weeks, design 1–3, build 4–12; AI strategy 3–6 weeks; MVP 8–12 weeks; internal tool v1 4–8 weeks
- Bangladesh talent statement: "thousands of computer science graduates every year" (about); verify against a citable source or soften
- ioclay Ventures: structure, thesis and application process need legal review before publishing

## Legal

Privacy, cookie, terms and imprint pages are drafts and need a qualified lawyer.

## Still to create (M5)

- `/api/og` image route (metadata already points to it)
- `/brand/ioclay-logo.png` (referenced by Organization schema)
