# E2E Testing Guide

Playwright specs live in `e2e/` and are isolated from Bun unit tests (`bunfig.toml` scopes `bun test` to `src/`).

## Structure

- `e2e/public/*.spec.ts` — unauthenticated visitor journeys (`public-desktop`, `public-mobile`).
- `e2e/admin/*.spec.ts` — operator journeys (`admin-desktop`, `admin-mobile`), authenticated via `e2e/auth.setup.ts` (`storageState` in `e2e/.auth/admin.json`).
- `e2e/seed-admin.ts` — idempotently creates the local E2E admin account and promotes `profiles.role` to `'admin'`.

## Conventions

- Split specs by **user journey** (e.g. `catalog`, `umkm-detail`, `dashboard`, `crud`, `import`), not 1:1 per component.
- Keep pure logic edge cases in `src/**/*.test.ts` (millisecond unit tests); reserve `e2e/` for routing, hydration, drawers, file uploads, RLS, and responsive viewports.
- Prefer accessible locators (`getByRole`, `getByLabel`, `getByText`) over CSS selectors so specs stay resilient to markup refactors.
- Gate write tests that require real Supabase Auth + RLS with `test.skip(!hasRealAuth, ...)` so `bun run test:e2e` still passes in read-only demo mode.
- Always clean up records created during a test (or reset with `supabase db reset`).

## Running locally

Read-only smoke suite (no Docker required):

```bash
bun run test:e2e
```

Full stack with local Supabase (tests real Auth, RLS, and writes):

```bash
supabase start -x studio,mailpit,imgproxy,edge-runtime,logflare,vector,supavisor
eval "$(supabase status -o env)"
NEXT_PUBLIC_SUPABASE_URL="$API_URL" \
NEXT_PUBLIC_SUPABASE_ANON_KEY="$ANON_KEY" \
SUPABASE_SERVICE_ROLE_KEY="$SERVICE_ROLE_KEY" \
E2E_ADMIN_EMAIL="admin@e2e.local" \
E2E_ADMIN_PASSWORD="e2e-admin-password" \
bun run test:e2e:seed && \
NEXT_PUBLIC_SUPABASE_URL="$API_URL" \
NEXT_PUBLIC_SUPABASE_ANON_KEY="$ANON_KEY" \
E2E_ADMIN_EMAIL="admin@e2e.local" \
E2E_ADMIN_PASSWORD="e2e-admin-password" \
bun run test:e2e
```
