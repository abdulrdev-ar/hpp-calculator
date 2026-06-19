# ──────────────────────────────────────────────────────────────────────────────
# Stage 1: Builder
# ──────────────────────────────────────────────────────────────────────────────
FROM node:22-alpine AS builder

WORKDIR /app

# Enable pnpm via corepack (Node.js official package manager runtime)
RUN corepack enable && corepack prepare pnpm@10.26.2 --activate

# Copy dependency manifests FIRST (maximize Docker layer caching)
COPY package.json pnpm-lock.yaml ./

# Install dependencies (deterministic, equivalent to npm ci)
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build Vite app
RUN pnpm run build

# ──────────────────────────────────────────────────────────────────────────────
# Stage 2: Runner (Standalone)
# ──────────────────────────────────────────────────────────────────────────────
FROM node:22-alpine

WORKDIR /app

# Zero-config static server (handles SPA routing & gzip automatically)
RUN npm install -g serve

# Copy only the built assets from builder stage
COPY --from=builder /app/dist/ ./dist/

EXPOSE 8080

# -s : SPA fallback (crucial for Vite/React client-side routing)
# -l : Listen on port 8080
# -S : Enable gzip compression
CMD ["serve", "-s", "-l", "8080", "./dist/"]