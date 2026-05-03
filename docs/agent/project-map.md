# Agent Project Map

## Frontend

- `frontend/package.json`: pnpm scripts and frontend dependencies.
- `frontend/src/app/layout.tsx`: root metadata and theme provider.
- `frontend/src/app/page.tsx`: minimal starter page.
- `frontend/src/app/_components/health-check.tsx`: client-side backend health check.
- `frontend/src/app/globals.css`: Tailwind CSS and shadcn design tokens.
- `frontend/src/components/ui/`: reusable shadcn/ui primitives.
- `frontend/src/components/common/theme-provider.tsx`: `next-themes` integration.
- `frontend/src/lib/api.ts`: API base URL helper.

## Backend

- `backend/pyproject.toml`: uv project manifest.
- `backend/manage.py`: Django CLI entry point.
- `backend/config/settings.py`: environment-based Django settings.
- `backend/config/urls.py`: admin and API URL routing.
- `backend/config/cors_middleware.py`: small environment-driven CORS middleware.
- `backend/core/views.py`: health endpoint.
- `backend/core/tests.py`: health endpoint test.

## Infrastructure

- `docker-compose.yml`: local dev services and bind mounts.
- `docker-compose.prod.yml`: production-like images and commands.
- `.env.example`: shared environment variable contract for Compose, Django, and Next.js.
- `.gitignore`: excludes secrets, generated frontend/backend outputs, local stores, and OS files.

## Boundaries

- Keep domain code out of `config/`; create dedicated Django apps for real features.
- Keep page-local React code under `src/app` and promote reusable primitives to `src/components` only after reuse.
- The starter app should not import shadcn components directly; keep `src/components/ui/` available for future features.
- Prefer existing shadcn components in `frontend/src/components/ui/` before creating custom UI primitives.
- Add new shadcn components with the official CLI from `frontend/`: `pnpm dlx shadcn@latest add <component>`.
- Use `pnpm dlx shadcn@latest docs <component>` when an agent needs official usage or composition guidance.
- Keep cross-service configuration in `.env.example`, Compose files, and centralized helper modules.
