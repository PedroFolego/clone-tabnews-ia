<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Testes e2e obrigatórios por rota

Toda rota (páginas e `src/app/api/**/route.ts`) precisa de pelo menos um teste e2e em `tests/integration/`, espelhando o caminho da rota (ex.: `GET /api/v1/status` → `tests/integration/api/v1/status/get.test.ts`).

- O teste faz `fetch` no servidor real (`next start`, iniciado em `tests/global-setup.ts`) usando `inject("baseUrl")`.
- Nada de mocks de banco: o servidor fala com o PostgreSQL de verdade, que roda no Docker (`infra/compose.yaml`, credenciais em `.env.development`).
- `npm test` sobe o banco (`services:up`), faz o build e roda o Vitest. Uma rota nova só está pronta quando o teste dela passa em `npm test`.
