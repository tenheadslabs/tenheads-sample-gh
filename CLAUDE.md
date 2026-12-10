# Notes for coding agents

This repo was set up from the Tenheads **App development** playbook. Follow it.

## Layout
- `apps/api` — NestJS. One folder per feature module (`src/items/`: module, controller, service, repository, `dto/`). Unit tests sit beside the code (`*.spec.ts`); API tests in `apps/api/test/*.e2e-spec.ts` (Jest + Supertest).
- `apps/web` — Next.js (App Router). Pages in `app/`, shared code in `lib/`. Unit tests beside the code (`*.test.ts`, Vitest).

## Rules
- Branches `<type>/<KEY>-<slug>`, commits `<KEY>: <summary>`; never commit to `main`. Here the key is the issue number (`#12`), and a story's PR says `Closes #12`.
- Never change `docs/`: it is the project wiki, written only by Tenheads.
- Validate all input with DTOs (`class-validator`); return errors through Nest's exceptions, never raw throws.
- Config only from environment variables; add new ones to `.env.example` with a comment.
- No secrets, personal data or generated output in commits.
- Keep changes inside the story's scope; note anything else as a follow-up.

## Commands (run inside Docker)
- `docker compose run --rm api npm test` · `npm run test:e2e` · `npm run lint`
- `docker compose run --rm web npm test` · `npm run lint` · `npm run build`
