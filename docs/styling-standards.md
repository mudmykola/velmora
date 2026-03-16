# Velmora Styling Standards

Status: Active
Scope: Styling system, tokens, and UI implementation rules
Updated: 2026-03-10

## Styling Stack

- Tailwind CSS is the first layer for layout, spacing, responsive behavior, and utility composition.
- SCSS is the foundation layer for design tokens, reusable visual primitives, and BEM block styling.
- BEM is required for all sections and structural blocks.

## Source of Truth

- Font-face declarations live in `app/assets/scss/foundation/_fonts.scss`
- Brand tokens live in `app/assets/scss/foundation/_tokens.scss`
- Mixins live in `app/assets/scss/foundation/_mixins.scss`
- Base styles live in `app/assets/scss/foundation/_base.scss`
- Shared utility classes live in `app/assets/scss/foundation/_utilities.scss`
- Tailwind project tokens live in `tailwind.config.js`

## Structure Rules

- Keep page and component block styles scoped to the domain they belong to.
- Use folder-first component organization and pair SCSS blocks with the same domain vocabulary.
- Do not dump global one-off classes into `main.scss`.
- `main.scss` is only an entry file that wires the styling layers together.

## Tailwind Usage Rules

Use Tailwind for:

- layout
- flex and grid composition
- spacing
- responsive behavior
- sizing
- visibility
- quick state utilities when they are simple and readable

Avoid Tailwind for:

- large repeated visual patterns
- long unreadable class chains
- design token definitions
- section/block styling that should be expressed as a named BEM block

## SCSS Usage Rules

Use SCSS for:

- design tokens
- typography primitives
- card/button/shell patterns
- gradients and layered decorative visuals
- BEM block styling
- helper mixins

Avoid SCSS for:

- re-creating utility systems already handled by Tailwind
- page-specific hacks in global layers

## BEM Rules

Format:

- `.block`
- `.block__element`
- `.block--modifier`

Allowed nested block pattern when meaningful:

- `.header`
- `.header-inner`
- `.header-inner__item`

Rules:

- Each section starts from a stable block name.
- Elements belong to the nearest semantic block.
- Modifiers represent state or visual variation, not structure.
- Keep names human-readable and domain-specific.

## Token Rules

- Use CSS variables as the base design token format.
- Tailwind theme extensions must reference the same tokens where possible.
- Add new colors, radius values, shadows, and spacing tokens once at the token layer before using them in templates.
- The active local display typeface is `Kyiv Type Serif`.
- The active local body typeface is `e-Ukraine`.
- Active font assets are served locally from `public/fonts/kyiv-type/` and `public/fonts/e-ukraine/`.
- Required baseline filenames:
  - `KyivTypeSerif-Bold.woff2`
  - `e-Ukraine-Regular.woff2`
  - `e-Ukraine-Bold.woff2`
- Use local font files instead of remote font providers for brand typography.
- If additional Kyiv Type weights are added later, switch only to the exact files that are actually present in the repository.

## Brand Palette

- Sand Linen: `#E7DCCF`
- Terracotta Clay: `#C97A63`
- Olive Moss: `#5F6B57`

These values are the primary design reference for layout base, CTA emphasis, and typography/navigation tone.

## Shared Utility Classes

Available foundation classes:

- `.container-shell`
- `.section-shell`
- `.surface-card`
- `.eyebrow`
- `.headline-serif`
- `.text-muted`
- `.button-primary`
- `.button-secondary`

## Team Workflow

Before adding new styling patterns:

1. Check whether an existing token or utility already solves it.
2. If a pattern repeats, promote it into SCSS foundation or a component block.
3. If it is only structural, prefer Tailwind first.
4. If it is semantic and repeated, prefer BEM plus SCSS.

## Extension Rules

- Every new global style rule must have a clear reuse case.
- Every new token should be brand-level, not page-level.
- Every new helper class should reduce repetition, not hide unclear design decisions.
