FROM node:24-alpine AS build

# pnpm in the version of `packageManager` in package.json
RUN corepack enable

WORKDIR /app

# Dependencies first, so they are only reinstalled when the lockfile changes. Scripts run once the sources are
# copied, as the postinstall script (`nuxt prepare`) needs them.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --ignore-scripts

# Only the sources of the build, so local files (node_modules, .nuxt, .output, .env) never reach the image
COPY nuxt.config.ts tsconfig.json ./
COPY app ./app
COPY i18n ./i18n
COPY public ./public
COPY server ./server
COPY shared ./shared

RUN pnpm rebuild
# Changes on every CI run, so the build (which may fetch content) is never taken from the cache
ARG CACHE_BUST
# Using the argument in the command invalidates the cached layer on every run
RUN echo "Build ${CACHE_BUST}" && pnpm run build
# The originals in public/ipx are only needed to prerender the image variants
RUN rm -rf .output/public/ipx

FROM node:24-alpine AS prod

WORKDIR /app
ENV TZ=Europe/Berlin
COPY --from=build /app/.output/ /app/

# The website only reads its files, it needs no root rights
USER node

EXPOSE 3000
HEALTHCHECK --interval=60s --start-period=10s --start-interval=1s --timeout=3s --retries=2 CMD wget --spider --tries=1 --no-verbose http://0.0.0.0:3000

CMD ["node", "/app/server/index.mjs"]
