# ---- Dependencies ----
FROM oven/bun:1-slim AS deps
WORKDIR /app

COPY package.json bun.lock ./
COPY apps/api/package.json ./apps/api/
COPY packages/db/package.json ./packages/db/
COPY packages/shared/package.json ./packages/shared/

RUN bun install --frozen-lockfile --production

# ---- Builder ----
FROM oven/bun:1-slim AS builder
WORKDIR /app

COPY package.json bun.lock ./
COPY apps/api/package.json ./apps/api/
COPY packages/db/package.json ./packages/db/
COPY packages/shared/package.json ./packages/shared/

RUN bun install --frozen-lockfile

COPY tsconfig.base.json ./
COPY apps/api/ ./apps/api/
COPY packages/db/ ./packages/db/
COPY packages/shared/ ./packages/shared/

RUN cd apps/api && bun build src/index.ts --outdir dist --target bun

# ---- Release ----
FROM oven/bun:1-slim AS release
WORKDIR /app

RUN addgroup --system --gid 1001 app && \
    adduser --system --uid 1001 app

COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/packages/db ./packages/db
COPY --from=builder /app/packages/shared ./packages/shared

USER app

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD ["bun", "--eval", "fetch('http://localhost:3000/api/health').then(r => r.ok ? process.exit(0) : process.exit(1))"]

CMD ["bun", "run", "dist/index.js"]
