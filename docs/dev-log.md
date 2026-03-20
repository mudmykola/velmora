# Velmora Dev Log

Status: Active
Scope: Chronological delivery history

## 2026-03-20 12:52 EET

- Type: Fix
- Title: Stabilize checkout delivery lookups and surface real provider configuration errors
- Summary: Fixed the Ukrposhta postcode flow, made delivery dropdowns load when the user focuses the field, switched Ukrposhta office lookup to the correct postal-code contract, and surfaced explicit checkout guidance when the Nova Poshta key is invalid or the Ukrposhta bearer token is missing.
- Affected module/route/tool: Checkout delivery tab, delivery API routes, Nova Poshta and Ukrposhta service layer, checkout localization
- Issue reference: [Internal] Checkout: Stabilize Nova Poshta and Ukrposhta city and office selection

## 2026-03-20 13:00 EET

- Type: Fix
- Title: Hide the inactive Ukrposhta shipping method from checkout
- Summary: Removed Ukrposhta from the visible checkout shipping methods and normalized the selected delivery state so customers only see active delivery options while the Ukrposhta integration remains incomplete.
- Affected module/route/tool: Checkout delivery method flow
- Issue reference: [Internal] Checkout: Hide inactive Ukrposhta shipping option

## 2026-03-16 15:35 EET

- Type: Refactor
- Title: Convert homepage shipping progress into a live cart-synced edge tab
- Summary: Replaced the static homepage shipping block with a compact click-to-expand shipping tab that reads the real cart subtotal, progress, and free-shipping state from the shared cart drawer store.
- Affected module/route/tool: Homepage floating shipping indicator, cart composable, locale content
- Issue reference: [Internal] UI/UX: Convert homepage shipping progress into a live cart-synced edge tab

## 2026-03-16 16:05 EET

- Type: Refactor
- Title: Normalize storefront inputs and slider controls through shared UI primitives
- Summary: Added reusable input and slider navigation UI components, then migrated newsletter signup, header search states, and homepage rails to the shared patterns so form fields feel thicker and slider controls stay visually consistent across the storefront.
- Affected module/route/tool: UI primitives, newsletter section, header search panels, featured products rail, UGC rail
- Issue reference: [Internal] UI: Normalize storefront inputs and slider controls through shared UI primitives

## 2026-03-16 16:18 EET

- Type: Improvement
- Title: Strengthen newsletter signup input presence
- Summary: Increased the newsletter email field height, spacing, and surface treatment so the subscribe form reads like a stronger premium input block instead of a thin inline field.
- Affected module/route/tool: Newsletter section
- Issue reference: [Internal] UI: Refine newsletter signup input presentation

## 2026-03-16 16:24 EET

- Type: Improvement
- Title: Increase newsletter email field height further
- Summary: Raised the newsletter input height again and slightly enlarged its surface treatment so the placeholder field feels visibly fuller inside the signup panel.
- Affected module/route/tool: Newsletter section
- Issue reference: [Internal] UI: Increase newsletter email field height

## 2026-03-16 16:38 EET

- Type: Refactor
- Title: Rebuild homepage trust values section into a more premium store block
- Summary: Reworked the homepage values section into a calmer trust-focused storefront block with stronger hierarchy, icon-driven cards, and more SEO-friendly trust copy for certified home textiles, secure checkout, and easy returns.
- Affected module/route/tool: Homepage values section, localized homepage content
- Issue reference: [Internal] UI: Rebuild homepage values section

## 2026-03-16 17:02 EET

- Type: Refactor
- Title: Rebuild storefront footer and normalize footer navigation data
- Summary: Reworked the global footer into a richer branded layout with locale-driven navigation, contact, and social groups, and aligned the menu data so collection links no longer depend on inconsistent translation keys.
- Affected module/route/tool: Global footer, locale navigation and footer content
- Issue reference: [Internal] UI: Rebuild storefront footer and normalize footer menu data

## 2026-03-16 17:10 EET

- Type: Improvement
- Title: Add copyright line to the global footer
- Summary: Added a locale-driven copyright line to the footer bottom bar so the branded footer now includes the expected legal baseline alongside the SEO support text.
- Affected module/route/tool: Global footer, locale footer content
- Issue reference: [Internal] UI: Add footer copyright line

## 2026-03-16 17:18 EET

- Type: Improvement
- Title: Add payment system icons to the footer trust row
- Summary: Added a compact locale-driven payment row next to the footer copyright using a shared payment icon component so the footer now carries calmer checkout trust signals without overpowering the layout.
- Affected module/route/tool: Global footer, UI payment icon primitive, locale footer content
- Issue reference: [Internal] UI: Add payment system icons to footer

## 2026-03-16 17:24 EET

- Type: Improvement
- Title: Simplify footer trust row and reduce payment icon prominence
- Summary: Removed the extra footer support line and payment label from the bottom bar, then reduced the payment icon size so the trust row feels lighter and more refined.
- Affected module/route/tool: Global footer, payment icon primitive, locale footer content
- Issue reference: [Internal] UI: Simplify footer trust row

## 2026-03-16 17:42 EET

- Type: Refactor
- Title: Rebrand the storefront from Velmora to Solmio
- Summary: Replaced the public brand name across runtime config, core storefront UI, localized SEO copy, and brand storytelling content so the site now consistently presents Solmio as the active home textiles brand.
- Affected module/route/tool: Runtime brand config, localized storefront content, header, hero, product rail, UGC, footer, README
- Issue reference: [Internal] Core: Rebrand storefront from Velmora to Solmio

## 2026-03-16 17:48 EET

- Type: Refactor
- Title: Normalize remaining technical Solmio brand identifiers
- Summary: Renamed the package identifier and aligned remaining Shopify test mocks so the technical project surface no longer carries the previous brand name in runtime-adjacent configuration.
- Affected module/route/tool: Package manifest, Shopify server tests
- Issue reference: [Internal] Core: Normalize remaining Solmio technical brand identifiers

## 2026-03-10 16:30 EET

- Type: Feature
- Title: Initialize project operations foundation
- Summary: Created discovery, backlog, dev log, and repository ignore rules for the new Velmora Nuxt 4 storefront.
- Affected module/route/tool: Repository foundation, docs, workflow
- Issue reference: [Internal] Core: Initialize Nuxt 4 storefront foundation

## 2026-03-10 16:45 EET

- Type: Feature
- Title: Initialize Nuxt 4 storefront foundation
- Summary: Scaffolded Velmora on Nuxt 4, added core modules, created the first localized brand shell, and prepared Shopify GraphQL and sitemap integration boundaries.
- Affected module/route/tool: App shell, homepage, i18n, SEO, sitemap, Shopify integration
- Issue reference: [Internal] Core: Initialize Nuxt 4 storefront foundation

## 2026-03-10 17:10 EET

- Type: Refactor
- Title: Normalize folder-first page routing structure
- Summary: Rebuilt page routes into domain folders, renamed the collection route to the agreed singular domain, and added the base dynamic collection detail route.
- Affected module/route/tool: App pages, navigation, sitemap, localized route content
- Issue reference: [Internal] Frontend: Normalize folder-first page routing structure

## 2026-03-10 17:30 EET

- Type: Improvement
- Title: Establish Tailwind and SCSS styling foundation
- Summary: Added shared design tokens, Tailwind theme extensions, SCSS foundation layers, reusable utility primitives, and a project styling standards document for consistent team styling workflow.
- Affected module/route/tool: Styling foundation, Tailwind config, SCSS tokens, UI workflow docs
- Issue reference: [Internal] UI/UX: Define design tokens and typography system

## 2026-03-10 17:45 EET

- Type: Improvement
- Title: Adopt Buduj Sans as project typeface
- Summary: Added local `@font-face` integration for Buduj Sans, switched typography tokens to the brand typeface, and documented the required local font asset structure for the project.
- Affected module/route/tool: Typography foundation, styling standards, brand font workflow
- Issue reference: [Internal] UI/UX: Adopt Buduj Sans as brand typeface

## 2026-03-10 18:20 EET

