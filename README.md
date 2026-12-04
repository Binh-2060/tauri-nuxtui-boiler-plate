# mytauri-app: Tauri 2 + Nuxt 4 + Nuxt UI

A desktop app: a Tauri 2 (Rust) shell around a client-only Nuxt 4 SPA with Nuxt UI 4 (Tailwind CSS 4), Pinia and Zod. Based on [nuxtui-boiler-plate](https://github.com/Binh-2060/nuxtui-boiler-plate).

## Requirements

- Node.js 22+ and pnpm (`corepack enable` picks up the version pinned in `package.json`)
- Rust 1.90+ ([rustup](https://rustup.rs)) and the [Tauri prerequisites](https://tauri.app/start/prerequisites/) for your OS

## Getting started

```bash
pnpm install      # installs deps and runs nuxt prepare
pnpm tauri:dev    # starts Nuxt on :3000 and opens the desktop window (hot reload)
pnpm dev          # frontend only, in a browser at http://localhost:3000
```

## Build

```bash
pnpm tauri:build  # runs `pnpm generate`, then builds the installer in src-tauri/target/release/bundle/
```

## Calling Rust

Rust commands live in `src-tauri/src/lib.rs` (`#[tauri::command]`, registered in `generate_handler![...]`).
Call them from the frontend through `app/core/tauri.ts`:

```ts
import { command } from "@/core/tauri";
const text = await catchError(() => command<string>("greet", { name: "Lao" }));
```

New plugins need their permission added in `src-tauri/capabilities/default.json`.

## Tauri versions

The npm packages `@tauri-apps/api` and `@tauri-apps/cli` are pinned to `~2.12` to match the `tauri` crate that Rust 1.90 can build (Tauri 2.13 needs Rust 1.92). To upgrade: `rustup update`, `cargo update` in `src-tauri/`, then bump both npm packages to the same minor version.

## Configuration

| What | Where |
|---|---|
| API base URL per environment (`local`, `develop`, `production`) | `app/configs/env.ts`, picked by `VITE_APP_ENV` |
| App name and version | `app/app.config.ts` |
| Theme colors | `app/app.config.ts` → `ui.colors` |
| Fonts (Roboto for English, Noto Sans Lao for Lao) | `app/assets/css/main.css`, files in `public/fonts/` |
| Icons | Lucide (`i-lucide-*`), bundled locally |

## Project structure

```
app/
  core/          apiRequest and ApiError
  data/          networks, repositories, builders, mappers
  models/        entities, forms, requestbody, responsebody
  stores/        Pinia stores
  composables/   useDialog, catchError, navigation and date helpers
  components/    UI; components/global/* get the Global prefix
  consts/        messages and zod form rules
  pages/ layouts/
src-tauri/       Rust side: commands (src/lib.rs), window/build config (tauri.conf.json), permissions (capabilities/)
docs/api/        API specs (copy template.md per feature)
.ai/rules/       coding rules for people and AI agents
```

## Contributing

Read `AGENTS.md` and `.ai/rules/` before you start. Work on a branch (never commit to `main` or `develop`) and use the commit format `<branch> <TYPE>:: <message>`.
