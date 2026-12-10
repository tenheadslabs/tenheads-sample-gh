# Tenheads Sample (GitHub-only)

API (NestJS) and web app (Next.js) in one repo, set up by Tenheads. This copy runs on GitHub alone: the wiki is markdown in `docs/` and the tracker is GitHub Issues with a Project board. It is public and holds no secrets.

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
- `deploy.yml` is a no-cost stand-in for a deploy: it checks out the chosen ref and records the exact commit as a deployment to `staging` or `production`. Nothing is built, pushed or shipped. Run it from the Actions tab or let Tenheads trigger it.

## Conventions

See `CLAUDE.md`.

- **Wiki:** `docs/`. Requirements and decisions are written only by Tenheads, through pull requests it merges once they're approved in Tenheads. The folder is locked by `CODEOWNERS` and a ruleset that only the Tenheads app may bypass.
- **Tracker:** GitHub Issues. A story's status is the Project board's Status field.
- **Links:** every change names its issue (`#12`), and a story's PR says `Closes #12`.
