# Velmora Team Rules

## Delivery Flow

Every task follows:

Backlog -> Issue -> In Progress -> Implementation -> Done -> Dev Log -> Commit

Commits are created manually by the user.

## Working Agreements

- Keep architecture layered and component-driven.
- Keep scope minimal for each task.
- Avoid unrelated refactors during feature work.
- Treat backlog metadata as required before implementation.
- If a GitHub issue is taken into work, it must be closed immediately after the task is completed.
- Keep all local AI, agent, assistant, and personal workflow files out of git via `.gitignore`.
- Use folder-first structure for route domains and domain components.
- Use BEM class naming for all sections and blocks in templates.
- If a new feature, fix, or refactor is testable, automated tests must be added or updated in the same task.
- Add new team rules here as they are agreed during the project.

## Current Standards

- Framework: Nuxt 4 with Vue 3 Composition API
- Language: JavaScript (ESNext)
- State: Pinia
- Styling: Tailwind CSS plus SCSS
- Modules: i18n, sitemap, icon, fonts
- Commerce: Shopify Storefront API with GraphQL
- Route pattern example: `pages/about/index.vue`, `pages/collection/index.vue`, `pages/collection/[slug].vue`
- Component pattern example: `components/about/AboutTable.vue`, `components/about/AboutHeroImage.vue`
- BEM example: `.header`, `.header-inner`, `.header-inner__item`
- Styling standard source: `docs/styling-standards.md`
- Test baseline: Vitest with focused unit tests for stable composables, server utilities, and route handlers

## Backlog Notes

- GitHub repository: `git@github.com:mudmykola/velmora.git`
- GitHub Issues are now the primary backlog source of truth for Velmora.
- Local `docs/backlog.md` remains as a planning snapshot, but active task tracking should happen in GitHub Issues.
- Tasks will be taken from GitHub backlog, implemented, and closed after completion.
