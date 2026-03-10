# Velmora

Velmora is a home textiles brand focused on comfort, aesthetics, and quality. The storefront is being built as a Nuxt 4 commerce frontend for collections such as bedding, throws, towels, and decorative pillows, with Shopify Storefront API as the commerce backend.

## Product Direction

Velmora is positioned around:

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
- KyivType Sans for headings and logo
- e-Ukraine for UI and body text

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
- placeholder routes for `collections`, `about`, and `journal`
- Shopify GraphQL server utility boundary
- sitemap source endpoint
- local backlog, dev log, discovery, and team rules docs

## Project Structure

```text
app/
  assets/
    css/
    scss/
  components/
    home/
    layout/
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

## Architecture Rules

- Use component-driven architecture.
- Keep route files thin.
- Use folder-first routing for domains and nested views.
- Move reusable logic into composables and server utilities.
- Keep Shopify access logic inside server-side boundaries.
- Use Tailwind for layout and UI composition.
- Use SCSS for tokens, brand styling, and shared visual primitives.
- Use BEM class naming for all sections and structural blocks.
- Add or update automated tests whenever a change is testable.
- Keep folders layered and predictable for team scaling.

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
- `pages/collection/index.vue`
- `pages/collection/[slug].vue`
- `components/about/AboutTable.vue`
- `components/about/AboutHeroImage.vue`

## Environment Contract

Copy `.env.example` to `.env` and configure:

```bash
NUXT_PUBLIC_SITE_URL=https://velmora.local
NUXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_TOKEN=replace-with-storefront-token
SHOPIFY_API_VERSION=2025-01
```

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

- If a GitHub issue is started, it must be closed when implementation is completed.
- If a new feature, fix, or refactor is testable, automated tests must be included in the same delivery.

Current local workflow source of truth:

- [docs/backlog.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/backlog.md)
- [docs/dev-log.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/dev-log.md)
- [docs/team-rules.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/team-rules.md)
- [docs/project-discovery.md](/Users/kaffein/MY%20PROJECT/Development/Codex/Nuxt/Velmora/docs/project-discovery.md)

Primary backlog:

- GitHub Issues in [mudmykola/velmora](https://github.com/mudmykola/velmora/issues)

## Git Rules

- Local AI, agent, and assistant workflow files must stay out of git.
- `.gitignore` must be updated whenever new local assistant tooling appears.
- The user creates commits manually.

## Important Notes

- `@nuxtjs/sitemap` is currently installed with `fast-xml-parser@5.4.2` pinned because `5.5.0` resolved incorrectly in this environment during setup.
- KyivType Sans and e-Ukraine are the active brand typography direction and should be provided locally through `public/fonts/kyivtype-sans/` and `public/fonts/e-ukraine/`.
- `@nuxt/fonts` remains installed in the stack, but the active project font integration is local `@font-face` based.
- Git repository initialization and remote backlog sync are not configured yet.

## Next Recommended Tasks

1. Connect Shopify Storefront queries for collections and products.
2. Build design tokens and reusable section primitives.
3. Add canonical/meta helpers and localized SEO baseline.
4. Add linting and contributor quality tooling.
