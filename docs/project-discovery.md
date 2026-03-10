# Velmora Project Discovery

Date: 2026-03-10
Project: Velmora
Status: New repository discovery completed

## Stack Summary

- Nuxt 4
- Vue 3 Composition API
- JavaScript (ESNext)
- Shopify Storefront API via GraphQL
- Pinia for client/state orchestration
- Tailwind CSS + SCSS
- Nuxt i18n
- Nuxt Sitemap
- Nuxt Icon
- Nuxt Fonts

## Repository State

- The repository is currently empty.
- No application scaffold, package manager lockfile, or deployment configuration exists yet.
- No GitHub or Linear backlog metadata is present in the repository.

## Target Architecture

- `app/`: Nuxt app shell, layouts, route pages, app-level assets
- `components/`: component-driven UI split by domain and shared primitives
- `composables/`: reusable business and integration composables
- `stores/`: Pinia stores grouped by bounded context
- `server/`: server routes, API adapters, Shopify GraphQL helpers, SEO helpers
- `utils/`: pure helpers and normalizers
- `types/`: shared contracts if the project later adopts TypeScript for boundaries
- `public/`: static brand assets
- `docs/`: local project operations, backlog, dev log, standards

## Project Coding Standard

- Use `PascalCase` for Vue components.
- Use `camelCase` for composables, utilities, and store identifiers.
- Prefer layered folders over flat dumping of files.
- Prefer folder-first route organization for page domains, even for single-page domains.
- Prefer domain component folders such as `components/about/` or `components/collection/`.
- Keep domain components near shared primitives but separate brand sections from commerce sections.
- Prefer composables for Shopify data access orchestration, and keep direct GraphQL fetch concerns inside server utilities or server routes.
- Use Tailwind for layout, spacing, and rapid UI composition.
- Use SCSS for tokens, mixins, and brand-specific styling where utility classes become noisy.
- Use BEM naming for section and block classes in templates and SCSS.
- Keep BEM blocks stable and readable, for example: `.header`, `.header-inner`, `.header-inner__item`.
- Keep route files thin; move non-trivial logic into composables and server helpers.

## Rendering and Data Flow

- SSR-first storefront with selective client hydration.
- Server-side GraphQL calls for catalog, collection, and SEO payloads.
- Pinia should coordinate client filters, cart state, locale-aware UI state, and cached storefront responses where justified.
- Sitemap and metadata should be generated from canonical storefront data sources.

## Technical Audit

Current risks and gaps identified at project start:

- No scaffold exists, so core DX, linting, and folder standards must be defined up front.
- No commerce integration boundary exists yet for Shopify queries and token handling.
- No shared design token system exists yet for typography, spacing, or color semantics.
- No SEO baseline exists yet for metadata, canonicals, sitemap, and localized route handling.
- No dev log or backlog system existed before this initialization.

## Recommended Initial Priorities

1. Core: initialize Nuxt 4 foundation and module stack
2. Core: establish Shopify GraphQL integration boundary
3. Frontend: build brand design tokens and base layout system
4. SEO: configure canonical metadata and sitemap baseline
5. DX: add linting, environment contract, and contributor workflow
