# Project Structure — DDDWithVue

This document describes the repository layout, the purpose of key files and folders, and where to look for common concerns (entry points, routing, state, components, styles, and build/docker config).

## Quick Start
- Install dependencies: `pnpm install`
- Run dev server: `pnpm dev` (or `pnpm build` then `pnpm preview`)
- Build: `pnpm build`

## Top-level files
- **auto-imports.d.ts / components.d.ts / env.d.ts / shims.d.ts / typed-router.d.ts**: TypeScript declaration files used to provide types for auto-imported utilities, global components, environment variables, and router helpers.
- **index.html**: Vite entry HTML template.
- **package.json / pnpm-lock.yaml**: Project metadata and lockfile.
- **tsconfig.json**: TypeScript compiler options and path aliases.
- **vite.config.ts**: Vite build/dev server configuration.
- **README.md**: Project readme (this repo's main help).

## Docker & deployment
- **dev.Dockerfile / prod.Dockerfile**: Docker images for development and production builds.
- **docker-compose.dev.yml / docker-compose.prod.yml**: Compose files to wire multiple services (app, maybe backend, nginx).
- **nginx.conf**: Nginx configuration used in production container.

## Public/static
- **public/**: Static assets served directly by Vite/production server. Contains a service worker (`mockServiceWorker.js`) and `loader.css` plus images.

## src/ — application source (overview)
The main application code lives in `src/`. Key entry points and areas:

- **main.ts**: Application bootstrap (create Vue app, mount, register plugins such as Pinia, router, Vuetify/Theme, global components).
- **App.vue**: Root component and high-level layout wrapper.

### `@core/`
This appears to be a centralized collection of core primitives, utilities, components and stores used across the app. Typical subfolders:
- `enums.ts`, `types.ts`: shared TypeScript enums and types.
- `initCore.ts`: likely performs core initialization (registering plugins, setting up i18n or global behavior).
- `components/`: generic, reusable UI pieces used by many screens (search, notifications, theme switcher, editors).
- `composable/`: reusable compositions/composables (e.g., `useCookie.ts`, `useResponsiveSidebar.ts`). Use these to encapsulate reusable logic.
- `libs/`: wrappers/adapters for third-party libraries (chartjs, apex charts, etc.).
- `scss/`: core styles and theming primitives.
- `stores/`: Pinia stores for global configuration/state (e.g., `config.ts`).
- `utils/`: helper functions and small utilities (formatters, color conversion, validators, plugin connectors).

### `@layouts/`
Contains layout-specific code and components used by the app layouts (horizontal/vertical nav, layout config, plugins and layout stores). Key bits:
- `components/`: layout components (nav, links, groups).
- `plugins/`: layout-level plugins (e.g., for permissions with CASL).
- `stores/`: stores managing layout state.

### `assets/`
Static assets compiled by Vite (images, generated assets, and global styles). Subfolders:
- `generated/`, `images/`, `styles/` — organized asset sources.

### `components/`
App-level components that are more specific than `@core/components` or are assembled into pages (like `AppLoadingIndicator.vue`, `AppPricing.vue`, dialogs, etc.).

### `composables/`
Local composables for API interaction and other domain logic (e.g., `useApi.ts`). These are project-specific hooks used by pages and modules.

### `layouts/`
Vue layout components used by the router to wrap pages: `default.vue`, `blank.vue`, etc. They reference layout components in `@layouts`.

### `modules/`
Domain-driven modules: the folder contains a `modules.config.json` and subfolders per domain (e.g., `user/`). Each module groups domain components, views, and routes. This repository uses a modular structure to keep domain code isolated.

### `navigation/`
Navigation configuration for horizontal and vertical menus. These files define menu items used by the layout nav components to render application navigation.

### `pages/`
Top-level routed pages (login, index, second-page, error page). Each file maps to a route and is generally rendered inside a layout.

### `plugins/`
Plugin initialization files registered in `main.ts`. Examples present: `2.pinia.ts` (Pinia setup), `layouts.ts`, `webfontloader.ts`, `1.router/` (router setup), `iconify/`, `vuetify/`.

### `utils/`
General utilities used across the app, including `api.ts` (network helper), `constants.ts`, and pagination helpers.

### `views/`
Higher-level page groupings. Often used for nested routes or pages composed of multiple smaller page components.

## Notable patterns & conventions
- Path aliases: the repo uses aliases like `@core` and `@layouts` configured in `tsconfig.json` and Vite to keep imports readable.
- Modular DDD-like layout: `modules/` suggests a domain-driven approach—each module encapsulates its own routes and UI.
- Composables & stores: logic is split into composables (composition API) and Pinia stores for shared state.
- Plugin-based startup: `main.ts` wires small plugin files from `plugins/` for incremental initialization.

## Where to look for common tasks
- Entry point / app bootstrap: `src/main.ts` and `App.vue`.
- Router config: `src/plugins/1.router/` (or search for `createRouter`) and route files inside `modules/` or `pages/`.
- State management: `src/@core/stores/` and any `stores/` under `@layouts` or modules.
- Styles & theme: `src/@core/scss/` and `src/assets/styles`.
- Icons and fonts: `src/plugins/iconify/` and `src/plugins/webfontloader.ts`.
- Docker & deploy: `dev.Dockerfile`, `prod.Dockerfile`, `docker-compose.*.yml`, and `nginx.conf`.

## Suggested next steps
1. Open `src/main.ts` to confirm plugin registration order and router/pinia setup.
2. Inspect `modules/modules.config.json` and `modules/*` to learn the domain layout.
3. Run the dev server: `pnpm dev` and navigate the app to map UI components to files.

---
_If you want, I can expand this file with direct file-by-file listings (every file under `src/`) or add a visual tree. Tell me which level of detail you prefer._
