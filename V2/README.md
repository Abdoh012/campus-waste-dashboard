# Green Campus Dashboard — V2

Student recycling dashboard. Next.js (App Router) frontend on a Fastify REST API, MySQL via Prisma. The original PHP/MySQL app it replaces is preserved untouched in [`legacy-php/`](legacy-php) and is the source of truth for layout, styling, and data.

## Layout

```
V2/
├─ backend/     Fastify API + Prisma (MySQL), port 4000
├─ frontend/    Next.js App Router app, port 3000
├─ shared/      Zod API contract + shared types
└─ legacy-php/  Original PHP app (reference only)
```

## Requirements

- Node.js 20.9+
- pnpm 11
- MySQL 8 (or MariaDB)

## Setup

```bash
pnpm install

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Fill `backend/.env` with your `DATABASE_URL`, then:

```bash
pnpm db:push
pnpm db:seed
```

## Development

```bash
pnpm dev          # backend + frontend together
```

- Frontend: http://localhost:3000
- API: http://localhost:4000/api/dashboard

## Checks

```bash
pnpm typecheck
pnpm lint
```
