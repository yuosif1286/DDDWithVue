# Modular Domain-Driven Architecture Overview

## Structure

```
modules/
  user/
    components/
    pages/
      List.vue
      Profile.vue
    store/
      userCommands.ts   # Command Pinia store (mutations)
      userQueries.ts    # Query Pinia store (read models)
    services/
      userService.ts    # Service for side effects/api
    index.ts           # Module entry with route+store exports
```

## How It Works

- Each module exports routes, stores, and services in its `index.ts`.
- `/src/modules/index.ts` registers all enabled modules for central management. Toggle modules by flags/env/permission as needed.
- The main app dynamic loads enabled module routes and injects into the router.
- CQRS: useUserQueries for state, useUserCommands for mutations, never mix.
- unplugin-vue-router auto-registers all `/pages` for top-level routing. Module routes are provided in their own list (see below for integration).

## Example: Dynamic Module Route Registration

Add this logic in your app router setup for runtime feature toggling.

```ts
// Example integration, e.g. in main.ts or a custom router.ts
import { createRouter, createWebHistory } from 'vue-router'
import { routes as autoRoutes } from 'vue-router/auto-routes'
import { modules } from '@/modules'

// Merge base routes with enabled module routes
def buildRoutes() {
  let merged = [...autoRoutes]
  modules.forEach(mod => {
    merged = merged.concat(mod.routes)
  })
  return merged
}

const router = createRouter({
  history: createWebHistory(),
  routes: buildRoutes(),
})

export default router
```
- If feature flag changes at runtime, call `router.addRoute` or rebuild.

## CQRS with Pinia Example
- Import and use `useUserQueries` for reads, `useUserCommands` for mutations in your components.

```ts
import { useUserQueries } from '@/modules/user/store/userQueries'
import { useUserCommands } from '@/modules/user/store/userCommands'
const queries = useUserQueries()
const commands = useUserCommands()

// Read
const users = queries.users
// Command
commands.createUser({ name: 'Someone', email: 'a@b.com' })
```

## Dynamic Toggle/UI Example
- To show/hide modules in navigation, check the feature flags used in `/src/modules/index.ts`.

## Next Steps
- Create new modules under modules/; copy structure.
- Register in `/src/modules/index.ts` and toggle with flags/permissions.
- Compose routes as above; leverage CQRS stores in isolated module pages/components.
