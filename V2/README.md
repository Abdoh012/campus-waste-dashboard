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

Edit `backend/.env` and set `DATABASE_URL` to your MySQL connection string (e.g. `mysql://user:pass@127.0.0.1:3306/green_campus`).

```bash
pnpm db:push    # create tables from Prisma schema
pnpm db:seed    # insert demo student (STU1001, 250 pts, 1.5 kg)
```

## Development

```bash
pnpm dev        # starts backend (4000) + frontend (3000) together
```

- Frontend: http://localhost:3000
- API: http://localhost:4000/api/dashboard

## Notes

- The demo student is `DEMO_STUDENT_ID=1` (configurable in `backend/.env`).
- **Timestamps in the activity feed render in UTC** to match the legacy PHP reference (`date('d M Y, h:i A', strtotime(...))` on a UTC connection).
- Theme supports Light / Dark / Auto (follows OS preference). Switcher lives in the sidebar.
- Sidebar is off-canvas on ≤720px; toggle with the ☰ button in the top bar.

## Checks

```bash
pnpm typecheck
pnpm lint
```

## Database utilities

```bash
pnpm db:generate   # regenerate Prisma client after schema changes
pnpm db:studio     # open Prisma Studio
```