# ioclay website design guidelines

> **Software shaped around how you work.**

Design for someone who knows where their team loses time and wants to know whether ioclay can help. The first screen should explain what we do, make the name memorable and give that person a clear next step.

This guide covers **Concept A on `main`**. The `design-v1` branch preserves the previous design. The early planning notes and prototypes describe a broader site than the one we publish today.

[Identity](#identity) · [Homepage](#homepage) · [Colour](#colour) · [Typography](#typography) · [Layout](#layout) · [Interaction](#interaction) · [Writing](#writing) · [Adding a section](#adding-a-section) · [Review checklist](#review-checklist)

## Identity

Write **ioclay** in lowercase in every language. The “io” suggests the binary digits 1 and 0. Clay gives that idea a physical form. Use the contrast between precise geometry and handmade surfaces to tell the story.

| Hero sculpture | About still life |
| --- | --- |
| <img src="public/brand/binary-clay-small.webp" width="360" alt="Terracotta one leaning against a glazed cobalt zero"> | <img src="public/brand/layers.webp" width="360" alt="Stacked terracotta slabs with a cobalt top and a circular opening"> |
| Keep both digits, the hollow centre and the contact shadows visible. | A closer crop can emphasise the clay texture, the glaze and the relationship between layers. |

- **Wordmark.** Use [Wordmark](src/components/brand/Wordmark.tsx) inside `.brand`. The shape of the “i” and narrow “o” come from the SVG. Preserve its proportions and the accent on “io”. Use the [square mark](public/brand/io.svg) for small spaces and keep the [favicon](src/app/icon.svg) in sync.
- **Art direction.** Use one object or composition per image. Keep the clay matte, the glaze reflective and the light directional. Leave breathing room around the silhouette. Keep headings and controls in HTML so they can wrap, translate and receive focus.
- **Image delivery.** [HomeHero](src/components/hero/HomeHero.tsx) uses transparent WebP at 700 and 1,402 pixels wide. Preserve the responsive sources, dimensions and high fetch priority. Give the hero meaningful localised alt text. The About image is decorative on the page and uses empty alt text.
- **Icons.** Use [Icon](src/components/ui/Icon.tsx) for actions. The three decorative [service marks](src/components/sections/ServiceMark.tsx) repeat a line or loop with a 1.7-unit stroke in an 84 × 78 viewBox. Keep them out of the accessibility tree.

## Homepage

Keep the journey short. Each section answers a different buyer question. The [homepage component](src/app/%5Blocale%5D/page.tsx) controls the order.

| Section | Buyer question | Design and behaviour |
| --- | --- | --- |
| Header and hero | What can you do for us? | Sticky wordmark, Services, How we work, About and an outlined **Get in touch**. Place the single H1 beside the sculpture. **Explore services** is the filled action. **Talk to us** is the quieter link. |
| `#services` | Which service fits? | Present Custom software, Automation & AI and IT support on one ink background. Separate columns with fine rules. Give each a short description and its own email subject. |
| `#approach` | What happens next? | Four numbered disclosures cover understanding the problem, testing the idea, rollout and ongoing support. Open the first by default. |
| `#about` | Who is ioclay? | Pair the still life with two short paragraphs about the name, the team in Dhaka and how the company works. |
| `#contact` | How do I reach you? | Use a full-width cobalt band, a direct question, a visible email link and **Copy email**. |
| Footer | Where can I change my preferences? | Keep the local time, language picker, theme control and link to `#top` easy to find. |

**Current publishing scope.** Leave project references, portfolio pages, demos, client logos, testimonials and performance figures off the public site. This includes navigation, metadata, alternate languages and empty states. Omit unfinished sections entirely. Revisit this rule when the owner decides to publish work and can supply approved material.

## Colour

Use the semantic variables in [globals.css](src/styles/globals.css) for controls and text. [landing.css](src/styles/landing.css) defines the homepage bands and layout. The hex values below make it easy to match a design file to the implementation.

| Role | CSS variable | Light, default | Dark |
| --- | --- | --- | --- |
| Page canvas | `--bg` | `#F7F5EF` | `#0E1624` |
| Headings and primary text | `--fg` | `#101927` | `#F7F5EF` |
| Supporting text | `--muted` | `#435062` | `#BAC6D8` |
| Menus and raised surfaces | `--surface` | `#FFFFFF` | `#192333` |
| Filled action | `--accent` | `#2446D6` | `#A7BAFF` |
| Text on filled action | `--accent-ink` | `#FFFFFF` | `#0B0B0A` |
| Link text and focus ring | `--accent-text`, `--focus` | `#2446D6` | `#8FA5FF` |

The **Services** band uses `--ink` (`#141F30`) in light mode and `#1B283B` in dark mode. Its headings use `--paper` (`#F7F5EF`), its descriptions use `#CCD4E0` and its line art uses `#A7BCFF`. The **Contact** band keeps `--blue` (`#2446D6`) and white text in both themes. Terracotta comes from the artwork. Keep interactive elements visually consistent with the blue actions.

As a contrast reference, the current light-theme supporting text on porcelain measures **7.5:1**. White on the cobalt button measures **7.2:1**. Recheck new colour combinations in their actual states, including hover and focus.

## Typography

The [local fonts](src/lib/fonts.ts) supply Inter and Space Grotesk. Use **Inter** for homepage copy, the hero, display headings and service titles. Space Grotesk supplies the general heading style and the outlined “clay” lettering. Use monospaced numerals sparingly, as in the process steps.

| Element | Desktop size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- |
| English hero H1 | `clamp(2.85rem, 6.14vw, 6.05rem)` | 735 | 1.018 | −0.072em |
| Hero introduction | `clamp(1.05rem, 1.52vw, 1.55rem)` | 430 | 1.46 | −0.025em |
| Section heading `.display` | `clamp(2.35rem, 4.4vw, 4.5rem)` | 635 | 1.06 | −0.06em |
| Service heading | `clamp(1.55rem, 2.18vw, 2.18rem)` | 595 | 1.18 | −0.044em |
| About and process body | `clamp(1.08rem, 1.37vw, 1.34rem)` | Inherited | 1.58 | −0.018em |

Keep the hero introduction within 42ch and About copy near 48ch on desktop. Reserve the largest display size for the main promise. A short uppercase label with a leading rule introduces each section. The Contact heading has its own larger scale.

English uses three deliberate lines in `landing.title`. The coloured final punctuation comes from `landing.end`. Let each translation find its own line breaks. Preserve the script-specific fonts, normal tracking and extra line height for Arabic, Bangla, Japanese and Chinese.

## Layout

Use `.measure` to align the content edges with the header. It caps the content at **1,420px** with `clamp(22px, 5vw, 86px)` side gutters. Use `.panel` for standard vertical padding of `clamp(72px, 8.5vw, 136px)`. The hero and Services have their own spacing. Use whitespace and fine dividers to group related content.

| Viewport width | Expected layout |
| --- | --- |
| Above 980px | Hero copy takes 52% and artwork 48%. Three service columns. Two columns each for How we work and About. |
| 980px and below | Tighten navigation and column gaps. The About image crops to a square until the layout stacks. |
| 800px and below | Switch to the mobile menu. Stack service rows, process and About. Show About copy above the image. |
| 760px and below | Stack hero copy above the sculpture. Centre the artwork at `min(87%, 410px)`. Use a 73px header and 62px standard section padding. |
| 470px and below | Reduce the wordmark to 92px and narrow the service icon column. |
| 365px and below | Use 16px gutters, a 78px wordmark and a service mark above each description. |

The 761–800px range intentionally combines a compact menu with a split hero. Check it when changing navigation, headline length or artwork proportions.

## Interaction

- **Actions.** Reuse `.action.filled`, `.action.outlined`, `.action.plain` and `.inline-action`. The homepage uses a 7px button radius. Use links for destinations and buttons for actions such as copying the address. Keep the primary action easy to identify.
- **Navigation.** Keep section IDs stable. [Header](src/components/layout/Header.tsx) includes the locale in links so they work from other routes. [MobileNav](src/components/layout/MobileNav.tsx) uses a native dialog. Keep the close control, Escape key and keyboard focus behaviour intact.
- **Disclosures.** Keep native `details` and `summary` elements with their shared group name. The plus turns 45° when open. The entire summary should remain clickable.
- **Contact.** Read the email from [site.ts](src/config/site.ts). A service link opens a draft with an encoded, localised subject. [CopyEmail](src/components/sections/CopyEmail.tsx) announces success and selects the address for manual copying when clipboard access fails.
- **Focus and motion.** Keep the 2px focus outline with a 3px offset, using white on the two coloured bands. The sculpture settles once over 750ms. Action arrows shift by 2–3px. Respect reduced motion and keep content readable without animation.

## Writing

Use the words a business owner or operations lead would use. Name the task, say what changes and explain what the team still controls. Prefer short verbs and sentence case. Remove claims about savings, credentials, response times or availability unless the company has verified them.

| If a draft says | Try |
| --- | --- |
| “Accelerate your digital transformation.” | “Connect the tools your team already uses.” |
| “Harness the power of intelligent automation.” | “Automate routine handoffs and keep approvals with your team.” |
| “Submit an enquiry.” | “Talk to us.” |

Keep public text in [messages](messages/). The homepage uses `landing` plus shared labels such as `nav`, `common` and `footer`. Update every [supported locale](src/i18n/locales.ts) when adding a label. Use logical CSS properties for right-to-left layouts, mirror directional arrows and keep email addresses readable left to right. Record language review in [TRANSLATION_REVIEW.md](TRANSLATION_REVIEW.md).

## Adding a section

First write down the visitor question it answers. If an existing section already answers it, improve that section. For a new text section on the page background, start with this pattern inside the homepage component. The example uses its existing `t` translator and requires matching keys under `landing` in each language.

```tsx
<section className="measure panel" aria-labelledby="guidance-title">
  <p className="section-label">{t('guidance.label')}</p>
  <h2 className="display" id="guidance-title">{t('guidance.title')}</h2>
  <p className="essay">{t('guidance.body')}</p>
</section>
```

For a full-width colour band, put `.panel` on the outer section and `.measure` on an inner wrapper. Add a navigation link only when the destination deserves a permanent place in the menu. Update the desktop and mobile experience together.

## Review checklist

- [ ] Confirm the first screen still explains the offer and gives visitors a clear next step.
- [ ] Check 320px, 390px, 768px, 1,024px and 1,440px widths. Look for clipped artwork, overlapping links, horizontal scrolling and headings hidden behind the sticky header.
- [ ] Review light and dark themes, 200% zoom, reduced motion and keyboard-only navigation. Check the skip link, menu, disclosures, language picker and focus return.
- [ ] Check a long translation such as German, right-to-left Arabic and a non-Latin script such as Bangla. Verify the logo and email keep their orientation.
- [ ] Open each email draft without sending. Confirm the recipient, service subjects, copy confirmation and manual fallback.
- [ ] Run `npm run verify`. It checks messages, types, lint, production build and [generated homepage HTML](scripts/check-homepage.mjs). The wider catalogue contains unpublished copy. Review the homepage results separately.
- [ ] If the structure intentionally changes, update the matching checks and this guide in the same change. Record what you tested and any remaining visual checks.
