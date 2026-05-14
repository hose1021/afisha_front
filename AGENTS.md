# AGENTS.md

## Quick commands

```bash
bun run dev           # dev server
bun run build         # production build (also typechecks)
bun run lint          # ESLint via next lint (no separate eslint config file)
bunx tsc --noEmit     # typecheck only (no script in package.json)
```

**Always use `bun`**, not npm/yarn/pnpm -- the lockfile is `bun.lock`.

## Architecture

- **Next.js 15 App Router** with React 19, TypeScript strict mode, Tailwind CSS v4.
- **Thin pages, thick components** -- each `app/**/page.tsx` imports a component from `components/`.
- All data lives in `lib/data.ts` (hardcoded mock data -- no fetch, no API, no DB).
- No tests, no CI, no Docker.
- Layout imports `theme.css` before `globals.css`. Both are in `app/`.

## Routes

| Route | Page | Component |
|---|---|---|
| `/` | `app/page.tsx` | `components/HomePage.tsx` |
| `/baku` | `app/baku/page.tsx` | `components/CityPage.tsx` |
| `/baku/map` | `app/baku/map/page.tsx` | `components/MapExplorerPage.tsx` |
| `/events/jazz-night-etibar` | `app/events/jazz-night-etibar/page.tsx` | `components/EventDetailPage.tsx` |
| `/events/create` | `app/events/create/page.tsx` | `components/CreateEventPage.tsx` |

## Key libraries

- **`maplibre-gl`** for maps (`MapExplorerPage`, `CreateEventMap`, `OpenFreeMap`). MapLibre CSS is imported in layout.
- **`react-day-picker` v10** for calendars. Wrapper at `components/ui/calendar.tsx` exports `Calendar` and `CalendarDayButton`. Russian locale: `import { ru } from "react-day-picker/locale"`.
- **`date-fns` v4** for date manipulation (used by `react-day-picker` and `LocalTime`).
- **Radix UI primitives** (`@radix-ui/react-slot`, `radix-ui`) used in `ui/button.tsx`, `ui/switch.tsx`.
- **`lucide-react`** for icons. **`clsx`** + **`tailwind-merge`** via `cn()` in `lib/utils.ts`.

## Tailwind v4 notes

- **CSS-first config** -- no `tailwind.config.ts`. Configure via `@import "tailwindcss"` and `@theme inline` in `globals.css`.
- Custom dark-theme CSS variables (`--bg`, `--panel`, `--line`, `--muted`) defined in `globals.css`.
- Reusable CSS classes defined in `globals.css`: `.glass`, `.luma-top`, `.event-page-bg`, `.event-art`.
- `app/theme.css` defines a large Luma-style dark-theme design token system (200+ CSS custom properties). It must be imported before `globals.css`.

## Other notes

- `typedRoutes: true` in `next.config.ts` -- typed `<Link href>` and `useRouter`. Types auto-generated to `.next/types`. After a fresh clone, run `bun run dev` once to generate them.
- `@/*` path alias maps to project root.
- No environment variables needed.
- Components are `"use client"` when they use state, effects, or browser APIs.
