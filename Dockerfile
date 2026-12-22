# Every stage shares this image, so the Node.js version is set in one place.
FROM node:24-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Installs dependencies. Reruns only when one of the copied files changes.
FROM base AS deps
# Corepack takes the pnpm version from "packageManager" in package.json.
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --store-dir /pnpm/store

# Builds the app. It needs no runtime variables: src/lib/env.ts reads them on start.
FROM deps AS build
COPY . .
# The cache keeps Turbopack's work between builds on the same machine.
# The secret is optional. It keeps Server Action IDs stable, so pages opened before
# a deployment can still submit the form. GitHub runners start with an empty cache,
# so without the secret the IDs change in every build there.
RUN --mount=type=cache,id=mro24-coming-soon-next,target=/app/.next/cache \
    --mount=type=secret,id=NEXT_SERVER_ACTIONS_ENCRYPTION_KEY \
    NEXT_SERVER_ACTIONS_ENCRYPTION_KEY="$(cat /run/secrets/NEXT_SERVER_ACTIONS_ENCRYPTION_KEY 2>/dev/null || true)" \
    pnpm build

# Runs the standalone server. This is the only stage that ships.
FROM base AS runner
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000

# The code stays owned by root, so the server process cannot change it.
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
RUN mkdir -p .next/cache && chown node:node .next/cache

USER node
EXPOSE 3000

# Rendering "/" validates every variable. Dokploy sends traffic to a new container
# only after this passes, and rolls back if it never does.
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --start-interval=2s --retries=3 \
    CMD wget -q -O /dev/null "http://127.0.0.1:${PORT}/" || exit 1

# Exec form: Node.js receives SIGTERM itself and finishes open requests.
CMD ["node", "server.js"]
