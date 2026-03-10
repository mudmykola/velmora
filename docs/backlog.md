# Velmora Backlog

Date initialized: 2026-03-10
Repository: git@github.com:mudmykola/velmora.git
Workflow: backlog items are selected, implemented, moved to done, and closed after delivery

## Core

### [Internal] Core: Initialize Nuxt 4 storefront foundation

- Description: Create the base Nuxt 4 application, register core modules, define folder structure, and set the first-pass app shell.
- Priority: High
- Labels: core, Feature
- Status: Done
- Assignee: Codex

### [Internal] Core: Add Shopify Storefront GraphQL client boundary

- Description: Implement server-safe GraphQL client setup, runtime config contract, and initial query organization for products and collections.
- Priority: High
- Labels: core, api, Feature
- Status: Backlog

### [Internal] Core: Define runtime environment contract

- Description: Add environment variable contract, examples, and runtime validation for Shopify and SEO configuration.
- Priority: High
- Labels: core, Deployment, Improvement
- Status: Backlog

## Frontend

### [Internal] Frontend: Normalize folder-first page routing structure

- Description: Rebuild route files into domain folders and align collection pages with the agreed project page convention.
- Priority: High
- Labels: frontend, Refactor, Improvement
- Status: Done
- Assignee: Codex

### [Internal] Frontend: Build global app shell and navigation

- Description: Add default layout, header, footer, and homepage structure aligned with Velmora brand positioning.
- Priority: High
- Labels: frontend, UI, Feature
- Status: Backlog

### [Internal] Frontend: Create shared content and commerce sections

- Description: Build reusable section blocks for hero, collections, featured products, USP strips, and editorial storytelling.
- Priority: Medium
- Labels: frontend, ui/ux, Feature
- Status: Backlog

## UI/UX

### [Internal] UI/UX: Adopt Buduj Sans as brand typeface

- Description: Standardize Buduj Sans as the project typeface and document the font asset integration pattern for local project usage.
- Priority: High
- Labels: ui/ux, Improvement, UI
- Status: Done
- Assignee: Codex

### [Internal] UI/UX: Define design tokens and typography system

- Description: Establish brand palette, spacing, typography, and utility conventions across Tailwind and SCSS tokens.
- Priority: High
- Labels: ui/ux, Improvement, UI
- Status: Done
- Assignee: Codex

### [Internal] UI/UX: Add responsive interaction baseline

- Description: Standardize mobile navigation, focus states, and motion patterns for key storefront interactions.
- Priority: Medium
- Labels: ui/ux, Mobile, Improvement
- Status: Backlog

## SEO

### [Internal] SEO: Configure metadata and canonical baseline

- Description: Add site-level SEO defaults, locale-aware metadata helpers, and canonical URL rules.
- Priority: High
- Labels: seo, Feature
- Status: Backlog

### [Internal] SEO: Generate dynamic sitemap sources

- Description: Prepare sitemap integration to consume collections, product handles, and localized routes.
- Priority: High
- Labels: seo, Improvement
- Status: Backlog

## Performance

### [Internal] Performance: Optimize asset and font loading strategy

- Description: Configure font loading, image strategy, and route-level component splitting for storefront performance.
- Priority: Medium
- Labels: core, performance, Improvement
- Status: Backlog

## DX / Refactor

### [Internal] DX: Add project quality tooling

- Description: Configure linting, formatting conventions, and repository scripts for team-safe delivery.
- Priority: Medium
- Labels: core, Refactor, Improvement
- Status: Backlog

### [Internal] DX: Document contributor workflow and release notes

- Description: Keep local standards, delivery flow, and dev log process explicit for the team.
- Priority: Medium
- Labels: core, Content, Improvement
- Status: Backlog
