# Tenheads Sample

API (NestJS) and web app (Next.js) in one repo, set up by Tenheads.

| Part | Folder | Port |
|---|---|---|
| API | `apps/api` | 3001 |
| Web | `apps/web` | 3000 |

## First time only: create the lockfile

```
docker run --rm -v "$PWD":/app -w /app node:24 npm install
git add package-lock.json
```

## Run locally (Docker only)

```
cp .env.example .env
docker compose up --build
```

Web: http://localhost:3000 · API: http://localhost:3001/api/health

## Test, lint, build

```
docker compose run --rm api npm test          # API unit + e2e
docker compose run --rm web npm test          # web unit
docker compose run --rm api npm run lint
```

## Delivery

- `ci.yml` runs lint, tests and build on every push and PR.
- `deploy.yml` builds the images, pushes them to GitHub Container Registry and records a deployment to the chosen environment (`staging` or `production`). Run it from the Actions tab or let Tenheads trigger it. The actual hand-over to a host is one step marked `TODO(deploy-target)`.

## Conventions

See `CLAUDE.md`. Requirements live in the project wiki; every change links to a work item key.
