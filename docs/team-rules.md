# Velmora Team Rules

Status: Active
Scope: Workflow and team agreements

## Delivery Flow

Every task follows:

Backlog -> Issue -> In Progress -> Implementation -> Done -> Dev Log -> Commit

Commits are created manually by the user.

## Working Agreements

- `docs/AI_CONTEXT.md` is the primary architecture and AI-generation source of truth for this repository.
- Keep architecture layered and component-driven.
- Documentation and agreed repository standards are mandatory; if implementation and docs diverge, docs win until they are explicitly updated.
- Keep scope minimal for each task.
- Avoid unrelated refactors during feature work.
- Treat backlog metadata as required before implementation.
- If a GitHub issue is taken into work, it must be closed immediately after the task is completed.
- Keep all local AI, agent, assistant, and personal workflow files out of git via `.gitignore`.
- Use folder-first structure for route domains and domain components.
- Every component must live in its own folder with a single entry file, for example `components/announcement/AnnouncementBar.vue`.
- Use direct component folders at the root of `components/` for storefront sections and modules; do not create artificial page-name buckets such as `components/index/`.
- Keep reusable storefront modules outside route folders in dedicated domains such as `components/product/`, `components/collections/`, or `components/layout/`, also using folder-per-component structure.
- Route pages compose these section components directly; do not flatten multiple section files directly into one domain root and do not add artificial page wrapper folders.
- Do not split a section into child components unless there is clear reuse, complexity, or maintainability value; otherwise keep the implementation in the section component itself.
- Use BEM class naming for all sections and blocks in templates.
- If a new feature, fix, or refactor is testable, automated tests must be added or updated in the same task.
- Keep shared storefront text content in the locale JSON sources unless a new admin layer is explicitly introduced later.
- Any new section copy must be written immediately in the real topic and search intent of that section or page:
  use store-ready, category-relevant SEO copy from the start and avoid placeholder, meta-explanatory, or internal-description text.
- `.env` is local-only, `.env.example` is the repository template, and any new environment variable must be added to `.env.example` in the same task.
- `Context7` and `Exa` are approved repository research tools:
  use `Context7` first for official docs and `Exa` for broader research or code-context lookup.
  They are developer tools only and must not be treated as runtime project dependencies.
- When reusing a section inside another page shell, do not nest a second outer page container inside it.
  Reused sections must support an embedded mode that disables their own page-level `max-width` and horizontal padding so widths stay aligned with the parent shell.
- Shopify product and collection handles must stay ASCII-only and URL-safe:
  use lowercase Latin letters, numbers, and hyphens only.
  Do not use typographic apostrophes, modifier letters, or other non-ASCII symbols in handles because browsers percent-encode them and URLs appear broken even when routing still works.
- Checkout delivery lookups (city/branch/locker) must keep explicit user selection flow:
  typing only filters options, while selection is committed only after a deliberate option pick (click or Enter on an option).
  Do not auto-select city/branch during input updates.
- Any Nova Poshta lookup change must include regression tests for:
  API-to-dictionary city fallback, numeric branch/locker search (for example `45801`), and query fallback behavior when filtered API responses are empty.
- Add new team rules here as they are agreed during the project.

## Documentation Map

- Architecture and AI rules: `docs/AI_CONTEXT.md`
- Frontend layering guide: `docs/FRONTEND_ARCHITECTURE.md`
- Coding conventions: `docs/CODING_STANDARDS.md`
- Styling rules: `docs/styling-standards.md`
- Brand direction: `docs/brand-concept.md`
- Delivery history: `docs/dev-log.md`

## GitHub Issue Format

All new and updated GitHub tasks must follow one unified format.

Title format:
- `ICON [P0|P1|P2] Коротка назва задачі`
- Example: `🚨 [P0] Виправити домен у sitemap`

Priority format:
- Use English priority only inside issue body: `Priority: P0`, `Priority: P1`, `Priority: P2`.
- Do not use `High/Medium/Low` for new tasks.

Issue body format:
- `Priority: P*`
- `Категорія: ...`
- `Проблема:`
- `Чому важливо:`
- `Рішення:`
- `Охоплення:`
- `Критерії приймання:`

Language format:
- Title and body content must be Ukrainian.
- Technical identifiers can stay in English (for example: `canonical`, `hreflang`, `meta robots`, file paths).

Required labels:
- Every issue must include at least one task type label:
  - `seo`
  - `commerce`
  - `core`
  - `performance`
- Keep planning/system labels too when relevant (for example: `bug`, `enhancement`, `ui/ux`).

## Backlog Notes

- GitHub repository: `git@github.com:mudmykola/velmora.git`
- GitHub Issues are now the primary backlog source of truth for Velmora.
- Tasks are taken from GitHub backlog, implemented, and closed after completion.
