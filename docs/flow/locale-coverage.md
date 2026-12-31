# Locale route coverage

Updated: 2026-12-31

## Built routes

All six configured locales now serve the same 16 public routes. `en-GB` is the default at root with no prefix; the other five use their locale prefix.

| Locale | Prefix | Routes |
| --- | --- | --- |
| English (UK) | `/` | 16 default routes plus blog articles and changelog |
| English (US) | `/en-US/` | 16 translated routes |
| Spanish (Mexico) | `/es-MX/` | 16 translated routes |
| Spanish (Spain) | `/es-ES/` | 16 translated routes |
| French | `/fr/` | 16 translated routes |
| French (Canada) | `/fr-CA/` | 16 translated routes |

Translated routes: `/`, `/about`, `/assessment`, `/blog`, `/build-it`, `/case-studies`, `/changelog`, `/contact`, `/courses`, `/enter-the-dungeon`, `/keep-it`, `/learn-it`, `/not-live`, `/pricing`, `/start`, `/support`, plus `/404`.

`/es` redirects to `/es-MX` via `public/_redirects`. It is not one of the six configured locales.

## Source of translations

- `src/i18n/site-copy.ts` holds `ui` strings and `pages` copy for all 6 locales, authored from three base languages (English, Spanish, French) with regional overrides for `en-US`, `es-ES`, and `fr-CA`.
- `src/i18n/dictionaries.ts` holds `homeCopy` and `navigationLabels` for all 6 locales. All `status` values are `current`.
- `src/components/content/TranslatedPage.astro` renders localized routes with translated headings, copy, bullets, buttons, metadata, support block, social links, and support note.
- `src/components/sections/Header.astro`, `Footer.astro`, `SupportNote.astro`, `HubTag.astro`, and `LanguagePicker.astro` localize labels, links, and aria labels from `Astro.currentLocale`.

## Language picker behavior

- All six languages appear in the picker on every locale.
- Collapsed trigger shows the fixed abbreviation (`EN-UK`, `EN-US`, `ES-MEX`, `ES-ES`, `FR`, `FR-CAN`).
- Option labels follow the current page language.
- Links use `localizedPath(Astro.url.pathname, locale)` in `src/i18n/routing.ts`, so switching keeps the current route, query, and hash.
- `Layout.astro` saves `window.scrollY` to `sessionStorage` on `a[data-locale]` click and restores it on `astro:page-load`; theme toggle also preserves scroll.

## Verification

- `pnpm run flow:check` checks that all 5 non-default locales have every required route and enforces visible-copy rules across all 108 built pages.
- Browser check on 2026-12-31: `/es-MX/assessment/` scrolled to y=240, switched to `Francés (CAN)` → `/fr-CA/assessment/` at y=240 with the French heading rendered. Theme toggle preserved y=240.
- Browser check: no English leftovers in visible Spanish or French copy, apart from proper nouns and the intentional "Overseer" mobile label.

## Notes

- Blog article bodies and changelog entries on default English routes remain in English. Localized `/<locale>/blog` uses translated route copy; full article translation is a later content pass.
