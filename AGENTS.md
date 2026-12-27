<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Architecture & Design System

- **Design system:** `shadcn` (`ui-sdk-nova` base using `@ui-sdk/react`, `hugeicons` via `@hugeicons/react` + `@hugeicons/core-free-icons`) styled after Cloudflare's dashboard library, Kumo (`@cloudflare/kumo`), with tokens in `src/app/globals.css` (leaf green accent `#008238`, citrus `--glow` for the logo, hero and footer only, neutral grey surfaces, light and dark themes, 12/13/14/16px text). Check how Kumo builds a pattern before inventing one. `GridFrame` and `PageSection` are for the public site only.
- **Admin screens:** Start with `PageHeader` (`parent` makes it a breadcrumb), put filters in the search bar with `SearchInput` + `FilterMenu`, list records in `DataTable` without a card around it, and group form fields in `Card`.
- **Primitives:** Add new shadcn primitives with `bunx shadcn add <name>`. Use primitives from `@/components/ui/*` instead of raw HTML controls (`button`, `input`, `textarea`, `select`, `label`, `table`, `dialog`, `img`, `h1`–`h4`, `p`). Use `<Typography>` from `@/components/ui/typography` for all headings and paragraphs. For async/pending buttons, always pass `loading={pending}` (and optional `icon` / `iconPosition`) to `<Button>` instead of manual `disabled={pending}`, inline spinners, or loading-text swaps.
- **Structure & boundaries:** Enforced by `bunfig.toml`, `@shadcn/lint`, and `./lint/plugin.js` (`inlineConfig = false` — disable comments are ignored):
  - `src/app/**`: Next.js routes only (`page.tsx`, `layout.tsx`, `route.ts`, etc.). Compose features via their `components/` or `queries.ts` (never `lib/`). `app/rpc` serves the RPC router.
  - `src/features/<name>/{procedures,queries,schema,types}.ts`, `components/<kebab>.tsx`, `lib/<kebab>.ts`. Features do not import each other (except `@/features/auth/queries`).
  - `src/rpc/`: oRPC setup. `base.ts` (`adminProcedure`, `publicProcedure`, shared errors), `router.ts`, `client.ts`, `error-message.ts`.
  - `src/components/<kebab>.tsx`: shared UI (no feature imports); `src/components/ui/<kebab>.tsx`: shadcn primitives.
  - Component files in `components/` export a single component matching the PascalCase filename.
  - `queries.ts` imports `"server-only"`.
  - Write mutations as oRPC v2 procedures in `procedures.ts`, never as server actions. Build them from `adminProcedure` (`auth` may use `publicProcedure`), name them `get<Resource>ByID`, `list<Resource>`, `create<Resource>`, `update<Resource>` or `delete<Resource>`, and register them under the same name in `src/rpc/router.ts`. Signing in and out is `createSession` and `deleteSession`. The handler is the service: extract a function only for a second caller or a multi-step workflow. Server components read through `queries.ts`.
  - Declare expected failures with `.errors()`, using a standard code (`NOT_FOUND`, `CONFLICT`) when one fits. Throw anything unexpected as is; `base.ts` logs and masks it. Client copy goes through `getErrorMessage`. After an update or delete, check the returned row: Supabase reports no error when RLS or a missing record matches nothing.
  - Always import local files via `@/` (no relative imports). Database clients only in `queries.ts`, `rpc/base.ts`, `proxy.ts`, and `lib/supabase/`.

## UI Craft & Copy

- **Unslopped copy:** Use sentence case; no eyebrow labels, decorative numbering, subtitle reflex, botsplaining, decorative icons on feature lists, arrows on buttons/links, or em dashes (`—`). Keep section headings and card titles to ≤5 words.
- **Motion & interaction:** Use `--ease-out` / `--ease-in-out` and `--cursor-interactive` from `src/app/globals.css` (never ad-hoc `cursor-pointer`), keep UI transitions `<300ms` (exits faster than enters), animate only `transform` and `opacity` (never `transition-all` or `scale-0`), prefer interruptible CSS transitions (`data-starting-style`/`data-ending-style`) over `@keyframes` on overlays, give buttons tactile `:active` scale (`0.97`), add `pointer-events-none` on closing overlays, and respect `prefers-reduced-motion`.
- **Mobile & layout stability:** Use `h-dvh`/`min-h-dvh`/`min-h-svh` (never `100vh`/`h-screen`), keep mobile inputs `>=16px` with appropriate `type`/`inputMode`/`enterKeyHint`, use `safe-top`/`safe-bottom` on fixed/sticky edge chrome, use `tabular-nums` on dynamic numbers, reserve fixed media dimensions, and guard long user strings with `truncate`/`line-clamp-*`/`break-words`.
- Statically checkable UI craft rules are enforced by `rembang/ui-craft` in `./lint/rules/ui-craft.js`.

## Workflow

Follow these steps in order for every change:

1. **Orient**: Inspect existing patterns in the target feature (`queries.ts`, `procedures.ts`, `components/`, `lib/`) before writing code. Reuse existing primitives and utilities rather than inventing parallel abstractions.
2. **Write maintainable, readable code**:
   - Keep pure logic in `features/<name>/lib/<kebab>.ts` and UI components small, flat, and single-purpose (`<=250` lines, complexity `<=12`, `0%` duplicate clones).
   - Prefer explicit, linear control flow (early returns, small named helpers) over nested ternaries or clever indirection.
   - Avoid DB migrations unless explicitly requested; design against existing tables and RLS policies first.
3. **Protect performance**:
   - Default to Server Components; push `"use client"` to the smallest interactive leaf.
   - Keep public routes lightweight (never pull `QueryProvider` or admin-only modules into public pages).
   - Dynamic-import heavy browser-only libraries (`leaflet`, `write-excel-file`, `read-excel-file`).
   - Run independent async work in parallel (`Promise.all`), avoid `await` inside loops, and keep CLS at zero by reserving fixed media/skeleton dimensions.
4. **Test at the right layer**:
   - Add or update unit tests in `src/**/*.test.ts` (`bun test`) for pure logic, parsers, and helpers.
   - When adding or running Playwright browser tests (`e2e/`), read `docs/e2e.md` first.
5. **Verify**: Run `bun fmt`, `bun run verify`, and `bun run build`. Every check must exit 0 before finishing.

## Verification

`bun run verify` and `bun run build` must exit 0.

- `bun lint` (type-aware, includes `@shadcn/lint` and `./lint/plugin.js`)
- `bun fmt --check` (format with `bun fmt`)
- `bun run typecheck` (`next typegen && bun check`)
- `bun test`, `bun run knip`, `bun run jscpd`
