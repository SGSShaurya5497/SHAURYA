FROM node:20-alpine AS base
WORKDIR /app

# ── Install dependencies (only api package) ────────────────────────────────────
FROM base AS deps
COPY apps/api/package.json ./apps/api/package.json
COPY packages/types/package.json ./packages/types/package.json
COPY package.json turbo.json ./
RUN npm install --workspace=@tessella/api --workspace=@tessella/types

# ── Build ─────────────────────────────────────────────────────────────────────
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY apps/api ./apps/api
COPY packages/types ./packages/types
COPY tsconfig.base.json ./
RUN npx turbo run build --filter=@tessella/api

# ── Runtime image ─────────────────────────────────────────────────────────────
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 4000
CMD ["node", "dist/index.js"]
