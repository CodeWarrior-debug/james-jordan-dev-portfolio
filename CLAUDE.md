# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site for James Jordan, built with React (Create React App). Deployed to GitHub Pages at https://codewarrior-debug.github.io/james-jordan-dev-portfolio.

## Commands

- **Dev server:** `npm start` (runs `fetch.js` then `react-scripts start`)
- **Build:** `npm run build`
- **Deploy:** `npm run deploy` (gh-pages)
- **Test:** `npm test` (react-scripts test, watch mode)
- **Format:** `npm run format` (prettier)

**Node version:** react-scripts 3.x fails on newer Node's OpenSSL. Prefix build and deploy with `NODE_OPTIONS=--openssl-legacy-provider`, e.g. `NODE_OPTIONS=--openssl-legacy-provider npm run deploy`.

**Custom domain:** Do not point `homepage` in `package.json` at `www.james-jordan.dev` (or add `public/CNAME`) until GitHub has accepted the domain in the repo's Pages settings. A root-path build served from the project URL renders a blank page.

## Environment Setup

Copy `env.example` to `.env` and set:
- `REACT_APP_GITHUB_TOKEN` — GitHub personal access token (for GraphQL API)
- `GITHUB_USERNAME` — GitHub username to fetch profile/pinned repos
- `USE_GITHUB_DATA` — `"true"` to fetch GitHub data, `"false"` to skip

The `fetch.js` script runs before start/build, fetching GitHub profile data via GraphQL and writing it to `public/profile.json`.

## Architecture

**Data-driven portfolio:** All portfolio content (greeting, skills, education, work experience, projects, contact) is defined as exported objects in `src/portfolio.js`. Components read from these exports — editing portfolio content means editing `portfolio.js`, not individual components.

**Section visibility:** Each section object in `portfolio.js` has a `display: true/false` flag to show/hide it.

**Component structure:**
- `src/components/` — reusable UI pieces (Header, Footer, cards, buttons, social links)
- `src/containers/` — page sections that consume `portfolio.js` data (Greeting, Skills, Education, WorkExperience, StartupProjects, Profile, etc.)
- `src/containers/Main.js` — composes all sections in order; wraps them in `StyleProvider`

**Dark mode:** Currently commented out in `Main.js`. The old class component version and a partial hooks conversion both exist as comments. `StyleContext` is provided but without dark/light toggling active.

**Icons:** Software skill icons use Font Awesome class names (defined in `portfolio.js` `softwareSkills` array).

**Asset images:** Logos and project screenshots/GIFs live in `src/assets/images/`, referenced via `require()` in `portfolio.js`.
