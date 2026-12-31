# For Keeps site feature registry

This is the canonical feature checklist for the public site. `pnpm run features:check` validates every evidence token in the protected-feature table. Add a token when a pending feature is implemented so the check can protect it from accidental removal.

## Protected features

| Feature | Evidence |
| --- | --- |
| Three pricing cards | `marker:src/components/sections/Pricing.astro#data-feature="three-tier-pricing"` |
| Highlighted member card and member price toggle | `marker:src/components/sections/Pricing.astro#data-feature="highlighted-member-card"` `marker:src/components/sections/Pricing.astro#data-feature="member-price-toggle"` |
| Pricing page | `route:/pricing` |
| Social cards and Bluesky source | `file:src/components/sections/ForKeepsSocials.astro` `marker:src/data/for-keeps-socials.json#Bluesky` |
| Flip nonprofit scenario cards | `marker:src/components/home/ClientScenarios.astro#data-client-flip` |
| Language dropdown | `file:src/components/sections/LanguagePicker.astro` |
| “How they get you” article | `file:src/content/post/how-they-get-you/index.mdx` |
| Membership rules remain configured | `config:src/config/membership.ts#earlyAccessDays` `config:src/config/membership.ts#memberFreePickMode` `config:src/config/membership.ts#subscriptionsAvailable` |
| Course price and payment status remain configured | `config:src/config/pricing.ts#coursePriceUsd` `config:src/config/pricing.ts#paymentsLive` |
| Learn it, Build it, and Keep it are button-styled primary tabs | `marker:src/components/sections/Header.astro#data-feature="primary-tabs-as-buttons"` |
| Primary navigation uses dark-filled buttons with white text in both themes | `marker:src/components/sections/Header.astro#data-button-contrast="dark-fill-white-text"` |
| Learn, Build, and Keep hubs | `route:/learn-it` `route:/build-it` `route:/keep-it` `file:src/components/content/HubTag.astro` |
| Enter the Dungeon and legacy redirect | `route:/enter-the-dungeon` `route:/start` |
| Keeper-style 404 and unavailable route | `route:/404` `route:/not-live` `file:src/components/content/KeeperNotFound.astro` |
| Scenario cards and full case-study pages | `marker:src/components/home/ClientScenarios.astro#data-client-flip` `route:/case-studies` `file:src/data/illustrative-case-studies.ts` |
| Hardware requirements card | `file:src/components/content/HardwareRequirements.astro` |
| Tavern mug support illustration | `file:public/assets/tavern-mug.svg` |
| Scorable assessment with required respondent email and one-click clipboard response, no downloads | `file:src/data/assessment-questions.ts` `marker:src/pages/assessment.astro#data-feature="clipboard-assessment-email"` `config:src/config/links.ts#siteFeedback` `file:docs/flow/formbricks-assessment.md` |
| Public routing and redirect guidance | `file:docs/flow/redirects-and-routing.md` |
| Live Discord invite and public Monero tip with copy button | `config:src/config/links.ts#discordInvite` `config:src/config/links.ts#moneroAddress` `marker:src/pages/support.astro#copyMonero` `marker:src/data/for-keeps-socials.json#Discord` |
| Six-locale translated route coverage and same-page language switching | `file:src/i18n/site-copy.ts` `file:src/i18n/routing.ts` `file:src/components/content/TranslatedPage.astro` `file:src/pages/[locale]/[...slug].astro` `file:docs/flow/locale-coverage.md` |
| Read-only pixel hero on course progress card | `file:src/components/content/PixelHero.astro` `marker:src/components/home/HeroSection.astro#PixelHero` |

## Still blocked or awaiting owner input

- Confirm the intended palette image before changing site color tokens
- Add a direct mutual NDA signing link after the template is approved and published in DocuSeal
- Replace illustrative case scenarios with real client outcomes only after evidence and publication permission are available

When a pending feature is implemented, add its concrete `file:`, `route:`, `marker:`, or `config:` evidence to the protected table. Do not remove a protected feature without owner approval.