- Type: Feature
- Title: Define Velmora brand and frontend concept
- Summary: Formalized the Velmora brand direction, replaced the previous font plan with KyivType Sans and e-Ukraine, aligned the earth-tone token system, and documented the frontend styling principles for the ecommerce experience.
- Affected module/route/tool: Brand system, typography foundation, styling standards, project README
- Issue reference: [GH #3] UI/UX: Define Velmora brand and frontend design concept

## 2026-03-10 19:30 EET

- Type: Improvement
- Title: Add initial automated test baseline
- Summary: Configured Vitest, added first unit tests for navigation, sitemap route output, and Shopify Storefront API boundary behavior, and formalized the rule that testable changes must ship with tests.
- Affected module/route/tool: Test workflow, server utilities, composables, project delivery rules
- Issue reference: [GH #4] DX: Add initial unit test baseline and mandatory test coverage rule

## 2026-03-13 13:55 EET

- Type: Feature
- Title: Integrate Sanity CMS for storefront copy
- Summary: Added Sanity Studio configuration, modeled the homepage content schema, wired homepage text to Sanity with i18n fallback, and formalized the admin-first rule for editable content delivery.
- Affected module/route/tool: CMS layer, homepage content flow, environment contract, project workflow rules
- Issue reference: [GH #6] Core: Integrate Sanity CMS for storefront content editing

## 2026-03-13 14:20 EET

- Type: Fix
- Title: Stabilize Sanity Studio local startup dependencies
- Summary: Added missing Sanity peer dependencies at the project root and normalized the Studio dev script to use polling mode for more stable local startup in constrained macOS watcher environments.
- Affected module/route/tool: Sanity Studio, package dependencies, local admin startup workflow
- Issue reference: [GH #7] Core: Stabilize Sanity Studio peer dependencies for local admin startup

## 2026-03-13 14:35 EET

- Type: Fix
- Title: Expose root Sanity config for Studio CLI
- Summary: Added a root `sanity.config.ts` entrypoint that re-exports the CMS config so the Sanity CLI can discover the project configuration without changing the internal `cms/` structure.
- Affected module/route/tool: Sanity Studio CLI startup, CMS configuration structure
- Issue reference: [GH #8] Core: Expose root Sanity config for Studio CLI startup

## 2026-03-13 14:45 EET

- Type: Fix
- Title: Load Sanity environment variables for Studio startup
- Summary: Added explicit `.env` loading for the Sanity Studio and CLI configs and normalized the schema import path so the local admin resolves the correct Sanity project instead of falling back to `local`.
- Affected module/route/tool: Sanity Studio environment resolution, CLI startup, CMS configuration
- Issue reference: [GH #9] Core: Load environment variables for Sanity Studio and CLI

## 2026-03-13 15:00 EET

- Type: Fix
- Title: Remove browser-bundled dotenv from Sanity Studio
- Summary: Moved `.env` loading from Sanity config imports into the Studio CLI startup command so the browser bundle no longer crashes on `dotenv_config.js` while still resolving the correct local project credentials.
- Affected module/route/tool: Sanity Studio startup script, environment loading, local admin stability
- Issue reference: [GH #10] Core: Remove browser-bundled dotenv import from Sanity Studio config

## 2026-03-13 15:10 EET

- Type: Fix
- Title: Replace Studio env fallback with explicit Sanity project config
- Summary: Added a shared Sanity project config with explicit project and dataset values so the Studio browser bundle no longer falls back to `local` during runtime while CLI and Studio stay aligned.
- Affected module/route/tool: Sanity Studio config, CLI config, local admin project resolution
- Issue reference: [GH #11] Core: Replace runtime env fallback with explicit Sanity Studio project config

## 2026-03-13 15:20 EET

- Type: Improvement
- Title: Normalize local environment template workflow
- Summary: Cleaned up `.env.example` to keep it as a safe shared template and documented the rule that new environment variables must be added to the example contract while `.env` remains local-only.
- Affected module/route/tool: Environment contract, onboarding workflow, team rules
- Issue reference: [GH #12] DX: Normalize environment file workflow and example contract

## 2026-03-14 14:35 EET

- Type: Feature
- Title: Connect Shopify homepage products flow
- Summary: Added a dedicated Shopify products service and local API endpoint, extended homepage content for a featured-products block, and rendered the first live Shopify product cards on the homepage with safe empty-state behavior.
- Affected module/route/tool: Shopify Storefront API layer, homepage product section, CMS/i18n homepage content, server API
- Issue reference: [GH #13] Core: Connect Shopify Storefront API and render first homepage products

## 2026-03-14 14:50 EET

- Type: Refactor
- Title: Source homepage products from selected Shopify collection
- Summary: Moved Shopify query documents into an explicit GraphQL folder, made homepage products depend on a configured collection handle, and verified that the live Storefront request currently fails with `UNAUTHORIZED`, explaining the empty block state.
- Affected module/route/tool: Shopify GraphQL layer, homepage featured products configuration, CMS schema, storefront debugging flow
- Issue reference: [GH #14] Core: Refactor Shopify GraphQL layer and source homepage products from selected collection

## 2026-03-14 15:10 EET

- Type: Fix
- Title: Correct Shopify private token authorization header
- Summary: Updated the server-side Shopify fetch layer to use the correct private Storefront token header, verified `200 OK` against the live Storefront API, and confirmed that the `women` collection now returns products.
- Affected module/route/tool: Shopify Storefront API auth layer, homepage products feed, live commerce verification
- Issue reference: [GH #15] Core: Use correct Shopify private token header for server-side Storefront API requests

## 2026-03-14 15:20 EET

- Type: Improvement
- Title: Make homepage product section visible during collection testing
- Summary: Added a reactive homepage product fetch tied to the configured collection handle and kept the featured-products section visible with localized empty-state messaging so collection/debug issues are visible in the UI.
- Affected module/route/tool: Homepage featured products section, Shopify collection testing flow, localized empty states
- Issue reference: [GH #16] UI: Make homepage featured-products section visible with reactive collection fetch and empty state

## 2026-03-14 15:35 EET

- Type: Feature
- Title: Support multiple reusable Shopify product sections on homepage
- Summary: Extended the homepage content model to support repeatable featured-product sections with independent collection handles, preserved backward compatibility with the legacy single block, and updated homepage rendering to output multiple reusable product sections.
- Affected module/route/tool: Homepage CMS model, Shopify product section rendering, reusable storefront sections
- Issue reference: [GH #17] Frontend: Support reusable homepage Shopify product sections with independent collection handles

## 2026-03-14 15:45 EET

- Type: Fix
- Title: Restore homepage featured-products fallback rendering
- Summary: Fixed a regression where the homepage fallback content still exposed only the legacy single featured-products object after the multi-section refactor, preventing any product block from rendering before repeatable CMS sections were configured.
- Affected module/route/tool: Homepage fallback content builder, reusable featured-products rendering, content normalization tests
- Issue reference: [GH #18] Fix: Restore homepage featured product section fallback after multi-section refactor

## 2026-03-14 15:55 EET

- Type: Fix
- Title: Verify homepage Shopify cards with direct page-level source
- Summary: Bypassed Sanity for the homepage featured-products block, hardwired the section to the `women` collection, and switched SSR fetching to call the Shopify server service directly so the homepage can validate live product rendering without CMS or local API dependencies.
- Affected module/route/tool: Homepage featured-products section, direct Shopify SSR fetch path, storefront debugging flow
- Issue reference: [GH #19] Fix: Verify homepage Shopify products without Sanity dependency

## 2026-03-14 16:10 EET

- Type: Improvement
- Title: Refactor homepage products into compact ecommerce slider cards
- Summary: Reworked the homepage featured-products UI into a compact horizontal ecommerce slider with smaller media-first cards, scroll controls, and reusable money-formatting helpers while preserving the Shopify product data flow.
- Affected module/route/tool: Homepage product cards, slider interaction, localized product UI labels, product formatting utilities
- Issue reference: [GH #20] UI: Convert homepage featured products into compact ecommerce slider cards

## 2026-03-14 16:20 EET

- Type: Fix
- Title: Stabilize homepage Shopify products after full page reload
- Summary: Removed the unstable hydration re-fetch path for the temporary direct homepage Shopify section and switched the block to server-populated Nuxt state so the SSR product payload survives a full reload without being overwritten on the client.
- Affected module/route/tool: Homepage Shopify product hydration flow, SSR payload stability, direct product section rendering
- Issue reference: [GH #21] Fix: Stabilize homepage Shopify product hydration after page reload

## 2026-03-14 17:05 EET

- Type: Refactor
- Title: Remove Sanity CMS and restore JSON-first content flow
- Summary: Removed the Sanity module, scripts, configs, schemas, env contract, and homepage runtime wiring, then reverted shared storefront content flow back to the localized JSON sources with updated docs and dependency lockfile cleanup.
- Affected module/route/tool: Nuxt module stack, homepage content source, environment contract, repository docs, dependency surface
- Issue reference: [GH #22] Refactor: Remove Sanity CMS and restore JSON-first content flow

## 2026-03-14 17:20 EET

- Type: Feature
- Title: Rebuild homepage structure around a richer merchandising flow
- Summary: Reworked the homepage to follow the reference storefront's section rhythm with a Velmora-specific announcement bar, category rail, promo tiles, two reusable Shopify product sliders, editorial section, room-based merchandising cards, journal cards, and newsletter block; all collection links and slider handles now default to `women` in the locale JSON for later replacement.
- Affected module/route/tool: Homepage section architecture, reusable home components, locale JSON content model, Shopify homepage merchandising flow
- Issue reference: [GH #23] UI: Redesign homepage structure based on Xclusive Couture reference

## 2026-03-14 17:30 EET

- Type: Improvement
- Title: Rebuild header and homepage around a stronger CRO-first flow
- Summary: Reworked the global header into a richer storefront header with promo topbar, visible search, utility actions, and quick collection links; redesigned the homepage hero into a true banner and reordered the homepage so users hit the primary hero and first product rail earlier, with supporting merchandising and editorial sections following in a stronger conversion-oriented sequence.
- Affected module/route/tool: Global header, homepage hero banner, homepage section order, locale-driven header and hero content
- Issue reference: [GH #24] UI: Rebuild homepage and header around stronger CRO-first storefront structure

## 2026-03-14 17:45 EET

- Type: Improvement
- Title: Align storefront header main row and replace header glyphs with Nuxt Icon
- Summary: Refined the `site-header__main` layout so the brand, search, and action areas align more consistently across breakpoints, and replaced improvised header symbols with `NuxtIcon` for the mobile toggle, search inputs, utility link, and cart controls.
- Affected module/route/tool: Global header layout, storefront search controls, header icon system, locale-driven header UI copy
- Issue reference: [GH #25] UI: Align storefront header main row and replace ad-hoc symbols with Nuxt Icon

## 2026-03-14 17:58 EET

- Type: Refactor
- Title: Normalize homepage component architecture into route and reusable domains
- Summary: Moved homepage-only sections out of the generic `home` folder into a route-aligned `components/index` domain, extracted the reusable Shopify merchandising slider into `components/product`, updated homepage component usage, and documented the expected layering standard for future work.
- Affected module/route/tool: Homepage component architecture, reusable storefront merchandising components, route-domain component conventions, repository architecture docs
- Issue reference: [GH #26] Refactor: Normalize homepage component architecture and extract reusable commerce sections

## 2026-03-14 22:20 EET

- Type: Refactor
- Title: Enforce folder-per-component architecture across storefront components
- Summary: Reworked the component layer so each storefront section or shared module now lives in its own folder with a single entry component file, updated homepage and layout composition to the new structure, and documented that repository docs are the source of truth when implementation choices are unclear.
- Affected module/route/tool: Component folder architecture, homepage section composition, layout component paths, repository standards documentation
- Issue reference: [GH #27] Refactor: Enforce folder-per-component architecture for storefront sections

## 2026-03-14 22:28 EET

- Type: Refactor
- Title: Remove the incorrect index component bucket from homepage sections
- Summary: Removed the artificial `components/index` layer, moved homepage sections into direct root component folders such as `components/hero` and `components/announcement`, and updated repository rules to explicitly forbid page-name buckets like `index` for component storage.
- Affected module/route/tool: Homepage component structure, component naming rules, repository architecture standards
- Issue reference: [GH #28] Refactor: Remove index component domain and flatten homepage sections into root component folders

## 2026-03-14 22:32 EET

- Type: Improvement
- Title: Redesign homepage announcement bar with a styled countdown
- Summary: Rebuilt the homepage announcement section into a richer merchandising bar with stronger hierarchy, promo points, CTA, and a dedicated countdown block, then wired it back into the homepage and added tested countdown helpers for the timer state.
- Affected module/route/tool: Homepage announcement section, countdown UI, localized announcement content model, homepage section composition
- Issue reference: [GH #29] UI: Redesign announcement bar with countdown and stronger merchandising entry

## 2026-03-14 22:36 EET

- Type: Fix
- Title: Rebuild announcement bar into a proper compact promo strip
- Summary: Reworked the oversized announcement section into a true compact promo strip with shorter copy, a tighter CTA treatment, and a slimmer countdown card so the area behaves like a real announcement bar instead of a secondary hero.
- Affected module/route/tool: Announcement bar layout, countdown presentation, localized promo copy
- Issue reference: [GH #30] Fix: Rebuild announcement bar into a proper compact promo strip

## 2026-03-14 22:39 EET

- Type: Refactor
- Title: Inline the announcement countdown back into AnnouncementBar
- Summary: Removed the unnecessary child countdown component and kept the timer UI and state directly inside `AnnouncementBar.vue`, while documenting that section internals should stay together unless there is a clear reuse or complexity reason to split them.
- Affected module/route/tool: Announcement bar component structure, countdown ownership, repository component-splitting rule
- Issue reference: [GH #31] Refactor: Inline announcement countdown back into AnnouncementBar

## 2026-03-14 23:02 EET

- Type: Refactor
- Title: Add AI context contract and remove redundant repository docs
- Summary: Added `AI_CONTEXT.md` as the primary architecture and AI-generation contract, reduced duplication across README and team rules, and removed outdated local backlog and discovery docs that no longer matched the repository workflow or structure.
- Affected module/route/tool: Repository documentation structure, architecture source of truth, AI generation rules, onboarding docs
- Issue reference: [GH #32] Docs: Add AI context contract and remove redundant repository documentation

## 2026-03-14 23:07 EET

- Type: Fix
- Title: Move AI context contract into the docs directory
- Summary: Relocated `AI_CONTEXT.md` into the `docs/` folder to keep repository documentation files grouped consistently, then updated the README and team-rules references to the new path.
- Affected module/route/tool: Documentation structure, architecture source-of-truth references
- Issue reference: [GH #33] Docs: Move AI context contract into the docs directory and align references

## 2026-03-14 23:18 EET

- Type: Refactor
- Title: Add frontend architecture guide with current-state alignment snapshot
- Summary: Added `docs/FRONTEND_ARCHITECTURE.md` as a dedicated frontend architecture guide, documented the target layering and module model, and compared that target directly with the current repository state so future refactors can move toward a shared architecture instead of guessing.
- Affected module/route/tool: Frontend architecture documentation, repository alignment guidance, onboarding references
- Issue reference: [GH #34] Docs: Add frontend architecture guide and compare target architecture with current repository state

## 2026-03-14 23:24 EET

- Type: Refactor
- Title: Add coding standards guide for frontend implementation conventions
- Summary: Added `docs/CODING_STANDARDS.md` as a dedicated coding-conventions document, kept architecture concerns in the existing architecture docs, and updated the repository doc map so daily coding rules are easy to find without duplicating the workflow or architecture contracts.
- Affected module/route/tool: Coding standards documentation, repository doc map, contributor guidance
- Issue reference: [GH #35] Docs: Add coding standards guide and align code-level conventions with repository docs

## 2026-03-14 23:33 EET

- Type: Refactor
- Title: Normalize all repository docs to one shared format
- Summary: Standardized the documentation files in `docs/` to use a consistent top-level structure with a single title, shared metadata lines, and aligned heading hierarchy, so the documentation set reads as one system instead of a collection of mixed formats.
- Affected module/route/tool: Repository documentation formatting, docs consistency, contributor reading flow
- Issue reference: [GH #36] Docs: Normalize all docs files to one shared format

## 2026-03-14 23:19 EET

- Type: Improvement
- Title: Rebuild announcement bar as a compact promo strip
- Summary: Reworked the homepage announcement section into a classic compact ecommerce promo strip with a single short message, restrained CTA, and a slimmer inline countdown so the bar supports the hero instead of competing with it.
- Affected module/route/tool: Announcement bar layout, localized promo copy, countdown presentation
- Issue reference: [GH #37] UI: Rebuild announcement bar as a compact promo strip

## 2026-03-14 23:26 EET

- Type: Improvement
- Title: Redesign the site header into an editorial storefront layout
- Summary: Removed the old topbar-driven header, rebuilt the main shell into a calmer editorial commerce header with centered branding, visible desktop search, icon-led utility actions, and a cleaner secondary navigation line while keeping the thin announcement strip above it.
- Affected module/route/tool: Site header layout, localized header content, desktop and mobile navigation presentation
- Issue reference: [GH #38] Layout: Redesign editorial storefront header with icon-driven utilities

## 2026-03-14 23:29 EET

- Type: Fix
- Title: Restore the default layout after header refactor regression
- Summary: Fixed the shared layout runtime failure by restoring the missing announcement component import and i18n composable bindings required to build the fallback content inside `default.vue`.
- Affected module/route/tool: Default layout, shared announcement rendering, layout fallback content wiring
- Issue reference: [GH #39] Layout: Fix default layout regression after header refactor

## 2026-03-14 23:31 EET

- Type: Fix
- Title: Restore Nuxt Icon rendering for the storefront UI
- Summary: Fixed the missing icon regression by installing the Phosphor icon collection used by the UI and explicitly bundling the `ph` collection in Nuxt Icon so header and announcement icons resolve in local and production builds.
- Affected module/route/tool: Nuxt Icon configuration, storefront icon rendering, header and announcement UI
- Issue reference: [GH #40] UI: Restore Nuxt Icon rendering across storefront components

## 2026-03-14 23:34 EET

- Type: Fix
- Title: Align storefront icon usage with the Nuxt Icon component API
- Summary: Fixed the remaining icon rendering issue by aligning Nuxt Icon configuration with the actual component name used across the UI, so the project now registers `NuxtIcon` instead of the module default `Icon` while keeping the Phosphor collection bundled.
- Affected module/route/tool: Nuxt Icon component registration, storefront header icons, announcement icons
- Issue reference: [GH #42] UI: Fix storefront icon component usage and restore visible icons

## 2026-03-14 23:34 EET

- Type: Refactor
- Title: Normalize the repository to JavaScript-first Nuxt configuration
- Summary: Converted the root Nuxt configuration from `nuxt.config.ts` to `nuxt.config.js` and removed the root `tsconfig.json` so the repository now matches the agreed JavaScript-only project rule.
- Affected module/route/tool: Nuxt root configuration, repository language conventions
- Issue reference: [GH #41] Core: Normalize repository to JavaScript-only configuration

## 2026-03-14 23:37 EET

- Type: Improvement
- Title: Refine the announcement bar into a thinner storefront strip
- Summary: Reduced the announcement bar height by tightening paddings, spacing, badge sizing, CTA sizing, and countdown chips so the strip now reads more like a classic thin ecommerce announcement area.
- Affected module/route/tool: Announcement bar layout, countdown presentation, homepage top strip density
- Issue reference: [GH #43] UI: Refine announcement bar into a thinner storefront strip

## 2026-03-14 23:42 EET

- Type: Improvement
- Title: Rebuild the homepage hero into a full-bleed campaign banner
- Summary: Replaced the previous split-card hero with a stronger full-bleed campaign banner that uses one large visual field, clearer CTA hierarchy, a darker editorial campaign card, and a cleaner lower merchandising strip while preserving the existing locale-driven content contract.
- Affected module/route/tool: Homepage hero banner, homepage conversion entry, desktop and mobile hero layout
- Issue reference: [GH #44] UI: Rebuild homepage hero into a full-bleed campaign banner

## 2026-03-14 23:46 EET

- Type: Fix
- Title: Correct the hero into a true full-screen image-first banner
- Summary: Reworked the homepage hero again to match the selected full-screen campaign direction by using the provided `public/images/hero.webp` asset as the primary visual, expanding the hero height to near full viewport, and moving the messaging into restrained lower overlay panels instead of a multi-card section layout.
- Affected module/route/tool: Homepage hero banner, local hero image usage, full-screen campaign presentation
- Issue reference: [GH #45] UI: Correct hero to a true full-screen banner with local campaign image

## 2026-03-14 23:50 EET

- Type: Fix
- Title: Normalize hero typography to the agreed 14px–48px range
- Summary: Reworked the hero text hierarchy so the banner now follows the agreed typography limits, with a maximum display size of 48px, a minimum of 14px, and a calmer overlay composition that better matches the premium campaign direction.
- Affected module/route/tool: Homepage hero typography, overlay text hierarchy, hero banner visual scale
- Issue reference: [GH #46] UI: Normalize hero banner typography and rebuild oversized text hierarchy

## 2026-03-14 23:52 EET

- Type: Fix
- Title: Rebuild the hero into a true image-first first-screen banner
- Summary: Simplified the hero into a true image-dominant first-screen banner by keeping the photo as the primary surface, reducing the overlay to one main lower content block with supporting stats, and removing the fragmented side-card composition that was fighting the image.
- Affected module/route/tool: Homepage hero structure, first-screen visual hierarchy, overlay composition
- Issue reference: [GH #47] UI: Rebuild hero into a true full-screen image-first first-screen banner

## 2026-03-14 23:56 EET

- Type: Improvement
- Title: Rebuild the hero into a full-screen image banner with a bottom content bar
- Summary: Reworked the first-screen hero again into a clearer bottom-bar pattern where the image remains dominant across the first viewport and all messaging, CTA, and supporting merchandising information are grouped into one wide lower overlay bar.
- Affected module/route/tool: Homepage hero banner, bottom-bar overlay composition, first-screen campaign layout
- Issue reference: [GH #48] UI: Rebuild hero into a full-screen image banner with bottom content bar

## 2026-03-14 23:59 EET

- Type: Fix
- Title: Rebuild the hero into an edge-to-edge full-screen overlay banner
- Summary: Rebuilt the homepage hero from a clean slate into a true edge-to-edge first-screen image banner, removed the boxed/container feel, and placed the content as one restrained bottom-left overlay block directly on top of the full-viewport image.
- Affected module/route/tool: Homepage hero banner, full-screen image presentation, overlay content placement
- Issue reference: [GH #49] UI: Rebuild hero into an edge-to-edge full-screen overlay banner

## 2026-03-15 00:03 EET

- Type: Improvement
- Title: Refactor the hero overlay into a floating caption strip
- Summary: Reworked the hero content into a wider bottom caption strip so the image remains dominant while the messaging, CTA, campaign note, and stats read as one lower overlay band instead of a compact overlay card.
- Affected module/route/tool: Homepage hero overlay layout, bottom caption strip composition, image-first hero content rhythm
- Issue reference: [GH #50] UI: Refactor hero overlay into a floating caption strip

## 2026-03-15 00:10 EET

- Type: Fix
- Title: Simplify the first-screen hero to a single left-side message block
- Summary: Removed the extra first-screen overlay cards, campaign notes, and stats from the homepage hero so the opening view now keeps the image dominant and surfaces only the main left-side message, short description, and CTA actions.
- Affected module/route/tool: Homepage hero banner, first-screen content hierarchy, left-side overlay composition
- Issue reference: [GH #50] UI: Refactor hero overlay into a floating caption strip

## 2026-03-15 00:15 EET

- Type: Improvement
- Title: Raise the hero content block higher in the first-screen composition
- Summary: Adjusted the simplified homepage hero so the main content block now sits higher over the full-screen image, targeting a 10 percent top offset to improve readability and reduce the heavy lower-screen clustering.
- Affected module/route/tool: Homepage hero banner, first-screen content placement, left-side overlay offset
- Issue reference: GitHub issue sync blocked by network restrictions in the current environment

## 2026-03-15 00:24 EET

- Type: Fix
- Title: Stabilize hero image rendering and remove first-screen hydration drift
- Summary: Converted the homepage hero image into a stable full-screen background layer and deferred the live countdown rendering to the client so the home route no longer carries avoidable hydration mismatches during client-side navigation.
- Affected module/route/tool: Homepage hero banner, announcement countdown, first-screen route hydration stability
- Issue reference: GitHub issue sync blocked by network restrictions in the current environment

## 2026-03-15 00:31 EET

- Type: Improvement
- Title: Approve Context7 and Exa as repository research tools
- Summary: Updated the repository architecture and workflow docs so Context7 is now the preferred tool for official documentation lookup and Exa is the approved tool for broader research and code-context discovery, with both tools explicitly treated as developer-assistance only.
- Affected module/route/tool: Repository documentation, AI workflow rules, research tooling policy
- Issue reference: GitHub issue sync blocked by network restrictions in the current environment

## 2026-03-15 00:39 EET

- Type: Improvement
- Title: Widen storefront container utilities from 7xl to 9xl
- Summary: Replaced the shared `max-w-7xl` container utility with `max-w-9xl` across the current storefront sections and layout wrappers so the main content rails, editorial sections, header, announcement bar, and footer can breathe wider on large screens.
- Affected module/route/tool: Homepage sections, shared layout wrappers, storefront container width system
- Issue reference: [GH #53] Layout: Replace max-w-7xl with max-w-9xl across pages and components

## 2026-03-15 00:45 EET

- Type: Improvement
- Title: Rebuild ProductRail into an editorial product section with stronger SEO copy
- Summary: Rebuilt the reusable product rail as a cleaner editorial merchandising block with a larger text intro, icon-based controls, and more natural SEO-oriented copy for the linked collection sections while preserving the reusable slider behavior.
- Affected module/route/tool: Product rail component, featured product section copy, homepage merchandising narrative
- Issue reference: [GH #54] UI: Rebuild ProductRail into an editorial merchandising section with stronger SEO copy

## 2026-03-15 00:50 EET

- Type: Refactor
- Title: Rebuild ProductRail from scratch around a new storefront panel and rail concept
- Summary: Discarded the previous ProductRail concept completely and rebuilt the section from a clean slate using a new two-part storefront layout with a left-side collection panel, compact metadata chips, and a separate wider product rail to the right.
- Affected module/route/tool: Product rail component, homepage collection merchandising structure, featured product localization copy
- Issue reference: [GH #55] UI: Rebuild ProductRail from scratch with a new storefront concept

## 2026-03-15 09:09 EET

- Type: Refactor
- Title: Rebuild ProductRail again with stronger ecommerce cards and a larger Shopify feed
- Summary: Replaced the previous ProductRail concept with a new full-width storefront rail, improved the card treatment to feel more like a premium ecommerce shelf, and raised the Shopify collection fetch limit from 4 to 8 so the homepage can surface more products when the collection has them.
- Affected module/route/tool: Product rail component, homepage Shopify product fetch flow, featured product card design
- Issue reference: [GH #56] UI+API: Rebuild ProductRail again with improved cards and a larger product feed

## 2026-03-15 09:28 EET

- Type: Refactor
- Title: Rebuild ProductRail with product-detail routing, hover image swap, and tighter section spacing
- Summary: Reworked the homepage ProductRail into a lighter storefront section with more compact cards, removed the heavy container treatment and hover lift animation, added support for swapping to a second Shopify image on hover, linked cards to a dedicated product route, and reduced the space between the first screen and the rail.
- Affected module/route/tool: Product rail component, Shopify product query shape, homepage spacing rhythm, product detail routing
- Issue reference: [GH #57] UI+API: Rebuild ProductRail with compact product cards, hover image swap, and product-detail routing

## 2026-03-15 09:40 EET

- Type: Refactor
- Title: Enrich ProductRail with live Shopify options and a stronger merchandising layout
- Summary: Rebuilt the homepage ProductRail again around a wider editorial intro, denser product cards, and live Shopify product options so the section now shows available colors and sizes, keeps the hover behavior limited to an instant swap to the second product image, and routes every action to the product detail page instead of the collection.
- Affected module/route/tool: Product rail component, Shopify collection product normalization, featured product localization copy
- Issue reference: [GH #59] UI+API: Enrich ProductRail with stronger merchandising and Shopify product options

## 2026-03-15 09:55 EET

- Type: Improvement
- Title: Complete repository review and generate the next backlog wave
- Summary: Audited the current storefront foundation across commerce routes, SEO, media strategy, JSON content normalization, runtime typography behavior, and data-flow layering, then created a focused backlog wave for the highest-value fixes and improvements.
- Affected module/route/tool: Repository-wide audit, GitHub backlog planning, commerce and SEO roadmap
- Issue reference: [GH #60], [GH #61], [GH #62], [GH #63], [GH #64], [GH #65], [GH #66]

## 2026-03-15 10:00 EET

- Type: Improvement
- Title: Elevate the homepage featured-products rail to a more premium storefront section
- Summary: Reworked the homepage featured-products section with a stronger editorial head, a dedicated context panel for the section note and controls, denser premium card shells, live color swatches, and a safer second-image hover behavior that no longer blanks products with only one image.
- Affected module/route/tool: Homepage featured-products rail, product-card merchandising treatment, color-option presentation
- Issue reference: [GH #67] UI: Elevate homepage featured products section to a more premium storefront treatment

## 2026-03-15 10:03 EET

- Type: Improvement
- Title: Make homepage product cards more practical and scannable
- Summary: Refined the featured-product cards with compact icon-supported facts, a clearer size block, and more useful at-a-glance shopping information so the cards stay premium while communicating colors, sizes, and availability more practically.
- Affected module/route/tool: Homepage featured-products cards, size presentation, icon-supported product metadata
- Issue reference: [GH #68] UI: Make homepage product cards more practical and informational

## 2026-03-15 10:14 EET

- Type: Improvement
- Title: Rewrite featured-products copy for real store SEO intent and formalize the rule
- Summary: Replaced explanatory placeholder-style text in the homepage featured-products section with topic-specific ecommerce copy focused on bedding and home-textile shopping intent, then documented the rule that new section copy must always be written directly for its real subject and SEO purpose.
- Affected module/route/tool: Featured-products locale copy, repository copywriting rules, homepage section SEO tone
- Issue reference: [GH #69] Content: Rewrite homepage featured-products copy with real store SEO intent

## 2026-03-15 10:17 EET

- Type: Improvement
- Title: Refine featured-product cards and fix the color swatch presentation
- Summary: Reworked the product-card option area so colors are now shown as a primary swatch with a readable label and supporting swatches, then tightened the card body composition so the merchandising information feels more deliberate and presentable without introducing decorative animation.
- Affected module/route/tool: Featured-products card design, color swatch presentation, card merchandising composition
- Issue reference: [GH #70] UI: Refine featured product cards and fix the color swatch presentation

## 2026-03-15 10:20 EET

- Type: Fix
- Title: Simplify featured-product color swatches and correct per-color rendering
- Summary: Reduced the product-card color area to a cleaner primary swatch and label, moved color resolution into a dedicated utility, and fixed swatch rendering so known and unknown color names no longer collapse into the same repeated visual treatment.
- Affected module/route/tool: Featured-products card color display, product option utilities, swatch rendering logic
- Issue reference: [GH #71] UI: Simplify featured product color display and fix incorrect swatch colors

## 2026-03-15 10:27 EET

- Type: Feature
- Title: Rebuild CategoryRail as a reusable homepage collection-entry section
- Summary: Redesigned the homepage CategoryRail into a stronger premium storefront section, converted its content contract into a reusable `categoryRails` array for multiple homepage placements, and aligned each card to support its own collection handle, copy, icon, and call-to-action.
- Affected module/route/tool: Homepage CategoryRail section, homepage JSON content contract, reusable collection-entry rendering
- Issue reference: [GH #72] UI: Rebuild CategoryRail as a reusable homepage collection-entry section

## 2026-03-15 10:33 EET

- Type: Fix
- Title: Resolve the homepage runtime 500 after the CategoryRail reuse refactor
- Summary: Fixed the homepage runtime regression by stopping invalid i18n normalization for technical CategoryRail fields, then hardened icon, tone, and collection-link handling so the reusable section renders safely without server errors.
- Affected module/route/tool: Homepage runtime stability, CategoryRail content normalization, reusable collection-entry section rendering
- Issue reference: [GH #73] Fix: Resolve homepage 500 caused by CategoryRail i18n normalization

## 2026-03-15 10:37 EET

- Type: Fix
- Title: Apply shipped local e-Ukraine font assets across the storefront
- Summary: Aligned the global font-face setup with the actual files now present in `public/fonts`, removed broken references to missing local font files, switched active typography tokens to the shipped `e-Ukraine` family, and updated project docs to match the real runtime font stack.
- Affected module/route/tool: Global typography tokens, local font-face integration, storefront documentation
- Issue reference: [GH #74] UI: Apply local e-Ukraine font assets across the storefront and remove broken font references

## 2026-03-15 10:39 EET

- Type: Improvement
- Title: Restore display typography with the shipped local Kyiv Type asset
- Summary: Added the shipped local Kyiv Type Serif display font, reconnected the global display token to it for heading and editorial typography, kept body copy on e-Ukraine, and updated docs so the repository typography rules now match the exact font files available in `public/fonts`.
- Affected module/route/tool: Global display typography, local font-face setup, typography documentation
- Issue reference: [GH #75] UI: Restore display typography with local Kyiv Type Serif assets

## 2026-03-15 10:50 EET

- Type: Improvement
- Title: Normalize homepage section spacing to one shared rhythm
- Summary: Moved homepage vertical section rhythm to the page-level layout so all homepage sections now use the same spacing baseline as the current hero-to-featured-products gap, while leaving each section’s internal padding and composition intact.
- Affected module/route/tool: Homepage section layout rhythm, homepage wrapper spacing, shared section presentation
- Issue reference: [GH #76] Layout: Normalize homepage section spacing to the hero-to-product baseline

## 2026-03-15 10:58 EET

- Type: Feature
- Title: Render CategoryRail cards with live Shopify collection images
- Summary: Added a dedicated Shopify collection-card data layer for homepage category entries, connected CategoryRail cards to live collection images by `collectionHandle`, replaced raw handle text with human collection titles, and tightened the card typography and radius treatment so the text stack feels more even and deliberate.
- Affected module/route/tool: CategoryRail storefront cards, Shopify collection image integration, homepage collection-entry presentation
- Issue reference: [GH #77] UI+API: Render CategoryRail cards with live Shopify collection images

## 2026-03-16 08:08 EET

- Type: Refactor
- Title: Rebuild the storefront header into modular desktop and mobile states
- Summary: Replaced the monolithic storefront header with a modular header system composed of dedicated desktop navigation, megamenu, expanded search, mobile menu, and mobile search components, then moved the new merchandising structure and search content into locale JSON so the header follows the approved reference flow without hardcoded desktop state blocks.
- Affected module/route/tool: Storefront header layout, desktop megamenu/search states, mobile header navigation flow, locale-driven header content
- Issue reference: [GH #78] Layout: Rebuild storefront header into modular desktop and mobile states

## 2026-03-16 08:18 EET

- Type: Feature
- Title: Implement a modular storefront cart drawer shell from the approved structure
- Summary: Added a global cart drawer with overlay, shipping progress, cart items, upsell, gift wrap, promo code, totals, and checkout/trust footer sections; connected the drawer open action to header cart triggers; and introduced a shared cart-drawer composable plus locale-driven mock content so the new shell is ready for future real cart wiring.
- Affected module/route/tool: Global storefront cart drawer, header cart actions, shared drawer state, locale-driven cart shell content
- Issue reference: [GH #79] UI: Implement modular storefront cart drawer based on approved structure

## 2026-03-16 08:38 EET

- Type: Refactor
- Title: Rebuild homepage around the approved CRO-first storefront structure
- Summary: Reworked the homepage to match the approved CRO-first reference by replacing the previous merchandising flow with a new hero, social proof bar, USP grid, simplified category rail, cleaner featured-products section, gift CTA, brand story, shipping progress, reviews, UGC, newsletter, and trust badges; normalized the homepage JSON contract around the new section set; and fixed the supporting test and i18n parsing edge cases so the updated homepage builds cleanly.
- Affected module/route/tool: Homepage structure, homepage section components, localized homepage content model, fallback content normalization
- Issue reference: [GH #80] UI: Rebuild homepage into the approved CRO-first storefront structure

## 2026-03-16 08:49 EET

- Type: Refactor
- Title: Rebuild ProductRail cards around the approved featured-products pattern
- Summary: Reworked the homepage ProductRail section to follow a cleaner featured-products commerce pattern with a wider section intro, explicit section controls, simplified media-first product cards, compact color and size previews, and a clearer price-plus-product-entry footer while preserving live Shopify product rendering and product detail links.
- Affected module/route/tool: Homepage featured-products section, ProductRail storefront cards, live Shopify product merchandising
- Issue reference: [GH #81] UI: Rebuild ProductRail cards to match approved featured products reference

## 2026-03-16 08:58 EET

- Type: Feature
- Title: Connect ProductRail add-to-cart flow and replace cart drawer mock line items
- Summary: Added compare-at pricing support to homepage product cards, switched the card CTA to a real add-to-cart action, introduced shared cart item state so selected Shopify products are pushed directly into the cart drawer, and rebuilt the drawer around dynamic items, subtotal, shipping progress, and quantity controls instead of static default line items.
- Affected module/route/tool: Homepage ProductRail cards, shared cart drawer state, storefront cart drawer shell, Shopify product normalization
- Issue reference: [GH #82] UI+Core: connect ProductRail add-to-cart flow and replace cart drawer mock defaults

## 2026-03-16 09:08 EET

- Type: Feature
- Title: Implement variant-aware ProductRail cards with badges, swatches, and size selection
- Summary: Upgraded the homepage product cards to render Shopify badge tags with controlled color styles, clickable color swatches, variant-aware size selection, and dynamic variant-driven image and price updates, while keeping add-to-cart synced to the selected product variant and refining the card shape toward a cleaner production storefront look.
- Affected module/route/tool: Homepage ProductRail cards, Shopify product normalization, product variant utilities, localized badge labels
- Issue reference: [GH #83] UI+API: implement variant-aware ProductRail cards with color swatches, size selectors, and badge system

## 2026-03-16 09:12 EET

- Type: Improvement
- Title: Improve ProductRail badge readability and card option layout
- Summary: Added a dedicated blurred backdrop behind product badges to preserve contrast on top of bright product imagery, removed the stock-status badge from the media area to reduce visual conflict, and clarified the options stack so size selection reads more cleanly under the color row while stock state now lives in the footer near pricing.
- Affected module/route/tool: Homepage ProductRail cards, badge readability, product option layout
- Issue reference: [GH #84] UI: improve ProductRail badge readability and card option layout

## 2026-03-16 09:16 EET

- Type: Fix
- Title: Restore ProductRail size rendering from Shopify option data and normalize badge contrast
- Summary: Expanded Shopify option-name matching to support localized size and color labels like `Розмір` and `Колір`, kept the size selector bound to real product option data, and normalized badge chip styles to use more controlled high-contrast surfaces so the label text stays readable regardless of the underlying product image or badge tone.
- Affected module/route/tool: Homepage ProductRail cards, Shopify product normalization, product variant helpers, badge style system
- Issue reference: [GH #85] UI+API: stabilize ProductRail badge contrast and restore size option rendering from Shopify data

## 2026-03-16 09:20 EET

- Type: Improvement
- Title: Remodel ProductRail badge placement for a cleaner storefront card look
- Summary: Moved homepage product badges out of the media overlay and into the card body as a calmer metadata row so labels no longer compete with the product image, while keeping the localized badge system and variant-aware card behavior intact.
- Affected module/route/tool: Homepage ProductRail cards, badge presentation, product card visual hierarchy
- Issue reference: [GH #86] UI: remodel ProductRail badge presentation for a cleaner storefront card aesthetic

## 2026-03-16 09:29 EET

- Type: Improvement
- Title: Align ProductRail stock and badge row and remove redundant kicker text
- Summary: Rebuilt the top metadata row in homepage product cards so stock status now sits on the left while badges align on the right, then removed the repeated section kicker text under the product image to keep the card body cleaner and less repetitive.
- Affected module/route/tool: Homepage ProductRail cards, badge and stock metadata hierarchy, product card copy density
- Issue reference: [GH #87] UI: align ProductRail stock and badge row and remove redundant kicker text

## 2026-03-16 09:36 EET

- Type: Feature
- Title: Rebuild CategoryRail into an asymmetric collection grid with live Shopify metadata
- Summary: Reworked the homepage CategoryRail into a reusable asymmetric five-card grid, extended the Shopify collection layer to pull collection descriptions and product counts by handle, and updated homepage mapping so each collection card now uses live Shopify image, title, short description, and item count instead of flat placeholder metadata.
- Affected module/route/tool: Homepage CategoryRail section, Shopify collection-card data layer, homepage collection mapping, localized category-rail copy
- Issue reference: [GH #88] UI+API: rebuild CategoryRail into an asymmetric collection grid with live Shopify collection metadata

## 2026-03-16 09:39 EET

- Type: Fix
- Title: Tighten CategoryRail card readability and stabilize the five-card grid
- Summary: Improved collection-card copy contrast with a stronger bottom content panel and darker media gradient, removed duplicate product-count presentation by separating the card label from the live Shopify count, and corrected the asymmetric desktop span pattern so five configured collection cards render in one coherent grid without dropping the last item into a broken extra row.
- Affected module/route/tool: Homepage CategoryRail section, collection-card copy hierarchy, asymmetric grid layout stability
- Issue reference: [GH #89] UI: tighten CategoryRail card copy hierarchy and stabilize the five-card asymmetric grid

## 2026-03-16 09:48 EET

- Type: Improvement
- Title: Make CategoryRail counts fully Shopify-driven and reduce image overlay density
- Summary: Removed the remaining dependence on manual count-like card notes in the homepage CategoryRail locale config, kept collection counts fully driven by live Shopify data, normalized the small top pill to the shared collection label, and reduced overlay density plus text size on smaller cards so collection imagery stays more visible while the card copy remains readable.
- Affected module/route/tool: Homepage CategoryRail section, Shopify-driven collection metadata, collection-card media visibility, localized category-rail config
- Issue reference: [GH #90] UI+API: make CategoryRail counts fully Shopify-driven and reduce media overlay density

## 2026-03-16 09:51 EET

- Type: Improvement
- Title: Simplify CategoryRail cards into a cleaner image-first collection layout
- Summary: Removed description copy and the top collection-label badge from homepage CategoryRail cards so the section now gives more space to the collection imagery while keeping the live Shopify product count, collection title, icon-led CTA, and reusable collection-handle-driven structure intact.
- Affected module/route/tool: Homepage CategoryRail section, collection-card visual hierarchy, image-first collection presentation
- Issue reference: [GH #91] UI: simplify CategoryRail cards by removing descriptions and top label badges

## 2026-03-16 10:34 EET

- Type: Improvement
- Title: Improve UspGrid iconography and rewrite benefits copy for storefront SEO
- Summary: Upgraded the homepage UspGrid with a dedicated section description, stronger benefit-focused icon choices, and rewritten ecommerce-ready copy centered on bedding, towels, home textiles, delivery, and gift-ready offers so the section now reads like real store benefit content instead of generic placeholders.
- Affected module/route/tool: Homepage UspGrid section, localized benefit copy, homepage content normalization
- Issue reference: [GH #92] UI+SEO: improve UspGrid iconography and rewrite section copy for store-ready benefits

## 2026-03-16 10:40 EET

- Type: Refactor
- Title: Normalize storefront collection routes to the plural collections path
- Summary: Renamed the Nuxt collection route layer from `collection` to `collections`, updated storefront links, CTA targets, sitemap output, and collection-route documentation to the Shopify-style plural path, and corrected the supporting sitemap test so the storefront now uses one consistent `/collections` route family.
- Affected module/route/tool: Collection routes, storefront navigation links, sitemap route output, routing documentation
- Issue reference: [GH #93] Core+UI: normalize storefront collection routes from /collection to /collections

## 2026-03-16 10:46 EET

- Type: Fix
- Title: Restore homepage Shopify rendering after the recent homepage and route changes
- Summary: Replaced the homepage-only server-branch Shopify fetch flow with `useAsyncData` so ProductRail and CategoryRail data now load consistently on both SSR and client-side navigation, then verified live Shopify responses for the current collection handles to confirm that the regression came from the page data flow rather than missing Shopify data.
- Affected module/route/tool: Homepage ProductRail sections, homepage CategoryRail collection cards, homepage Shopify data loading flow
- Issue reference: [GH #94] Fix: restore Shopify-driven ProductRail and CategoryRail rendering after recent route and homepage changes

## 2026-03-16 10:49 EET

- Type: Fix
- Title: Move homepage Shopify loading behind dedicated local API endpoints
- Summary: Reworked homepage ProductRail and CategoryRail data loading to use local `/api/shopify/*` endpoints instead of page-level imports of server services, which removes the unstable mixed server/client page fetch path and restores Shopify-backed homepage rendering for both SSR and client-side navigation.
- Affected module/route/tool: Homepage Shopify data flow, ProductRail sections, CategoryRail collection cards, local Shopify API layer
- Issue reference: [GH #94] Fix: restore Shopify-driven ProductRail and CategoryRail rendering after recent route and homepage changes

## 2026-03-16 10:53 EET

- Type: Fix
- Title: Restore homepage Shopify sections after locale key drift and extract homepage storefront loading
- Summary: Corrected the broken Ukrainian locale keys that had drifted from `collectionHandle` to `collectionsHandle` and from `emptyNoCollection` to `emptyNocollections`, which was leaving homepage Shopify sections without valid handles and triggering empty-state placeholders, then extracted the homepage Shopify orchestration into a dedicated composable so `index.vue` returns to simple section composition.
- Affected module/route/tool: Homepage ProductRail sections, homepage CategoryRail cards, homepage storefront composable, Ukrainian locale content contract
- Issue reference: [GH #95] Fix: restore homepage Shopify sections and extract storefront loading logic from index.vue

## 2026-03-16 10:57 EET

- Type: Fix
- Title: Resolve the homepage 500 after moving storefront loading into the homepage composable
- Summary: Reworked the new homepage storefront composable away from the fragile async-composable pattern that was triggering a runtime 500, kept the initial homepage Shopify load explicit from the page, and preserved the separation of concerns so `index.vue` stays focused on section composition while ProductRail and CategoryRail continue to receive live Shopify data.
- Affected module/route/tool: Homepage runtime stability, homepage storefront composable, ProductRail and CategoryRail data orchestration
- Issue reference: [GH #96] Fix: resolve homepage 500 after moving storefront loading into useHomePageStorefront

## 2026-03-16 11:19 EET

- Type: Fix
- Title: Restore header promotions navigation and real cart count state
- Summary: Fixed the desktop header so non-panel tabs such as Promotions route directly to their destination instead of behaving like inactive toggles, and replaced the hardcoded cart badge count with shared cart drawer state so the cart starts at zero and updates only when real items are added.
- Affected module/route/tool: Site header desktop navigation, header cart badge state, shared cart drawer count, English storefront header locale
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 11:28 EET

- Type: Refactor
- Title: Recompose the homepage Gift CTA into a calmer premium split layout
- Summary: Rebuilt the Gift CTA section into a cleaner split composition so the left side focuses on the primary message while the right side carries the icon and action area, reducing visual pressure and giving the section a more premium storefront balance.
- Affected module/route/tool: Homepage Gift CTA section
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 11:36 EET

- Type: Refactor
- Title: Rebalance the homepage announcement strip into a calmer premium layout
- Summary: Reworked the AnnouncementBar so the content line, CTA, and countdown sit in a cleaner rhythm with softer surfaces, lighter countdown treatment, and one subtle supporting message instead of a crowded left-side composition.
- Affected module/route/tool: Homepage announcement strip
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 11:52 EET

- Type: Refactor
- Title: Normalize reusable storefront button patterns through a shared UI primitive
- Summary: Added a shared `UiButton` component under the project UI layer and replaced the most repeated storefront CTA patterns across the hero, announcement strip, gift CTA, featured products, newsletter, header search, and cart drawer so button behavior and visual language now come from one reusable primitive instead of duplicated local classes.
- Affected module/route/tool: Shared UI button layer, homepage CTAs, header search actions, cart drawer footer actions
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 12:01 EET

- Type: Fix
- Title: Re-align the ProductRail action row after the shared button migration
- Summary: Tightened the featured-products action area so the section CTA regains the intended pill sizing and the action row wraps more naturally after the move to the shared UI button primitive.
- Affected module/route/tool: Homepage ProductRail section actions
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 12:14 EET

- Type: Refactor
- Title: Rebuild GiftCta into an image-first split banner with configurable media
- Summary: Reworked the Gift CTA section into a cleaner split banner with the message on the left and a dedicated media panel on the right, added configurable `imageSrc` and `imageAlt` fields to the homepage content contract, and kept a graceful visual fallback until the final gift image asset is added.
- Affected module/route/tool: Homepage Gift CTA section, homepage content normalizer, homepage locale content contract
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 12:21 EET

- Type: Refactor
- Title: Rebuild BrandStory into an editorial split section with configurable media
- Summary: Reworked the BrandStory section into a stronger editorial split layout with the main copy on the left and an image-first story panel on the right, and added configurable `imageSrc` and `imageAlt` fields so the section is ready for a final brand image without further code changes.
- Affected module/route/tool: Homepage BrandStory section, homepage content normalizer, homepage locale content contract
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 12:29 EET

- Type: Refactor
- Title: Convert homepage ShippingProgress into a compact floating shipping indicator
- Summary: Reworked the homepage shipping progress block from a full-width content section into a compact floating indicator pinned to the right edge of the viewport so the message stays useful without interrupting the homepage storytelling flow.
- Affected module/route/tool: Homepage ShippingProgress component
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 12:48 EET

- Type: Improvement
- Title: Refine floating ShippingProgress into a vertical edge tab with cleaner popover
- Summary: Reworked the floating shipping indicator into a vertical edge-mounted tab and replaced the previous mini drawer-like panel with a calmer compact popover so the homepage overlay feels more intentional and less intrusive.
- Affected module/route/tool: Homepage ShippingProgress component
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 12:54 EET

- Type: Improvement
- Title: Slim down the shipping edge tab and polish popover icon treatment
- Summary: Narrowed the vertical shipping tab, tightened its typography and spacing, and upgraded the popover header with a cleaner icon block so the interaction reads more premium and less bulky.
- Affected module/route/tool: Homepage ShippingProgress component
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 13:08 EET

- Type: Refactor
- Title: Rebuild ReviewsSection into a more premium editorial storefront block
- Summary: Reworked the homepage reviews section into a stronger premium layout with a richer introduction, SEO-ready supporting copy, a dedicated rating panel, and calmer review cards that feel more aligned with the rest of the storefront.
- Affected module/route/tool: Homepage ReviewsSection, homepage content normalizer, locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 13:18 EET

- Type: Improvement
- Title: Limit homepage reviews to four cards and move overflow into a dedicated modal
- Summary: Kept the homepage reviews grid stable by showing only four review cards on the page, added a modal for the full review list, and replaced hardcoded English helper copy with SEO-ready localized review labels and notes.
- Affected module/route/tool: Homepage ReviewsSection, homepage content normalizer, locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 13:27 EET

- Type: Refactor
- Title: Rebuild UgcGrid into a more premium image-first social proof section
- Summary: Reworked the homepage UGC section into a stronger editorial grid with a richer introduction, SEO-ready supporting copy, configurable CTA and Instagram handle block, and image-ready gallery items so the section can move from placeholder tones to real customer content without another refactor.
- Affected module/route/tool: Homepage UgcGrid, homepage content normalizer, locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 13:34 EET

- Type: Improvement
- Title: Align UgcGrid intro column and refine its SEO copy and CTA treatment
- Summary: Stretched the UGC intro column to match the gallery height, moved the handle, note, and CTA into a cleaner footer card to remove the empty gap under the heading block, and rewrote the UGC copy for a more store-ready SEO tone.
- Affected module/route/tool: Homepage UgcGrid, locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 13:40 EET

- Type: Improvement
- Title: Swap UgcGrid columns so the image gallery leads and the intro panel supports it
- Summary: Reversed the UGC section layout so the customer image grid sits on the left and the supporting Instagram and CTA panel sits on the right, matching the stronger image-first flow used across the homepage.
- Affected module/route/tool: Homepage UgcGrid
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 13:47 EET

- Type: Improvement
- Title: Pre-fill UgcGrid with default local imagery for storefront visibility
- Summary: Added default local image sources and alt text to the UGC gallery items so the section renders as a meaningful visual grid out of the box instead of falling back to placeholder blocks.
- Affected module/route/tool: Homepage UgcGrid, locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 13:53 EET

- Type: Fix
- Title: Remove leftover hardcoded helper labels from UgcGrid image cards
- Summary: Removed the remaining hardcoded helper captions from the UGC card overlay so the section only shows intentional storefront copy from the content config.
- Affected module/route/tool: Homepage UgcGrid
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:02 EET

- Type: Improvement
- Title: Add per-card external post links to the UgcGrid gallery
- Summary: Added support for per-item UGC `href` values so each image card can open its corresponding Instagram post directly while keeping cards without links as static gallery items.
- Affected module/route/tool: Homepage UgcGrid, locale content, homepage content tests
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:12 EET

- Type: Refactor
- Title: Convert UgcGrid into a more compact horizontal social proof rail
- Summary: Rebuilt the UGC section into a shorter horizontal image rail with a compact intro header and a final Instagram CTA card, reducing vertical space while keeping the section image-led and easier to scan.
- Affected module/route/tool: Homepage UgcGrid
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:18 EET

- Type: Improvement
- Title: Add explicit previous and next controls to the UgcGrid slider
- Summary: Added dedicated previous and next arrow buttons to the compact UGC rail so it can be navigated as a clear storefront slider instead of relying only on horizontal scroll gestures.
- Affected module/route/tool: Homepage UgcGrid
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:26 EET

- Type: Improvement
- Title: Remove the redundant UgcGrid CTA button from the section header
- Summary: Removed the extra UGC header CTA button so the section relies on the slider content and final Instagram card for outbound navigation, keeping the header cleaner and less repetitive.
- Affected module/route/tool: Homepage UgcGrid
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:40 EET

- Type: Refactor
- Title: Rebuild NewsletterSection into a calmer premium split subscribe block
- Summary: Reworked the newsletter section into a stronger split layout with richer SEO-ready subscription copy, compact value chips, and a cleaner signup panel so it feels more aligned with the rest of the storefront.
- Affected module/route/tool: Homepage NewsletterSection, homepage content normalizer, locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:52 EET

- Type: Feature
- Title: Implement the first Shopify-backed CRO product detail page shell
- Summary: Added a real product detail route powered by a dedicated Shopify product-by-handle query, a local product API endpoint, and a product page composable, then rebuilt the PDP around a CRO-style gallery, variant selection, shipping progress, add-to-cart flow, accordion details, sticky cart bar, and SEO-ready product meta.
- Affected module/route/tool: Product detail page, Shopify product API/service layer, cart drawer quantity flow, locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 15:00 EET

- Type: Improvement
- Title: Tighten PDP top spacing between the header, breadcrumbs, and gallery
- Summary: Reduced the top padding of the product detail page and the breadcrumb bottom margin so the PDP begins closer to the sticky header and the gallery starts with a more compact CRO rhythm.
- Affected module/route/tool: Product detail page layout
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 15:17 EET

- Type: Refactor
- Title: Compact the PDP first screen and restore full gallery interactions
- Summary: Reduced spacing and title scale across the PDP summary so the first screen sits more compactly, made thumbnails and gallery arrows control the active product image properly, added a zoom overlay, moved the sticky add-to-cart bar to appear only after the gallery thumbnails are passed, and limited long product description text to a three-line expandable treatment.
- Affected module/route/tool: Product detail page gallery, sticky add-to-cart, PDP content density, locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 15:24 EET

- Type: Improvement
- Title: Rebalance the PDP first screen and delay sticky add-to-cart visibility
- Summary: Tightened the main PDP grid again, reduced the product title and spacing density, moved the certification card below the opening layout, and changed the sticky add-to-cart trigger to a real post-thumbnail scroll threshold so it no longer overlays the first screen.
- Affected module/route/tool: Product detail page first-screen layout and sticky add-to-cart behavior
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 15:49 EET

- Type: Fix
- Title: Stabilize PDP reload behavior and remove the duplicated description under price
- Summary: Removed the extra product description block under the price, restored the product vendor to live Shopify data, added a safer post-data sticky visibility refresh so the PDP layout survives reloads better, and tightened the summary actions for cleaner mobile and desktop behavior.
- Affected module/route/tool: Product detail page runtime behavior, PDP summary layout, Shopify product vendor display
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 13:57 EET

- Type: Fix
- Title: Stabilize the PDP browser render and remove the redundant certification block
- Summary: Restarted the stale local dev server to validate the live PDP, removed the unnecessary certification panel from the opening product layout, switched product detail highlights and accordion content to the correct `tm + rt` i18n flow to eliminate runtime warnings and icon errors, and tightened the first-screen spacing and title scale for a calmer product summary.
- Affected module/route/tool: Product detail page runtime rendering, PDP first-screen layout, product detail i18n mapping
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:03 EET

- Type: Improvement
- Title: Rebuild the PDP gallery around vertical desktop thumbnails
- Summary: Reworked the product gallery so desktop now uses a vertical thumbnail rail on the left, freeing more space for the main product image and reducing the empty gallery background area, while mobile keeps a compact bottom thumbnail row.
- Affected module/route/tool: Product detail page gallery layout
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:07 EET

- Type: Fix
- Title: Normalize PDP media badges and refine the gallery media shell
- Summary: Verified the product page in the browser, narrowed the desktop thumbnail rail, reduced visual background noise around the main product image, and replaced the hardcoded PDP sale/bestseller badge logic with the shared badge system so all `badge:*` Shopify tags can render consistently on product media.
- Affected module/route/tool: Product detail page gallery media shell, PDP badge rendering
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 17:09 EET

- Type: Fix
- Title: Narrow the PDP gallery shell to eliminate the empty desktop media gap
- Summary: Reworked the desktop product gallery so the thumbnail rail stays on the left while the main media shell now hugs the portrait image width instead of stretching wider than the photo, which removes the large white dead space on the right side of the gallery. Validated the result in the browser on the live PDP route.
- Affected module/route/tool: Product detail page gallery layout
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 17:18 EET

- Type: Fix
- Title: Tighten the desktop gap between the PDP gallery and summary panel
- Summary: Adjusted the main PDP desktop grid so the gallery uses an auto-width column and the product summary fills the remaining space, which removes the oversized visual gap that appeared between the two blocks on larger screens after narrowing the gallery shell.
- Affected module/route/tool: Product detail page desktop layout
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:10 EET

- Type: Improvement
- Title: Add visual icons to PDP detail section titles
- Summary: Added small contextual icons before the product detail accordion titles for description, materials, delivery, and returns so the lower product information block scans faster without adding visual noise.
- Affected module/route/tool: Product detail page accordion section
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:17 EET

- Type: Feature
- Title: Add CRO review and related product sections to the PDP
- Summary: Reused the existing ReviewsSection and ProductRail components on the product detail page, added locale-driven PDP review copy, and connected related products to the current Shopify collection so each PDP now continues into trust-building feedback and a relevant product continuation rail.
- Affected module/route/tool: Product detail page, Shopify related-product loading, PDP locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:20 EET

- Type: Fix
- Title: Stabilize PDP after adding CRO related-product loading
- Summary: Removed the second `useAsyncData` call from the product detail composable and replaced it with a watched `$fetch` flow for related products, fixing the runtime 500 caused by calling a Nuxt composable outside the active setup context after the initial awaited product fetch.
- Affected module/route/tool: Product detail page composable, PDP related products loading
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:24 EET

- Type: Fix
- Title: Align embedded PDP sections to the main product detail shell width
- Summary: Added an embedded rendering mode to the shared ReviewsSection and ProductRail components so they can be reused on the product detail page without adding a second layer of page padding and max-width constraints, which keeps the lower PDP sections aligned with the main product shell.
- Affected module/route/tool: Product detail page layout, shared reviews section, shared product rail
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:29 EET

- Type: Refactor
- Title: Formalize embedded section width and ASCII handle rules
- Summary: Updated repository rules to prevent double page containers when reusing sections inside nested shells and documented that Shopify product and collection handles must stay ASCII-only so routed URLs do not appear broken because of browser percent-encoding.
- Affected module/route/tool: Documentation, layout reuse rules, Shopify handle conventions
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:33 EET

- Type: Improvement
- Title: Reposition PDP reviews as brand-level social proof
- Summary: Rewrote the product detail review section copy so it clearly presents verified Solmio customer feedback about the brand and product quality in general, instead of implying that the same review set belongs uniquely to each individual product.
- Affected module/route/tool: Product detail page locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:41 EET

- Type: Fix
- Title: Rebuild the PDP sticky add-to-cart bar with clearer spacing
- Summary: Reworked the sticky product bar into a structured media-copy-price-CTA layout, widened the shell, and gave the add-to-cart button a stable minimum width so the sticky action no longer feels cramped or visually collapsed when it appears after scrolling.
- Affected module/route/tool: Product detail page sticky add-to-cart bar
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 14:55 EET

- Type: Feature
- Title: Add a CRO complete-the-set section to the product detail page
- Summary: Reused the shared ProductRail component on the product detail page to introduce a new complete-the-set section that first tries a secondary Shopify collection from the current product and then falls back to mapped complementary home-textile collections, keeping the section relevant without resorting to static mocks.
- Affected module/route/tool: Product detail page CRO flow, related collection fallback logic, localized PDP merchandising copy
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 15:10 EET

- Type: Feature
- Title: Add PDP quick answers and recently viewed sections
- Summary: Introduced a dedicated FAQ and care quick-answers block to the product detail page and added a recently viewed product rail backed by a shared viewed-product state, while also refining the complete-the-set title copy for the Ukrainian locale.
- Affected module/route/tool: Product detail page CRO flow, FAQ section, recently viewed product memory, localized PDP content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 15:23 EET

- Type: Refactor
- Title: Split the PDP page shell and remove the complete-the-set section
- Summary: Reduced the monolithic product detail page by extracting breadcrumbs, the opening overview block, and the sticky add-to-cart bar into dedicated PDP components, while also removing the complete-the-set rail from the product page so the CRO flow stays tighter and easier to maintain.
- Affected module/route/tool: Product detail page architecture, PDP section orchestration, sticky add-to-cart bar
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 15:31 EET

- Type: Fix
- Title: Remove the PDP description fallback and rely on live Shopify product content
- Summary: Reworked the product detail description source so the PDP accordion now renders only the real Shopify product description, with a safe HTML-to-text fallback from the same product payload, instead of silently substituting a localized hardcoded description when the product copy is missing.
- Affected module/route/tool: Product detail page description content, Shopify product detail normalization
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 15:37 EET

- Type: Fix
- Title: Remove localized PDP description defaults entirely
- Summary: Tightened the product detail description flow so the accordion description no longer has any locale-level default text available at all; the section now exists only when Shopify sends a real product description or HTML description for the current product.
- Affected module/route/tool: Product detail page description source of truth, PDP locale content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 15:46 EET

- Type: Improvement
- Title: Add category-aware materials and care fallbacks for the PDP
- Summary: Reworked the PDP materials-and-care fallback layer so it now selects different content for bedding, towels, kitchen textiles, blankets, and a generic default, while also preserving line breaks in the accordion to make the guidance read more like a compact care guide until Shopify metafields are introduced.
- Affected module/route/tool: Product detail page materials and care accordion, localized PDP fallback content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 15:52 EET

- Type: Improvement
- Title: Turn PDP materials and care text into a compact spec table
- Summary: Changed the PDP materials-and-care accordion from plain paragraph text into a small structured spec table so the fallback content reads more cleanly now and can later accept metafield-driven rows without changing the visual layout again.
- Affected module/route/tool: Product detail page materials and care presentation
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 16:12 EET

- Type: Fix
- Title: Persist cart drawer and recently viewed products across reloads
- Summary: Added localStorage-backed persistence and hydration for the shared cart drawer and recently viewed product state so line items, counts, and viewed-product rails now survive a page reload instead of resetting to empty client state.
- Affected module/route/tool: Cart drawer state, recently viewed product memory, PDP merchandising continuity
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 16:18 EET

- Type: Refactor
- Title: Simplify the cart drawer into a calmer checkout-focused layout
- Summary: Removed secondary promotional blocks from the cart drawer, tightened the item presentation, reduced visual noise in the header and shipping area, and kept the drawer focused on line items, shipping progress, order summary, and the two primary actions.
- Affected module/route/tool: Cart drawer layout, cart drawer line item presentation
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 16:23 EET

- Type: Fix
- Title: Polish cart drawer motion and stabilize the shipping summary layout
- Summary: Reworked the cart drawer open and close behavior with dedicated overlay and panel transitions, added scrollbar compensation so the sticky header no longer shifts when the drawer opens, and restructured the shipping summary so long delivery text wraps cleanly instead of collapsing into a cramped row.
- Affected module/route/tool: Cart drawer motion, shipping summary presentation, sticky header stability
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 16:26 EET

- Type: Feature
- Title: Add Shopify-backed promo code handling to the cart drawer
- Summary: Fixed the cramped shipping row inside the compact order summary, reintroduced a minimal promo code block, and connected it to a Shopify discount preview endpoint so the drawer can apply discount codes, show the active code state, and recalculate the cart total without falling back to fake local discounts.
- Affected module/route/tool: Cart drawer summary layout, cart drawer promo code flow, Shopify discount preview API
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 16:29 EET

- Type: Improvement
- Title: Simplify the cart drawer promo code block
- Summary: Reduced the promo code area to a calmer single-field layout with a separate full-width action row so the drawer stays minimal and the apply button no longer collapses or wraps awkwardly in the narrow panel.
- Affected module/route/tool: Cart drawer promo code presentation
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 16:31 EET

- Type: Fix
- Title: Show Shopify promo code validation messages directly in the cart drawer
- Summary: Replaced the generic promo-code failure copy in the cart drawer with the actual Shopify validation message so code-specific rules like minimum purchase thresholds can be shown directly instead of being hidden behind a vague fallback error.
- Affected module/route/tool: Cart drawer promo code validation feedback
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 16:34 EET

- Type: Improvement
- Title: Humanize promo code errors into clear Ukrainian guidance
- Summary: Added a dedicated promo-code message normalizer so raw Shopify validation text is converted into user-friendly Ukrainian feedback, including clearer explanations for unmet minimum purchase amounts and more useful fallback guidance when the platform only returns a generic failure message.
- Affected module/route/tool: Cart drawer promo code UX, promo code validation messaging
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 16:37 EET

- Type: Fix
- Title: Detect stale cart line IDs before promo code validation
- Summary: Added a guard for old cart items that still carry product-level IDs instead of variant-level Shopify merchandise IDs, so the cart drawer now explains that such items need to be re-added before promo codes can be validated instead of falsely implying that the discount code itself is invalid.
- Affected module/route/tool: Cart drawer cart-line validation, promo code applicability checks
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 16:41 EET

- Type: Improvement
- Title: Collapse the cart drawer promo code section by default
- Summary: Turned the promo code block into a compact collapsible row so the cart drawer keeps more vertical space for line items and totals, while still auto-expanding whenever a code is active or validation feedback needs to be shown.
- Affected module/route/tool: Cart drawer promo code layout
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-16 16:45 EET

- Type: Chore
- Title: Harden gitignore for local Sanity runtime artifacts
- Summary: Reviewed the repository ignore rules before push, confirmed that environment files and local AI or agent directories are already ignored, and added the local `.sanity` runtime folder so generated Sanity preview files are not accidentally included in a commit.
- Affected module/route/tool: Repository git ignore rules
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 08:39 EET

- Type: Feature
- Title: Implement the first CRO-driven Shopify collection detail page shell
- Summary: Replaced the collection-page placeholder with a real Shopify-backed collection route that loads collection hero data, renders trust and shipping-progress blocks, adds a CRO-oriented toolbar with filter and sort controls, and shows a live product grid with add-to-cart actions and variant-aware color selection.
- Affected module/route/tool: Collection detail page route, Shopify collection detail API, collection page composable and UI shell
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 09:12 EET

- Type: Improvement
- Title: Simplify the collection detail page by removing non-essential CRO blocks
- Summary: Removed the free-shipping progress and promo-offer sections from the collection detail page so the route stays focused on collection browsing, and cleaned the corresponding composable and page bindings after the sections were dropped.
- Affected module/route/tool: Collection detail page layout, collection detail composable contract
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 09:28 EET

- Type: Refactor
- Title: Normalize collection route markup to the storefront BEM structure
- Summary: Added missing BEM wrappers and element classes to the collection detail component and collection route pages so the collection flow follows the same markup contract as the rest of the storefront instead of mixing anonymous utility-only blocks into page-level structure.
- Affected module/route/tool: Collection detail component markup, collection route page structure
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 09:41 EET

- Type: Refactor
- Title: Reuse the shared storefront product card in collection listings
- Summary: Extracted the existing featured-products card into a dedicated reusable product card component and switched the collection detail grid to the same visual and interaction contract, so product cards no longer diverge between the homepage rails and collection listings.
- Affected module/route/tool: Shared product card component, product rail, collection detail product grid
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 09:49 EET

- Type: Improvement
- Title: Rebalance the collection detail layout toward the product grid
- Summary: Reduced the visual weight of the collection hero and expanded the collection product grid to four cards on wide screens so the collection route behaves more like a product-first catalog page instead of letting the introductory hero dominate the viewport.
- Affected module/route/tool: Collection detail page hero and desktop product grid
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 09:56 EET

- Type: Improvement
- Title: Compress the collection detail hero into a shorter catalog intro strip
- Summary: Reduced the collection hero vertically by tightening copy spacing, clamping the description, shrinking metadata pills, and lowering the mobile media height so the collection route gives more room to the product grid immediately below.
- Affected module/route/tool: Collection detail hero spacing and height
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 09:32 EET

- Type: Feature
- Title: Deploy the Solmio storefront to Cloudflare Workers
- Summary: Added Wrangler-based Cloudflare Workers deployment support for the Nuxt storefront, configured the Cloudflare Nitro preset, moved public runtime variables into Wrangler configuration, migrated the Shopify storefront token into Cloudflare Secrets, and deployed the production worker to `solmio.freelance-mud.workers.dev`.
- Affected module/route/tool: Cloudflare Workers deployment config, runtime environment setup, Wrangler deployment workflow
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 09:48 EET

- Type: Fix
- Title: Restore Shopify data loading on the Cloudflare Workers production runtime
- Summary: Normalized the Shopify runtime variable names to Nuxt-compatible `NUXT_*` keys for the Cloudflare Worker, uploaded the matching `NUXT_SHOPIFY_STOREFRONT_TOKEN` secret, redeployed the storefront, and verified that the production Worker now returns live Shopify products and collection cards again.
- Affected module/route/tool: Cloudflare runtime config, Shopify production data flow, Worker secret mapping
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 10:03 EET

- Type: Feature
- Title: Add GitHub Actions auto-deploy for the Cloudflare Worker
- Summary: Added a production deployment workflow that installs dependencies, runs tests, and deploys the Nuxt Cloudflare Worker on every push to `main`, and documented the required GitHub and Cloudflare secrets needed for the automatic release flow.
- Affected module/route/tool: GitHub Actions CI/CD workflow, deployment documentation, Cloudflare Worker release process
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 09:50 EET

- Type: Improvement
- Title: Turn the collections index into a Shopify-driven catalog with controlled collection handles
- Summary: Replaced the collections index placeholder with a live Shopify catalog page that loads only the explicitly configured collection handles from locale JSON, preserves their order, renders collection cards, and provides proper loading and empty states for the catalog route.
- Affected module/route/tool: Collections index page, collections index composable, locale-driven catalog configuration
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 10:04 EET

- Type: Fix
- Title: Stabilize GitHub Actions auto-deploy for the Cloudflare Worker
- Summary: Investigated the failed `Deploy Worker` GitHub Actions run, identified the missing `CLOUDFLARE_API_TOKEN` repository secret as the root cause, added a workflow preflight step that validates required Cloudflare secrets, saved the missing GitHub secret, and reran the deployment workflow until the Cloudflare deploy step completed successfully.
- Affected module/route/tool: GitHub Actions deployment workflow, GitHub repository secrets, Cloudflare Worker CI/CD
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 10:38 EET

- Type: Improvement
- Title: Expand storefront test coverage for page and persistence composables
- Summary: Added high-value Vitest coverage for the collections index data flow, homepage Shopify storefront orchestration, recently viewed persistence, and collection detail filtering and add-to-cart behavior, so the main storefront composables now have regression protection beyond low-level utils.
- Affected module/route/tool: Storefront composables, collections catalog flow, homepage orchestration, persisted recently viewed state, collection detail filters
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 10:44 EET

- Type: Improvement
- Title: Add a shared storefront skeleton system for loading states
- Summary: Introduced reusable skeleton UI primitives and replaced text-only loading states with visual placeholders across the collections index, collection detail page, PDP opening block, and shared product rails so the storefront keeps its layout and hierarchy while Shopify data is loading.
- Affected module/route/tool: Shared UI primitives, collections index, collection detail page, PDP, product rail loading states
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 10:49 EET

- Type: Improvement
- Title: Add a Solmio vector favicon and wire it into the storefront head
- Summary: Created a new SVG favicon with a warm Solmio mark inspired by light and soft textile flow, added it to the public assets, and connected it in the global Nuxt head while keeping the existing `.ico` file as a browser fallback.
- Affected module/route/tool: Global head metadata, favicon assets, storefront branding
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 10:56 EET

- Type: Fix
- Title: Harden the Worker deploy workflow against expired Cloudflare credentials
- Summary: Investigated the failed Cloudflare Worker deploy run, confirmed that GitHub Actions was using an expired short-lived OAuth token instead of a durable API token, upgraded the GitHub Actions workflow to newer checkout/setup-node actions, enabled Node 24 compatibility mode, and added a preflight guard that fails early when a temporary Cloudflare token is configured as a repository secret.
- Affected module/route/tool: GitHub Actions deployment workflow, Cloudflare authentication guardrails, Worker CI/CD stability
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 11:44 EET

- Type: Feature
- Title: Implement the first CRO checkout shell on top of the live cart state
- Summary: Added a new `/checkout` route with a two-column CRO layout connected to the shared cart state, including checkout header trust signals, progress steps, shipping status, contact and delivery sections, payment method selection, promo code handling, gift wrapping, and an order summary that reflects cart quantities, discounts, and totals while keeping the cart drawer linked into the new flow.
- Affected module/route/tool: Checkout route, checkout composable, checkout UI components, cart drawer footer action, locale-driven checkout content
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 12:24 EET

- Type: Feature
- Title: Connect checkout delivery fields to live Nova Poshta and Ukrposhta lookups
- Summary: Added a dedicated delivery API layer for Nova Poshta and Ukrposhta, introduced live city and branch lookup endpoints with private runtime keys, rewired the checkout delivery tab around dynamic search fields for pickup branches and courier addresses, and added regression tests for the new delivery service normalization and request contracts.
- Affected module/route/tool: Checkout delivery UX, delivery server API routes, Nova Poshta and Ukrposhta service integrations, runtime env configuration, checkout locale copy
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 12:34 EET

- Type: Fix
- Title: Rebalance the checkout delivery tab after the live shipping lookup integration
- Summary: Reviewed the checkout screen in a real browser after wiring Nova Poshta and Ukrposhta lookups, then removed the extra helper clutter under each field, tightened the delivery tab back to a calmer two-column rhythm, and added a hydration-safe loading state so the checkout no longer jumps between empty and filled cart states as aggressively during client hydration.
- Affected module/route/tool: Checkout delivery tab UI, checkout hydration handling, cart hydration state, live lookup field presentation
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 13:28 EET

- Type: Fix
- Title: Stabilize Nova Poshta checkout lookups on the official divisions dictionary feed
- Summary: Removed the checkout dependency on Nova Poshta's legacy v2 JSON API, switched city and branch search to the official divisions dictionary feed, normalized the related server routes so they no longer report the service as unconfigured when a local key is missing, and kept Ukrposhta hidden until a production-ready authenticated office lookup is available.
- Affected module/route/tool: Checkout delivery lookup API, Nova Poshta delivery service layer, checkout shipping reliability
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 13:37 EET

- Type: Improvement
- Title: Persist checkout steps and add guided validation across contact, delivery, and payment
- Summary: Added local checkout state persistence for contact details and delivery choices across page reloads, enabled browser autocomplete hints for customer fields, introduced masked Ukrainian phone and card inputs, and rebuilt the checkout step flow so each tab unlocks only after the required fields are completed while the summary column reflects a short live recap of contact, delivery, and payment selections.
- Affected module/route/tool: Checkout page UX, checkout composable state management, shared input component, localized checkout flow copy
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 13:52 EET

- Type: Feature
- Title: Send confirmed checkout requests to Telegram with a structured store-branded message
- Summary: Added a dedicated checkout submit endpoint that formats a structured Telegram notification with the store source, contact details, delivery data, payment method, cart contents, and order totals, then connected the checkout CTA to that flow with loading, success, and error states while keeping sensitive card details out of the Telegram payload.
- Affected module/route/tool: Checkout confirmation flow, Telegram notification service, runtime environment configuration, checkout CTA feedback
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 14:08 EET

- Type: Fix
- Title: Finalize Telegram checkout secret handling for local and Cloudflare runtime verification
- Summary: Removed Telegram credentials from public worker vars, uploaded both Telegram values as Cloudflare Worker secrets, added a server-side fallback so local `.env` setups that still use `NUXT_PUBLIC_TELEGRAM_*` can submit checkout requests successfully, confirmed the local submit route returns `{\"ok\":true}`, and verified that production still needs a fresh worker deploy because the live worker does not yet include the new `/api/checkout/submit` route.
- Affected module/route/tool: Cloudflare Worker secret configuration, checkout submit endpoint runtime config fallback, Telegram notification verification flow
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 14:12 EET

- Type: Fix
- Title: Finalize the checkout submit success flow and add a dedicated thank-you page
- Summary: Fixed the false error state that appeared after successful Telegram submissions by restoring the missing cart clear action in the checkout composable, then redirected successful orders to a dedicated thank-you route with store-ready messaging and clear next-step actions instead of leaving customers on the checkout screen.
- Affected module/route/tool: Checkout submit flow, checkout success state handling, thank-you page UX, localized checkout completion copy
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 14:54 EET

- Type: Fix
- Title: Add delivery smoke verification and normalize Nova Poshta dictionary parsing for Worker runtime
- Summary: Traced the production-only Nova Poshta checkout failure to runtime differences in how the official divisions dictionary payload is delivered, updated the service layer to parse both gzipped and already-decoded JSON payloads safely, exposed clearer API error messages for diagnosis, and added a reusable smoke-test script plus a post-deploy GitHub Actions check so broken live delivery lookups fail fast after deployment instead of being discovered manually in checkout.
- Affected module/route/tool: Nova Poshta delivery service layer, checkout delivery API diagnostics, post-deploy Cloudflare Worker verification
- Issue reference: GitHub sync blocked in current environment while creating the backlog item

## 2026-03-20 17:00 EET

- Type: Fix
- Title: Stabilize Nova Poshta production city and branch lookup with settlement-aware API flow
- Summary: Investigated repeated deploy failures and found that city lookup via the divisions endpoint depended on branch-name matches and returned empty results for Ukrainian city queries in production smoke checks; switched city search to the dedicated Nova Post settlements endpoint, switched branch search to divisions filtered by settlementIds, preserved dictionary fallback for keyless environments, and kept CI smoke checks active so future regressions are caught at deploy time.
- Affected module/route/tool: Nova Poshta delivery service API strategy, checkout delivery lookup reliability, deployment smoke-test stability
- Issue reference: GitHub sync blocked in current environment while creating the backlog item
