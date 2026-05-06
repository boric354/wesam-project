# Wesam Design System

A React + Vite frontend app — a design system and website UI built from a Figma export, with multi-language support and routing.

## Run & Operate

- **Dev server:** `cd wesam && npm run dev` (port 5000)
- **Build:** `cd wesam && npm run build` → output in `wesam/dist`
- **Env vars:** `VITE_API_URL` — backend API base URL (default: `http://localhost:8000/api`)

## Stack

- React 18, React Router 7
- Vite 6
- MUI (Material UI) + Radix UI + shadcn/ui components
- Tailwind CSS, Emotion
- Node.js 20

## Where things live

- `wesam/src/app/` — App entry, routes, contexts, pages, components
- `wesam/src/styles/` — Global CSS (index, tailwind, theme, fonts)
- `wesam/src/main.tsx` — React root mount
- `wesam/index.html` — HTML shell
- `wesam/vite.config.ts` — Vite config (host, port, aliases)
- `wesam/package.json` — Dependencies

## Architecture decisions

- App lives in `wesam/` subdirectory (Figma export structure)
- Vite dev server set to `host: '0.0.0.0'`, `port: 5000`, `allowedHosts: true` for Replit proxy compatibility
- `@` alias maps to `wesam/src/`
- Deployed as a static site (build output: `wesam/dist`)

## Product

- Multi-screen design system UI with language switching
- React Router-based navigation between screens/pages
- Rich component library (MUI + Radix + shadcn)

## User preferences

_None recorded yet_

## Gotchas

- `node_modules` live inside `wesam/` — run all npm commands with `cd wesam` or `--prefix wesam`
- React and react-dom are listed as `peerDependencies` in package.json but are installed

## Pointers

- Vite host config: `wesam/vite.config.ts`
- Deployment: static site, build → `wesam/dist`
