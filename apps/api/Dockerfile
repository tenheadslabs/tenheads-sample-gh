# Build context: repo root
FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
RUN npm ci -w apps/api --include-workspace-root || npm install -w apps/api --include-workspace-root

FROM deps AS dev
COPY apps/api apps/api
WORKDIR /app/apps/api
EXPOSE 3001
CMD ["npm", "run", "start:dev"]

FROM deps AS build
COPY apps/api apps/api
WORKDIR /app/apps/api
RUN npm run build

FROM node:24-alpine AS prod
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/apps/api/dist ./dist
COPY apps/api/package.json ./
USER node
EXPOSE 3001
CMD ["node", "dist/main.js"]
