# Agent Documentation

## Project Map

- `frontend/`: Next.js App Router frontend. Entry points are `src/app/layout.tsx` and `src/app/page.tsx`.
- `frontend/src/components/ui/`: shadcn/ui primitives copied as reusable UI foundation.
- `frontend/src/lib/api.ts`: single place for frontend API URL construction.
- `backend/`: Django backend managed by `uv`.
- `backend/config/`: Django settings, URL routing, ASGI/WSGI, and simple CORS middleware.
- `backend/core/`: minimal starter app with `/api/health/`.
- `docker-compose.yml`: local dev stack for frontend, backend, PostgreSQL, and CloudBeaver.
- `docker-compose.prod.yml`: production-like stack for frontend, backend, and PostgreSQL.

## Runtime And Commands

Frontend commands:

```powershell
cd frontend
pnpm install
pnpm dev
pnpm lint
pnpm type-check
pnpm build
```

Backend commands:

```powershell
cd backend
uv sync
uv run python manage.py migrate
uv run python manage.py runserver
uv run python manage.py test
```

Docker commands:

```powershell
Copy-Item .env.example .env
docker compose up --build -d
docker compose logs -f
docker compose down
```

## Architecture Notes

- Frontend reads `NEXT_PUBLIC_API_BASE_URL` and uses `buildApiUrl()` for backend requests.
- Backend reads settings from environment variables and defaults only where safe for local development.
- PostgreSQL is the default database in Docker; Django can still be pointed at another database through `DB_*`.
- CORS is intentionally small and environment-driven through `FRONTEND_ORIGIN`.
- Product code has been removed. Add new domain features under feature-local folders before promoting shared abstractions.

## Conventions

- Keep environment variables documented in `.env.example` when adding configuration.
- Keep frontend API URL construction centralized in `frontend/src/lib/api.ts`.
- Starter UI should not import shadcn components until a real feature needs them.
- Prefer existing shadcn components under `frontend/src/components/ui/` before building custom UI primitives.
- When adding a new shadcn component, run the official CLI from `frontend/`: `pnpm dlx shadcn@latest add <component>`.
- When component usage or composition is unclear, fetch official component docs with `pnpm dlx shadcn@latest docs <component>`.
- Add Django apps explicitly to `INSTALLED_APPS` and route public APIs through `backend/config/urls.py`.
- Use Traditional Chinese for project docs when updating this template for a Chinese-language project.
- Avoid committing generated directories such as `.next/`, `node_modules/`, `.venv/`, `media/`, and database files.

## Invariants And Risks

- Do not commit `.env` or real secrets.
- Change `PROJECT_NAME`, database credentials, and `SECRET_KEY` before reusing this template for a real project.
- `container_name` uses `PROJECT_NAME`; multiple cloned projects with the same value will conflict.
- `docker-compose.prod.yml` is production-like, not a complete hardened deployment plan.
- The template has no authentication, authorization, business model, or CSRF strategy for custom APIs yet.

## Handoff Notes

- Current state is intentionally minimal: health API, frontend shell, Docker wiring, package locks, and documentation.
- Add tests alongside the first real backend app and frontend workflow.
- If new runtime commands are added, update `README.md`, `AGENTS.md`, and related docs in the same change.

## Agent Topic Files

- [docs/agent/project-map.md](docs/agent/project-map.md)
