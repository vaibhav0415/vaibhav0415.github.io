# Vaibhav Varshney | Portfolio

[![Test and deploy](https://github.com/vaibhav0415/vaibhav0415.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/vaibhav0415/vaibhav0415.github.io/actions/workflows/deploy.yml)

**Live site: https://vaibhav0415.github.io**

A static, single-page developer portfolio. All content lives in typed data files, so adding a project needs no UI changes.

## Features

- Dark theme by default, with a light theme toggle
- Live previews of deployed projects
- 3D particle globe, card tilt and scroll animations
- Reduced-motion support, keyboard-friendly links and tested colour contrast
- Responsive layout
- Tested and deployed automatically on every push to `main`

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router, static export), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, next-themes |
| Animation | GSAP, Canvas 2D, CSS |
| Testing | Vitest, Testing Library, ESLint |
| Delivery | GitHub Actions, GitHub Pages |

## Getting started

Requires Node.js 24.15 or later.

```bash
git clone https://github.com/vaibhav0415/vaibhav0415.github.io.git
cd vaibhav0415.github.io
npm ci
npm run dev        # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Static site in `out/` |
| `npm run lint` | Lint |
| `npm test` | Unit tests |
| `npm run typecheck` | Type check (run after a build) |

## Project structure

```
src/
  app/          layout, page, global styles, icon
  components/   UI components, one responsibility each
  data/         content and its types
  lib/          framework-free logic (sphere maths)
tests/          unit tests
.github/        CI and deployment workflow
```

## Architecture

```
src/data  ->  components  ->  page.tsx  ->  next build  ->  out/  ->  GitHub Pages
```

- **Content is separate from UI.** Components receive data as props or are mapped from it in `page.tsx`.
- **Server components by default.** `"use client"` is used only where the browser is needed: theme, animation and clipboard.
- **No backend.** The content changes rarely, so a static site is enough.

## Editing content

| What | Where |
|---|---|
| Name, about, links, résumé link | `profile` in `src/data/profile.ts` |
| Skills, experience, certifications | `src/data/profile.ts` |
| Projects | `src/data/projects.ts` |

- **Photo:** follows the GitHub profile picture.
- **Project preview:** a project with `demoUrl` shows the live site. Set `image` (a file in `public/`) to show a screenshot instead.

## Deployment

Pushing to `main` runs lint, tests, build and type check, then publishes `out/`. In the repository, **Settings > Pages > Source** must be **GitHub Actions**.
