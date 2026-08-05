# syntax=docker/dockerfile:1.7

FROM node:22.22.3-bookworm-slim AS development

WORKDIR /workspace

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/web/package.json apps/web/package.json

RUN corepack pnpm install --frozen-lockfile --filter @repoiq/web...

COPY apps/web apps/web

WORKDIR /workspace/apps/web

EXPOSE 5173

CMD ["corepack", "pnpm", "dev", "--host", "0.0.0.0", "--port", "5173", "--strictPort"]
