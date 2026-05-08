# Frontend Interview Preparation Platform

<p align="left">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript Strict" />
  <img src="https://img.shields.io/badge/TailwindCSS-v4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/MDX-Content-1B1F23" alt="MDX Content" />
  <img src="https://img.shields.io/badge/pnpm-9-F69220?logo=pnpm&logoColor=white" alt="pnpm 9" />
  <img src="https://img.shields.io/badge/Zustand-Client%20State-7C5CFC" alt="Zustand Client State" />
  <img src="https://img.shields.io/badge/GitHub%20Pages-Static%20Export-222222?logo=github" alt="GitHub Pages Static Export" />
  <img src="https://img.shields.io/badge/Question%20Bank-65%20MDX%20Entries-0F172A" alt="65 MDX Entries" />
  <img src="https://img.shields.io/badge/Static%20Pages-87%20Generated-1D4ED8" alt="87 Generated Pages" />
  <img src="https://img.shields.io/badge/Search-Client%20Side-0A7F5A" alt="Client Side Search" />
  <img src="https://img.shields.io/badge/UI-Bilingual%20EN%2FRU-2563EB" alt="Bilingual EN/RU UI" />
  <img src="https://img.shields.io/badge/Layout-Mobile%20Responsive-0F766E" alt="Mobile Responsive Layout" />
  <img src="https://img.shields.io/badge/Theme-Dark%20Mode%20First-111827" alt="Dark Mode First" />
</p>

Production-grade interview preparation platform for modern frontend engineers.

The project is built as a static-exportable Next.js application with an MDX-driven interview bank, role-based roadmaps, interview simulation mode, client-side progress tracking, and GitHub Pages deployment support.

## Overview

This is not an online course.

The product is designed as an engineering tool for deliberate interview preparation across the frontend topics that actually matter in modern product companies:

- JavaScript fundamentals
- React internals and rendering model
- TypeScript for large codebases
- Browser APIs and platform behavior
- Frontend performance
- Frontend system design
- Machine coding
- Architecture and production tradeoffs

## Current Scope

- `65` MDX interview entries
- `8` content categories
- `4` role-based roadmaps
- static export with `87` generated pages in the current build

## Product Features

- Roadmaps for `Junior`, `Junior+`, `Middle`, and `Senior`
- Topic library grouped by discipline
- Explicit navigation from topic and roadmap cards into underlying material
- Roadmap stages linked directly to topic categories
- Interview mode with hidden answers, reveal flow, self-rating, and next-question progression
- Full-text client-side search over the static question corpus
- Bilingual interface with `English` / `Русский` switch persisted in `localStorage`
- Responsive mobile layout with compact header, mobile nav, and stacked actions
- Difficulty badges, reading time, breadcrumbs, syntax highlighting, copy-code button, and reading progress
- Dark-mode-first UI with smooth theme transition
- Local progress persistence via `localStorage`
- SEO metadata, `sitemap.xml`, `robots.txt`, Open Graph asset, and semantic HTML

## Stack

- `Next.js 16` App Router
- `React 19`
- `TypeScript` in strict mode
- `Tailwind CSS v4`
- shadcn/ui-style primitives
- `Framer Motion`
- `Zustand`
- `MDX` via `next-mdx-remote`
- `Zod` for content validation
- `pnpm`

## Architecture

The codebase follows a feature-oriented structure with a restrained shared layer.

```text
src/
├── app/                  # App Router pages, metadata routes, global styles
├── entities/             # Domain-facing UI and models
├── features/             # Product features: home, interview, progress, search, content
└── shared/               # UI primitives, content loader, config, i18n, utilities, types
```

High-level responsibilities:

- `src/app`
  route tree, static pages, metadata routes, app shell
- `src/features`
  user-facing behavior and composed feature UIs
- `src/shared/content`
  typed MDX pipeline, content loading, category metadata, roadmaps
- `src/shared/i18n`
  client-side language provider and lightweight localized text helpers
- `content/`
  interview questions and deep-dive notes in MDX

## Content System

All interview material lives in `content/<category>/*.mdx`.

Current categories:

- `javascript`
- `react`
- `typescript`
- `browser-apis`
- `performance`
- `system-design`
- `machine-coding`
- `architecture`

Each entry uses typed frontmatter:

