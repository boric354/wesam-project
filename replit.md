# TravliaEase / Wesam Design System

A React + Vite frontend paired with a Laravel 11 REST API backend — a freelance-task marketplace connecting students and companies, with multi-language (AR/EN) support.

## Run & Operate

- **Frontend dev server:** `cd wesam && npm run dev` (port 5000)
- **Frontend build:** `cd wesam && npm run build` → `wesam/dist`
- **Backend dev server:** `cd "gemeni instruction/wesam-api" && php artisan serve --port=8000`
- **Backend migrate + seed:** `php artisan migrate:fresh --seed` (creates tables + demo accounts + sample tasks/badges)
- **Env vars (frontend):** `wesam/.env` — `VITE_API_URL=http://localhost:8000/api`
- **Env vars (backend):** `gemeni instruction/wesam-api/.env` — copy from `.env.example`, set `APP_KEY`

## Stack

- **Frontend:** React 18, React Router 7, Vite 6, MUI + Radix UI + shadcn/ui, Tailwind CSS, Bootstrap 5, Axios
- **Backend:** Laravel 11, Laravel Sanctum (token auth), SQLite (default) or MySQL
- **Node.js:** 20 | **PHP:** 8.2

## Where things live

- `wesam/src/app/pages/` — All page components (auth, dashboards, tasks, profile)
- `wesam/src/app/components/` — Shared UI components
- `wesam/src/app/contexts/LanguageContext.tsx` — AR/EN language provider
- `wesam/src/app/data/mockData.ts` — Static mock data for non-API pages
- `gemeni instruction/wesam-api/app/Http/Controllers/Api/` — AuthController, TaskController
- `gemeni instruction/wesam-api/app/Models/` — Student, Company, Task, Badge
- `gemeni instruction/wesam-api/routes/api.php` — All API routes
- `gemeni instruction/wesam-api/database/seeders/` — DemoAccountSeeder, TaskSeeder, BadgeSeeder

## Architecture decisions

- Vite dev server: `host: '0.0.0.0'`, `port: 5000`, `allowedHosts: true` for Replit proxy
- Frontend uses `VITE_API_URL` env var (not hardcoded localhost) for all API calls
- Sanctum token auth: tokens are stored in `localStorage` on the client
- Both Student and Company models implement `HasApiTokens` — Sanctum resolves the tokenable type automatically via morph on `personal_access_tokens`
- Old tokens are revoked on each new login (prevent token accumulation)
- CORS is handled by Laravel's built-in `HandleCors` middleware, configured in `config/cors.php`
- `GET /api/user` returns `{ user, role }` so the frontend knows whether it's a student or company session
- Deployed as a static site (frontend only); backend must be hosted separately

## Product

- Students: register/login, browse tasks, apply, track earnings, earn badges, Skills Passport, SIT Tool
- Companies: register/login, post tasks, review applications, approve/pay, browse Student Directory
- Skills Passport (`/student/passport`): verifiable digital passport with skill levels (Bronze→Platinum), QR code, employment readiness score, job market matching
- SIT Tool (`/sit-tool`): AI-style skill mapper — paste a task description, get standardized job-unit skill codes + job matches
- Student Directory (`/company/students`): filterable talent grid with invite-to-apply modal
- Notifications (`/notifications`): filterable notification center (payments, messages, approvals, revisions)
- Messages (`/messages`): two-pane chat with conversation list, read receipts, send
- Onboarding (`/onboarding`): multi-step wizard for first-time students (3 steps) and companies (2 steps)
- Navbar: bell icon (unread badge), messages icon (unread badge), Passport link, SIT Tool link, Students link
- Multi-screen design system with AR/EN switching throughout

## Demo Accounts (for prototype testing)

| Role    | Email               | Password     |
|---------|---------------------|--------------|
| Student | student@demo.com    | password123  |
| Company | company@demo.com    | password123  |

Run `php artisan migrate:fresh --seed` in the backend directory to create these accounts.

## User preferences

_None recorded yet_

## Gotchas

- `node_modules` live inside `wesam/` — run all npm commands with `cd wesam`
- React/react-dom are in `peerDependencies` but must be installed (they are)
- The `gemeni instruction/` directory name has a space — quote it in shell commands
- Backend `.env` must have `APP_KEY` set (`php artisan key:generate`)
- `TaskSeeder` depends on `DemoAccountSeeder` running first (already ordered in `DatabaseSeeder`)
- CORS is open (`allowed_origins: ['*']`) — tighten before production

## Pointers

- Vite config: `wesam/vite.config.ts`
- API routes: `gemeni instruction/wesam-api/routes/api.php`
- Auth logic: `gemeni instruction/wesam-api/app/Http/Controllers/Api/AuthController.php`
- CORS config: `gemeni instruction/wesam-api/config/cors.php`
