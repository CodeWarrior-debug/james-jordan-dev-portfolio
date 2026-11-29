# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site for James Jordan, built with TanStack Start (React 19, TypeScript, Vite) and prerendered to static HTML. Deployed to GitHub Pages at https://codewarrior-debug.github.io/james-jordan-dev-portfolio.

## Commands

Needs Node 22.12 or newer.

- **Dev server:** `npm run dev` (runs `fetch.cjs` then `vite dev`, port 3000)
- **Build:** `npm run build` (prerenders to `dist/client`, then type-checks)
- **Preview:** `npm run preview`
- **Deploy:** `npm run deploy` (builds, then publishes `dist/client` with gh-pages)
- **Test:** `npm test` (Vitest, single run)
- **Type check:** `npm run typecheck`
- **Format:** `npm run format` (prettier)

**Base path:** the path the site is served from is read from `homepage` in `package.json` (see `vite.config.ts`), and the router uses it too. Do not point `homepage` at `www.james-jordan.dev` (or add `public/CNAME`) until GitHub has accepted the domain in the repo's Pages settings. A root-path build served from the project URL renders a blank page.

## Environment Setup

Copy `env.example` to `.env` and set:
- `REACT_APP_GITHUB_TOKEN` — GitHub personal access token (for GraphQL API)
- `GITHUB_USERNAME` — GitHub username to fetch profile/pinned repos
- `USE_GITHUB_DATA` — `"true"` to fetch GitHub data, `"false"` to skip

The `fetch.cjs` script runs before start/build, fetching GitHub profile data via GraphQL and writing it to `public/profile.json`.

## Architecture

**Data-driven portfolio:** All portfolio content (greeting, skills, education, work experience, projects, contact) is defined as exported objects in `src/portfolio.ts`. Components read from these exports, so editing portfolio content means editing `portfolio.ts`, not individual components.

**Section visibility:** Each section object in `portfolio.ts` has a `display: true/false` flag to show/hide it.

**Structure:**
- `src/routes/` — `__root.tsx` holds the HTML shell and `<head>`; `index.tsx` renders `Main`. `src/routeTree.gen.ts` is generated; do not edit it.
- `src/components/` — reusable UI pieces (header, footer, cards, buttons, social links, `Reveal`, `Headroom`)
- `src/containers/` — page sections that consume `portfolio.ts` data
- `src/containers/Main.tsx` — composes all sections in order

**Prerendering:** the page is rendered to HTML at build time, so do not read `window`, `document` or `location` during render. Use an effect.

**Emoji:** import from `src/emoji.ts`, not `react-easy-emoji` directly (the library's default URLs break hydration).

**Dark mode:** not implemented.

**Contact section:** `Profile.tsx` fetches `/profile.json` from the domain root. That 404s on the project Pages URL, so the plain contact section shows there. On a root domain it would show the GitHub profile card instead.

**Icons:** Software skill icons use Font Awesome class names (defined in `portfolio.ts` `softwareSkills` array).

**Asset images:** Logos and project screenshots/GIFs live in `src/assets/images/` and are imported in `portfolio.ts`.