```mdx
---
title: Event Loop
difficulty: middle
tags:
  - javascript
question: How does the JavaScript event loop schedule synchronous code, macrotasks, and microtasks?
answer: JavaScript runs synchronous work first, then flushes the microtask queue before taking the next macrotask.
followUpQuestions:
  - What is the difference between a task and a microtask in browsers?
commonMistakes:
  - Saying timers execute immediately after their delay expires.
relatedTopics:
  - promises
---
```

The MDX body is rendered with:

- syntax highlighting
- copy-code button
- heading links
- reading progress
- reading-time metadata

## Routes

Main product surfaces:

- `/`
- `/roadmaps`
- `/roadmaps/[slug]`
- `/topics`
- `/topics/[category]`
- `/topics/[category]/[slug]`
- `/interview`
- `/search`

Static metadata routes:

- `/sitemap.xml`
- `/robots.txt`
- `/icon.svg`

## Local Development

Install dependencies:

```bash
pnpm install
```

Start the dev server:

```bash
pnpm dev
```

Open `http://localhost:3000`.

## Commands

```bash
pnpm dev
pnpm build
pnpm lint
pnpm typecheck
pnpm check
```

## Static Export

The project is intentionally constrained to static hosting.

Key settings:

- `output: "export"`
- `trailingSlash: true`
- no server runtime dependencies
- dynamic pages generated through `generateStaticParams`
- image optimization disabled for static export compatibility

Build output is emitted to `out/`.

## GitHub Pages Deployment

GitHub Pages deployment is configured in [.github/workflows/deploy.yml](/home/minkin/minkingithub/frontend_pred/.github/workflows/deploy.yml).

The workflow:

1. installs dependencies with `pnpm`
2. derives `NEXT_PUBLIC_BASE_PATH`
3. derives `NEXT_PUBLIC_SITE_URL`
4. runs a static production build
5. uploads `out/`
6. deploys the artifact to Pages

This supports both:

- user pages: `https://<user>.github.io`
- repo pages: `https://<user>.github.io/<repo>`

## Quality Gates

Current verification flow:

- `pnpm lint`
- `pnpm typecheck`
- `pnpm build`
- `pnpm check`

The content pipeline is also validated during build through:

- frontmatter schema parsing with `Zod`
- static route generation
- MDX compilation

## UI Notes

The interface is dark-mode first, bilingual, and tuned toward a professional engineering aesthetic:

- generous spacing
- responsive layout behavior from phone to desktop
- mobile-safe navigation and action groups
- keyboard-friendly navigation
- low-noise motion
- readable typography
- minimal decorative effects

Theme switching uses a smooth transition rather than an abrupt palette swap.
Language switching is client-side and persisted locally.

## Why This Project Exists

Most interview prep products are structured like courses.

This one is structured like a frontend knowledge system:

- quick to scan
- easy to revisit
- grounded in production tradeoffs
- useful for repeated practice instead of one-time consumption

## Next Extensions

Natural next steps for the platform:

- richer search ranking and filters
- behavioral and architecture discussion prompts
- curated question sets by company level
- stronger machine-coding walkthroughs
- content analytics and learning paths

## Project Files

Key entry points:

- [package.json](/home/minkin/minkingithub/frontend_pred/package.json)
- [next.config.mjs](/home/minkin/minkingithub/frontend_pred/next.config.mjs)
- [src/app/page.tsx](/home/minkin/minkingithub/frontend_pred/src/app/page.tsx)
- [src/shared/components/layout/site-header.tsx](/home/minkin/minkingithub/frontend_pred/src/shared/components/layout/site-header.tsx)
- [src/shared/content/loader.ts](/home/minkin/minkingithub/frontend_pred/src/shared/content/loader.ts)
- [src/shared/i18n/language-provider.tsx](/home/minkin/minkingithub/frontend_pred/src/shared/i18n/language-provider.tsx)
- [src/features/interview/components/interview-session.tsx](/home/minkin/minkingithub/frontend_pred/src/features/interview/components/interview-session.tsx)
- [src/features/search/components/search-panel.tsx](/home/minkin/minkingithub/frontend_pred/src/features/search/components/search-panel.tsx)
- [src/features/progress/model/progress-store.ts](/home/minkin/minkingithub/frontend_pred/src/features/progress/model/progress-store.ts)
