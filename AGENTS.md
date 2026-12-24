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

- **Design system:** `shadcn` (`ui-sdk-nova` base using `@ui-sdk/react`, `hugeicons` via `@hugeicons/react` + `@hugeicons/core-free-icons`) styled after Cloudflare's dashboard library, Kumo (`@cloudflare/kumo`), with tokens in `src/app/globals.css` (green accent `#047857`, neutral grey surfaces, 12/13/14/16px text). Check how Kumo builds a pattern before inventing one. `GridFrame` and `PageSection` are for the public site only.
- **Admin screens:** Start with `PageHeader` (`parent` makes it a breadcrumb), put filters in the search bar with `SearchInput` + `FilterMenu`, list records in `DataTable` without a card around it, and group form fields in `Card`.
- **Primitives:** Add new shadcn primitives with `bunx shadcn add <name>`. Use primitives from `@/components/ui/*` instead of raw HTML controls (`button`, `input`, `textarea`, `select`, `label`, `table`, `dialog`, `img`, `h1`–`h4`, `p`). Use `<Typography>` from `@/components/ui/typography` for all headings and paragraphs. For async/pending buttons, always pass `loading={pending}` (and optional `icon` / `iconPosition`) to `<Button>` instead of manual `disabled={pending}`, inline spinners, or loading-text swaps.
- **Structure & boundaries:** Enforced by `bunfig.toml`, `@shadcn/lint`, and `./lint/plugin.js` (`inlineConfig = false` — disable comments are ignored):
  - `src/app/**`: Next.js routes only (`page.tsx`, `layout.tsx`, `route.ts`, etc.). Compose features via their `components/`, `actions.ts`, or `queries.ts` (never `lib/`).
  - `src/features/<name>/{actions,queries,types}.ts`, `components/<kebab>.tsx`, `lib/<kebab>.ts`. Features do not import each other (except `@/features/auth/queries`).
  - `src/components/<kebab>.tsx`: shared UI (no feature imports); `src/components/ui/<kebab>.tsx`: shadcn primitives.
  - Component files in `components/` export a single component matching the PascalCase filename.
  - `actions.ts` starts with `"use server"` and exports `async function <verb><Noun>Action` starting with `await requireAdmin();` (outside `auth`). `queries.ts` imports `"server-only"`.
  - Always import local files via `@/` (no relative imports). Database clients only in `actions.ts`, `queries.ts`, `proxy.ts`, and `lib/supabase/`.

## UI Craft & Copy

- **Unslopped copy:** Use sentence case; no eyebrow labels, decorative numbering, subtitle reflex, botsplaining, decorative icons on feature lists, arrows on buttons/links, or em dashes (`—`). Keep section headings and card titles to ≤5 words.
- **Motion & interaction:** Use `--ease-out` / `--ease-in-out` and `--cursor-interactive` from `src/app/globals.css` (never ad-hoc `cursor-pointer`), keep UI transitions `<300ms` (exits faster than enters), animate only `transform` and `opacity` (never `transition-all` or `scale-0`), prefer interruptible CSS transitions (`data-starting-style`/`data-ending-style`) over `@keyframes` on overlays, give buttons tactile `:active` scale (`0.97`), add `pointer-events-none` on closing overlays, and respect `prefers-reduced-motion`.
- **Mobile & layout stability:** Use `h-dvh`/`min-h-dvh`/`min-h-svh` (never `100vh`/`h-screen`), keep mobile inputs `>=16px` with appropriate `type`/`inputMode`/`enterKeyHint`, use `safe-top`/`safe-bottom` on fixed/sticky edge chrome, use `tabular-nums` on dynamic numbers, reserve fixed media dimensions, and guard long user strings with `truncate`/`line-clamp-*`/`break-words`.
- Statically checkable UI craft rules are enforced by `rembang/ui-craft` in `./lint/rules/ui-craft.js`.

## Verification

`bun run verify` and `bun run build` must exit 0.

- `bun lint` (type-aware, includes `@shadcn/lint` and `./lint/plugin.js`)
- `bun fmt --check` (format with `bun fmt`)
- `bun run typecheck` (`next typegen && bun check`)
- `bun test`, `bun run knip`, `bun run jscpd`
