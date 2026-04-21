# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A single-page portfolio website for a QA Engineer. Built with Next.js 14 App Router, TypeScript, and Tailwind CSS. Fully static — no backend, no API calls, no database.

## Commands

All commands run from the `web/` subdirectory:

```bash
cd web
npm run dev      # Development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint validation
```

No test framework is configured.

## Architecture

### Data Flow

All portfolio content lives in a single source of truth: [web/src/data/profile.ts](web/src/data/profile.ts). Every component imports from this file. To update any displayed content (skills, projects, experience, etc.), edit only that file.

### Page Structure

The site is a single scrolling page. [web/src/app/page.tsx](web/src/app/page.tsx) assembles 11 section components in order. Navigation uses hash anchors (`#about`, `#skills`, `#projects`, etc.) with CSS smooth scroll.

### Component Model

- Components in [web/src/components/](web/src/components/) are almost entirely presentational — they receive no props, reading directly from `profile.ts`
- Only `Navbar.tsx` and `Hero.tsx` are client components (`"use client"`) due to scroll detection and mobile menu state
- All other components are React Server Components by default

### Styling

- **Tailwind** for most layout and spacing
- **Custom CSS** in [web/src/app/globals.css](web/src/app/globals.css) defines: reusable classes (`.section`, `.card`, `.card-hover`, `.chip`), keyframe animations (`fadeIn`, `fadeUp`, `slideIn`, `float`), the `glow-text` hero effect, and the `grid-bg` background pattern
- **Theme:** Dark-only. Background `#0b1220`, card `#111a2c`, accent cyan `#22d3ee` (mapped to `--accent` CSS variable)
- **Fonts:** Inter (body) and JetBrains Mono (technical text) loaded via `next/font` in `layout.tsx`

### Path Alias

`@/*` resolves to `web/src/*` (configured in `tsconfig.json`).
