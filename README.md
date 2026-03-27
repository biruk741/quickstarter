# Quickstarter

A hackathon-ready monorepo starter template. Full-stack TypeScript with authentication, theming, and database out of the box.

## Quick Start

```bash
bun install
bun run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:3000
- Health check: http://localhost:3000/api/health

## Tech Stack

| Layer | Technology |
|---|---|
| **Runtime** | [Bun](https://bun.sh) |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4 |
| **Backend** | Hono (type-safe RPC) |
| **Auth** | Better Auth (email/password + OAuth) |
| **Database** | Drizzle ORM (SQLite default, Postgres ready) |
| **UI Components** | shadcn/ui (all components pre-installed) |
| **Linting/Formatting** | Biome |
| **Validation** | Zod |

## Project Structure

```
quickstarter/
├── apps/
│   ├── web/          # Vite + React frontend
│   └── api/          # Hono backend
├── packages/
│   ├── ui/           # shadcn/ui components + theming
│   ├── db/           # Drizzle ORM (SQLite + Postgres)
│   └── shared/       # Shared types + Zod validators
└── docker/           # Docker Compose configs
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|---|---|---|
| `DB_TYPE` | `"sqlite"` or `"postgres"` | `sqlite` |
| `DB_FILE_NAME` | SQLite file path | `local.db` |
| `DATABASE_URL` | Postgres connection string | — |
| `BETTER_AUTH_SECRET` | Auth secret key | — |
| `BETTER_AUTH_URL` | Auth base URL | `http://localhost:3000` |
| `GITHUB_CLIENT_ID` | GitHub OAuth (optional) | — |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth (optional) | — |
| `GOOGLE_CLIENT_ID` | Google OAuth (optional) | — |
| `GOOGLE_CLIENT_SECRET` | Google OAuth (optional) | — |
| `PORT` | API server port | `3000` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |

## Database

SQLite is the default — no setup needed. To switch to Postgres:

```bash
# Start Postgres with Docker
bun run docker:dev

# Or set env vars manually
DB_TYPE=postgres
DATABASE_URL=postgres://user:pass@localhost:5432/dbname
```

Push schema changes:

```bash
bun run db:push          # SQLite (default)
bun run db:push:pg       # Postgres
```

## Docker

### Development

```bash
bun run docker:dev
```

Starts Postgres, API, and web frontend with hot reload.

### Production

```bash
bun run docker:prod
```

Requires `POSTGRES_PASSWORD`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `FRONTEND_URL` environment variables.

## Scripts

| Script | Description |
|---|---|
| `bun run dev` | Start all services in dev mode |
| `bun run dev:web` | Start frontend only |
| `bun run dev:api` | Start backend only |
| `bun run build` | Build all packages |
| `bun run lint` | Lint with Biome |
| `bun run lint:fix` | Lint and auto-fix |
| `bun run format` | Format with Biome |
| `bun run db:push` | Push DB schema |
| `bun run db:generate` | Generate migrations |
| `bun run db:migrate` | Run migrations |

## License

MIT
