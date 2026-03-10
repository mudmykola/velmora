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
- Keep all local AI, agent, assistant, and personal workflow files out of git via `.gitignore`.
- Use folder-first structure for route domains and domain components.
- Use BEM class naming for all sections and blocks in templates.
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

## Backlog Notes

- GitHub repository: `git@github.com:mudmykola/velmora.git`
- Until GitHub Issues or Linear is actively populated, the local files in `docs/` are the temporary source of truth for planning and status.
- Tasks will be taken from backlog, implemented, moved to done, and then closed after completion.
