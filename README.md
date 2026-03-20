# Solmio

Solmio is a home textiles brand focused on calm comfort, natural fabrics, and modern everyday warmth. The storefront is being built as a Nuxt 4 commerce frontend for collections such as bedding, throws, towels, and decorative pillows, with Shopify Storefront API as the commerce backend.

## Product Direction

Solmio is positioned around:

- soft natural materials
- calm contemporary interiors
- coordinated textile collections
- practical comfort for everyday living

The frontend should feel warm, tactile, minimal, and editorial rather than generic marketplace UI.

## Tech Stack

### Core

- Nuxt 4
- Vue 3 Composition API
- JavaScript (ESNext)
- Shopify Storefront API
- GraphQL

### State

- Pinia

### Styling

- Tailwind CSS
- SCSS
- Local Kyiv Type Serif for display typography
- Local e-Ukraine for UI and body text

### Modules

- `@pinia/nuxt`
- `@nuxtjs/tailwindcss`
- `@nuxtjs/i18n`
- `@nuxtjs/sitemap`
- `@nuxt/icon`
- `@nuxt/fonts`

## Current Foundation

The repository already includes:

- Nuxt 4 application scaffold
- localized app shell with `uk` and `en`
- branded homepage foundation
- localized JSON-first storefront copy foundation
- placeholder routes for `collections`, `about`, and `journal`
- Shopify GraphQL server utility boundary
- sitemap source endpoint
- active repository standards and dev log docs

## Project Structure

```text
app/
  assets/
    css/
    scss/
  components/
    announcement/
    hero/
    layout/
    product/
  layouts/
  pages/
composables/
docs/
i18n/
  locales/
server/
  api/
  utils/
stores/
public/
```

## Source Of Truth

- [AI_CONTEXT.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/AI_CONTEXT.md) is the primary architecture and AI generation contract.
- [FRONTEND_ARCHITECTURE.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/FRONTEND_ARCHITECTURE.md) defines the target frontend layering and the current repository alignment snapshot.
- [CODING_STANDARDS.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/CODING_STANDARDS.md) defines day-to-day frontend coding conventions.
- [docs/team-rules.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/team-rules.md) is the source of truth for workflow and team agreements.
- [docs/styling-standards.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/styling-standards.md) is the source of truth for styling rules.
- [docs/dev-log.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/dev-log.md) records completed tasks.

Styling reference:

- [docs/styling-standards.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/styling-standards.md)
- [docs/brand-concept.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/brand-concept.md)

## Naming Conventions

- Components: `PascalCase`
- Composables: `camelCase` with `use` prefix
- Stores: `camelCase`
- Route files: lowercase file-based routes inside folder-first domains
- Internal docs and workflow files: lowercase with hyphen separation where practical
- BEM classes: block, block-element, and nested block forms such as `.header`, `.header-inner`, `.header-inner__item`

Examples:

- `pages/about/index.vue`
- `pages/collections/index.vue`
- `pages/collections/[slug].vue`
- `components/about/AboutTable.vue`
- `components/about/AboutHeroImage.vue`
- `components/hero/HeroBanner.vue`
- `components/product/product-rail/ProductRail.vue`

## Environment Contract

Copy `.env.example` to `.env` and configure:

```bash
NUXT_PUBLIC_SITE_URL=https://solmio.local
NUXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NUXT_SHOPIFY_STOREFRONT_TOKEN=replace-with-storefront-token
NUXT_SHOPIFY_API_VERSION=2025-01
SHOPIFY_STOREFRONT_TOKEN=replace-with-storefront-token
SHOPIFY_API_VERSION=2025-01
```

Environment file rules:

- `.env` is your local machine config and is not committed
- `.env.example` is the shared template committed to the repository
- when a new variable is introduced, update `.env.example` in the same task
- never put personal secrets or machine-specific tokens into `.env.example`

## Cloudflare Deployment

The repository includes GitHub Actions auto-deploy for the Cloudflare Worker on every push to `main`:

- workflow: [deploy-worker.yml](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/.github/workflows/deploy-worker.yml)
- deploy target: `solmio.freelance-mud.workers.dev`

Required GitHub repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Required Cloudflare Worker secret:

- `NUXT_SHOPIFY_STOREFRONT_TOKEN`

The Worker reads its production public runtime variables from [wrangler.toml](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/wrangler.toml).

## Local Development

Install dependencies:

```bash
pnpm install
```

Start development server:

```bash
pnpm dev
```

Create production build:

```bash
pnpm build
```

Run automated tests:

```bash
pnpm test
```

Preview production build:

```bash
pnpm preview
```

## Workflow

This project follows a strict delivery flow:

`Backlog -> Issue -> In Progress -> Implementation -> Done -> Dev Log -> Commit`

Rule:

- Repository documentation and agreed standards are the default source of truth for implementation decisions.
- If a GitHub issue is started, it must be closed when implementation is completed.
- If a new feature, fix, or refactor is testable, automated tests must be included in the same delivery.
- If shared storefront copy changes, update the locale JSON sources in the same delivery instead of leaving temporary inline text.
- Any new section or page copy must be written immediately in the real subject and SEO intent of that section:
  use store-ready topical language, not placeholder text or internal implementation explanations.
- `Context7` and `Exa` are approved research tools for this repository:
  use `Context7` for official documentation lookup and `Exa` for broader research or code-context discovery.
  They are not runtime app dependencies.

Primary backlog:

- GitHub Issues in [mudmykola/velmora](https://github.com/mudmykola/velmora/issues)

## Git Rules

- Local AI, agent, and assistant workflow files must stay out of git.
- `.gitignore` must be updated whenever new local assistant tooling appears.
- The user creates commits manually.

## Important Notes

- `@nuxtjs/sitemap` is currently installed with `fast-xml-parser@5.4.2` pinned because `5.5.0` resolved incorrectly in this environment during setup.
- The active local project fonts are currently `Kyiv Type Serif` for display typography and `e-Ukraine` for body/UI text.
- Current shipped local font files are loaded from `public/fonts/kyiv-type/` and `public/fonts/e-ukraine/`.
- Only the font files that actually exist in the repository should be referenced in `@font-face`.
- `@nuxt/fonts` remains installed in the stack, but the active project font integration is local `@font-face` based.

## Next Recommended Tasks

1. Connect Shopify Storefront queries for collections and products.
2. Build design tokens and reusable section primitives.
3. Add canonical/meta helpers and localized SEO baseline.
4. Add linting and contributor quality tooling.
