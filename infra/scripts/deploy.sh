#!/usr/bin/env bash
set -euo pipefail

echo "🚀 Deploying Tessella..."

# ── Build all apps ────────────────────────────────────────────────────────────
echo "Building monorepo..."
npx turbo run build

# ── Deploy API Docker image ───────────────────────────────────────────────────
echo "Building API Docker image..."
docker build \
  -f infra/docker/api.Dockerfile \
  -t tessella-api:latest \
  .

# Replace with your registry push command, e.g.:
# docker tag tessella-api:latest registry.example.com/tessella-api:latest
# docker push registry.example.com/tessella-api:latest

# ── Deploy widget to CDN ──────────────────────────────────────────────────────
echo "Deploying widget..."
# e.g. rclone copy apps/widget/dist/widget.js r2:tessella-cdn/
# or: aws s3 cp apps/widget/dist/widget.js s3://tessella-cdn/widget.js --acl public-read

echo "✅ Deploy complete!"
