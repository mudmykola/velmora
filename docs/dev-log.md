# Velmora Dev Log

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
