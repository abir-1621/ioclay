# Translation review tracker

Every non-English string is a machine-assisted draft until a native speaker signs it off.
Status per locale: run `npm run check:i18n` for coverage. Missing keys fall back to English at runtime.

| Locale | Language | Drafted so far | Native reviewer | Status |
|---|---|---|---|---|
| bn | Bangla | Shell: meta, common, nav, footer, offices, consent, errors | | TODO: native review |
| ar | Arabic | Shell (as above) | | TODO: native review |
| de | German | Shell (as above) | | TODO: native review |
| fr | French | Shell (as above) | | TODO: native review |
| es | Spanish | Shell (as above) | | TODO: native review |
| pt | Portuguese (Brazil) | Shell (as above) | | TODO: native review |
| ja | Japanese | Shell (as above) | | TODO: native review |
| zh | Chinese (Simplified) | Shell (as above) | | TODO: native review |

Page copy (home, services, startups, industries, about, careers, contact, legal) is translated in M6.

## Points for reviewers

- Brand name stays lowercase "ioclay" in every script.
- Tagline adapted, not literal: de "Aus 1 und 0 formen wir alles.", ja "1と0から、あらゆるものをかたちに。", zh "从 1 和 0 出发，塑造一切。". Confirm it lands.
- Spanish uses "tú"; German uses "Sie"; French uses "vous". Confirm the register per market.
- Portuguese is Brazilian. Decide whether Portugal needs separate wording.
- Japanese footer keeps "All rights reserved." in English, which is common practice; confirm.
- Dhaka spelling: es/pt "Daca", fr "Dacca". Confirm the preferred exonym.
