# One Dockerfile, three targets: dev (docker-compose.yml), build and prod (D-017).
FROM node:26-bookworm-slim AS base
WORKDIR /app

# Local development: next dev with the code mounted by docker-compose.yml.
FROM base AS dev
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]

# Production build: all dependencies, then next build.
FROM base AS build
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production image: runtime dependencies, the build output, the server code the
# migrations run from, and the migrations. No .env: secrets come from the server.
FROM base AS prod
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY next.config.ts ./
COPY --from=build /app/.next ./.next
COPY src/server ./src/server
COPY drizzle ./drizzle
USER node
EXPOSE 3000
CMD ["node_modules/.bin/next", "start", "--hostname", "0.0.0.0"]
