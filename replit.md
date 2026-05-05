# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### foe-portal (preview: /)
React + Vite frontend. Main portal at `/`, admin panel at `/admin`.

### api-server (preview: /api)
Express 5 API. All routes under `/api`:
- `GET /api/config` — public site config (plan names, prices, agent number)
- `GET /api/carousel` — public carousel images
- `GET /api/slides` — static slides from JSON
- `POST /api/payments` — submit payment request (saves to DB + sends Telegram alert)
- `POST /api/admin/login` — returns token (= ADMIN_PASSWORD) on success
- `GET/PATCH /api/admin/payments` — list/approve/reject payments (protected)
- `GET/DELETE /api/admin/members` — list/remove members (protected)
- `GET/POST/PATCH/DELETE/PUT /api/admin/carousel` — carousel image management (protected)
- `GET/PUT /api/admin/config` — site config management (protected)

Admin routes protected by `x-admin-token` header matching `ADMIN_PASSWORD` secret.

## Environment Secrets
- `DATABASE_URL` — PostgreSQL connection string (auto-provisioned)
- `ADMIN_PASSWORD` — Admin panel login password
- `TELEGRAM_BOT_TOKEN` — Telegram bot token for payment alerts
- `TELEGRAM_CHAT_ID` — Telegram chat/channel ID for payment alerts

## Database Tables (Drizzle ORM)
- `payment_requests` — VIP payment submissions with status (pending/approved/rejected)
- `members` — approved VIP members
- `carousel_images` — carousel images with ordering
- `site_config` — key/value store for plan names, prices, agent number
