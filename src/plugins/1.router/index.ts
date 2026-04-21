import { setupLayouts } from 'virtual:meta-layouts'
import type { App } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { routes as rawRoutes } from 'vue-router/auto-routes'

// Optionally keep this recursive layout transformer for advanced setup/layout injection
function recursiveLayouts(route: any): any {
  if (route.children) {
    for (let i = 0; i < route.children.length; i++)
      route.children[i] = recursiveLayouts(route.children[i])
    return route
  }
  const layouts = setupLayouts([route])
  return layouts[0] || route
}

const routes = rawRoutes.map(route => recursiveLayouts(route))

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to: any) {
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 60 }
    return { top: 0 }
  }
})

export { router }

export default function (app: App) {
  app.use(router)
}
