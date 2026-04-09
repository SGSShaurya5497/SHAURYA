# Tessella 2.0

Monorepo for Tessella:
- API server (Express + Prisma + PostgreSQL)
- Dashboard frontend (Next.js, runs on port 3001)
- Marketing web app (Next.js, optional local run)
- Embeddable widget bundle

## Monorepo Layout

- `apps/api`: backend API, auth, billing, AI visualize endpoint
- `apps/dashboard`: main frontend (landing page + auth + dashboard)
- `apps/web`: standalone marketing app (optional)
- `apps/widget`: embeddable widget build
- `packages/*`: shared UI/types/config
- `infra/scripts`: helper scripts (for example DB seed)

## Prerequisites

1. Node.js 18+ (Node 20 recommended)
2. npm 10+
3. PostgreSQL database (local or hosted)
4. Optional third-party services for full feature set:
   - Cloudinary (image uploads)
   - Replicate (AI generation)
   - Stripe (billing)

## 1) Clone And Install

```bash
git clone <your-repo-url>
cd TESSELLA2.0
npm install
```

## 2) Environment Files (Important)

This repo uses multiple env files.

### Required files

1. Root env (general shared values)
   - Create: `.env`
   - Source template: `.env.example`

2. API env (backend runtime)
   - Create: `apps/api/.env`
   - Source template: `apps/api/.env.example`

3. Dashboard env (frontend runtime)
   - Create: `apps/dashboard/.env.local`
   - No template in repo; create manually from section below

4. Optional marketing web env
   - Create: `apps/web/.env.local`
   - Only needed if you run `apps/web`

### Quick copy commands (PowerShell)

```powershell
Copy-Item .env.example .env
Copy-Item apps/api/.env.example apps/api/.env
```

## 3) Exact Env Values And How To Get Them

Use this section to fill each key in detail.

### A. Database

- `DATABASE_URL` (required)
  - Used by Prisma in `apps/api`.
  - Format:
    - `postgresql://USER:PASSWORD@HOST:5432/DB_NAME?sslmode=require`
  - How to get:
    1. Create a PostgreSQL database (Neon/Supabase/Railway/local Postgres)
    2. Copy the provider connection string
    3. Put it in both `.env` and `apps/api/.env`

### B. Auth / Security

- `JWT_SECRET` (required)
  - Used to sign login tokens.
  - Generate a strong value:
    - `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- `JWT_EXPIRES_IN` (optional, default `7d`)
  - Token lifetime (for example: `7d`, `12h`, `30m`).

### C. API Server

- `PORT` (optional, default `4000`)
- `ALLOWED_ORIGINS` (required for browser CORS)
  - Local value:
    - `http://localhost:3000,http://localhost:3001`

### D. Dashboard/Web Frontend

- `NEXT_PUBLIC_API_URL` (required for dashboard)
  - Value for local dev:
    - `http://localhost:4000`
- `NEXT_PUBLIC_DASHBOARD_URL` (only for `apps/web`)
  - Local value:
    - `http://localhost:3001`
- `NEXT_PUBLIC_APP_URL` (optional)
  - If using web app links, set accordingly.

### E. Cloudinary (required for slab image upload)

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

How to get Cloudinary keys:
1. Create account at Cloudinary
2. Open Dashboard
3. Copy Cloud Name, API Key, API Secret
4. Add to `.env` and `apps/api/.env`

### F. Replicate (required for AI visualize endpoint)

- `REPLICATE_API_TOKEN`

How to get:
1. Create account at Replicate
2. Go to Account API Tokens
3. Create token
4. Add token to `.env` and `apps/api/.env`

### G. Stripe (required for billing flows)

- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_STARTER_PRICE_ID`
- `STRIPE_GROWTH_PRICE_ID`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (if frontend Stripe features are added/used)
- `DASHBOARD_URL` (usually `http://localhost:3001`)

How to get:
1. Create Stripe account
2. Developers -> API keys: copy Secret key (`sk_test_...`)
3. Products -> create Starter and Growth products with recurring prices
4. Copy each Price ID (`price_...`) into corresponding env keys
5. For webhooks:
   - Install Stripe CLI and run:
     - `stripe listen --forward-to localhost:4000/api/webhooks/stripe`
   - Copy returned webhook secret (`whsec_...`) into `STRIPE_WEBHOOK_SECRET`

## 4) Recommended Local Env Contents

### `apps/api/.env`

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DB_NAME?sslmode=require

REPLICATE_API_TOKEN=your_replicate_token

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_STARTER_PRICE_ID=price_xxx
STRIPE_GROWTH_PRICE_ID=price_xxx
DASHBOARD_URL=http://localhost:3001

JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d

PORT=4000
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

### `apps/dashboard/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### `apps/web/.env.local` (optional)

```env
NEXT_PUBLIC_DASHBOARD_URL=http://localhost:3001
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 5) Database Setup

Run in repo root:

```bash
npm --workspace apps/api run prisma:generate
npm --workspace apps/api run prisma:migrate
```

If migration succeeds, API tables are created.

## 6) Run The Project

### Default dev mode (recommended)

This starts:
- API on `http://localhost:4000`
- Dashboard on `http://localhost:3001`

```bash
npm run dev
```

### Run all apps (including web)

```bash
npm run dev:all
```

## 7) First-Time Verification Checklist

1. API health:
   - Open `http://localhost:4000/health`
   - Expect JSON with `{ "status": "ok" }`
2. Dashboard landing page:
   - Open `http://localhost:3001/`
3. Signup flow:
   - Open `http://localhost:3001/signup`
   - Create test account
4. Login flow:
   - Open `http://localhost:3001/login`

## 8) Common Issues

### Styling missing on dashboard landing page

If the landing page appears unstyled:

1. Stop all dev servers
2. Delete caches:
   - `apps/dashboard/.next`
   - `.turbo`
3. Restart:
   - `npm run dev`
4. Hard refresh browser (Ctrl+Shift+R)

### CORS errors

- Ensure `ALLOWED_ORIGINS` includes your frontend URL(s).

### Prisma connection errors

- Verify `DATABASE_URL`
- Confirm database is reachable from your network

### Stripe webhook signature errors

- Ensure `STRIPE_WEBHOOK_SECRET` matches the current `stripe listen` session

## 9) Production Notes

- Never commit real `.env` or `.env.local` files
- Use secret manager / deployment env vars in production
- Rotate tokens regularly (JWT secret, Stripe keys, API tokens)

## 10) Useful Commands

```bash
npm run dev
npm run dev:all
npm run build
npm run lint
npm --workspace apps/api run prisma:generate
npm --workspace apps/api run prisma:migrate
```
