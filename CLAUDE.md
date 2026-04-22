# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A single-page portfolio website for a QA Engineer. Built with Next.js 14 App Router, TypeScript, and Tailwind CSS. Fully static — no backend, no API calls except the npm downloads API fetched client-side.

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

All portfolio content lives in a single source of truth: [web/src/data/profile.ts](web/src/data/profile.ts). Every component imports from this file. To update any displayed content (skills, projects, experience, certifications, etc.), edit only that file.

### Page Structure

The site is a single scrolling page. [web/src/app/page.tsx](web/src/app/page.tsx) assembles sections in order:

```
Navbar → Hero → About → QAMindset → Skills → Projects → Experience → Education → Certifications → Contact → Footer
```

All sections except `Hero` are wrapped with `<FadeIn>` for scroll-reveal animation. Navigation uses hash anchors (`#about`, `#skills`, `#projects`, etc.) with CSS smooth scroll.

### Client Components (`"use client"`)

These components use browser APIs and must remain client components:

- `Navbar.tsx` — scroll detection, mobile menu state
- `Hero.tsx` — animated stat counters (IntersectionObserver + requestAnimationFrame)
- `FadeIn.tsx` — scroll-reveal wrapper (IntersectionObserver)
- `ScrollProgress.tsx` — scroll progress bar (scroll event listener)
- `Contact.tsx` — copy-to-clipboard (navigator.clipboard)
- `NpmDownloads.tsx` — fetches npm download stats from `api.npmjs.org`
- `Projects.tsx` — uses NpmDownloads (client child)
- `Showcase.tsx` — interactive showcase component
- `Documents.tsx` — interactive documents component

All other components are React Server Components by default.

### Special Components

- **`FadeIn.tsx`** — wraps any section, triggers opacity+translateY animation once on scroll. Accepts `delay` (ms) and `className` props.
- **`ScrollProgress.tsx`** — fixed 2px bar at top of viewport (z-index 60), rendered in `layout.tsx`.
- **`NpmDownloads.tsx`** — fetches total downloads since 2024-01-01 for a given npm `pkg`, renders emerald badge. Used inside `Projects.tsx` for the Chathai card.
- **`CodeWindow.tsx`** — static syntax-highlighted Cypress test snippet (no external parser), renders in the Chathai project card.
- **`icons.tsx`** — custom SVG icons: `GithubIcon`, `LinkedinIcon` (lucide-react does not export Linkedin in the installed version).

### Styling

- **Tailwind** for most layout and spacing
- **Custom CSS** in [web/src/app/globals.css](web/src/app/globals.css) defines: reusable classes (`.section`, `.card`, `.card-hover`, `.chip`), keyframe animations (`fadeIn`, `fadeUp`, `slideIn`, `float`), the `glow-text` hero effect, and the `grid-bg` background pattern
- **Theme:** Dark-only. Background `#0b1220`, card `#111a2c`, accent cyan `#22d3ee` (mapped to `--accent` CSS variable)
- **Fonts:** Inter (body) and JetBrains Mono (technical text) loaded via `next/font` in `layout.tsx`

### Path Alias

`@/*` resolves to `web/src/*` (configured in `tsconfig.json`).

### Static Assets

- `/public/profile.png` — graduation portrait photo used in the About section
- `/public/docs/portfolio-package.pdf` — resume/portfolio PDF (linked from Hero + Contact)
- `/public/docs/istqb-certificate.pdf` — ISTQB certificate PDF (linked from Certifications)
