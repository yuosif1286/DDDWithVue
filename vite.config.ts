import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import fs from 'node:fs'
import path from 'node:path'
import { URL, fileURLToPath } from 'node:url'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { VueRouterAutoImports, getPascalCaseRouteName } from 'unplugin-vue-router'
import VueRouter from 'unplugin-vue-router/vite'
import { defineConfig } from 'vite'
import VueDevTools from 'vite-plugin-vue-devtools'
import MetaLayouts from 'vite-plugin-vue-meta-layouts'
import vuetify from 'vite-plugin-vuetify'
import svgLoader from 'vite-svg-loader'
// ESM-safe project root for resolving module config
const projectRoot = fileURLToPath(new URL('.', import.meta.url))
const modulesConfigPath = path.resolve(projectRoot, 'src/modules/modules.config.json')
let vueRouterExclude: string[] = []
if (fs.existsSync(modulesConfigPath)) {
  try {
    const mcfg = JSON.parse(fs.readFileSync(modulesConfigPath, 'utf8')) as Record<string, boolean>
    const disabled = Object.entries(mcfg).filter(([, v]) => !v).map(([name]) => name)
    vueRouterExclude = disabled.flatMap(name => [`src/modules/${name}/**/*`, `src/modules/${name}/**`])
  } catch (e) {
    console.warn('Failed to parse modules config for router exclude:', e)
  }
}

// ✅ MISSING IMPORTS

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    VueRouter({
      routesFolder: [
        'src/pages',
         {
          src: 'src/modules',
          filePatterns: '*/pages/**/*',
          path: (file) => {
            const prefix = 'src/modules'
            // +1 for the starting slmodash
            file = file
              .slice(file.lastIndexOf(prefix) + prefix.length + 1)
              .replace('/pages', '')
             console.log('👉 FILE', file)
            return file
          },
        },
      ],
      exclude: vueRouterExclude,
      getRouteName: routeNode => {
        return getPascalCaseRouteName(routeNode)
          .replace(/([a-z\d])([A-Z])/g, '$1-$2')
          .toLowerCase()
      },
    }),

    vue({
      template: {
        compilerOptions: {
          isCustomElement: tag =>
            tag === 'swiper-container' || tag === 'swiper-slide',
        },
      },
    }),

    VueDevTools(),
    vueJsx(),

    vuetify({
      styles: {
        configFile: 'src/assets/styles/variables/_vuetify.scss',
      },
    }),

    MetaLayouts({
      target: './src/layouts',
      defaultLayout: 'default',
    }),

    Components({
      dirs: ['src/@core/components', 'src/views/demos', 'src/components'],
      dts: true,
      resolvers: [
        componentName => {
          if (componentName === 'VueApexCharts') {
            return {
              name: 'default',
              from: 'vue3-apexcharts',
              as: 'VueApexCharts',
            }
          }
        },
      ],
    }),

    AutoImport({
      imports: [
        'vue',
        VueRouterAutoImports,
        '@vueuse/core',
        '@vueuse/math',
        'vue-i18n',
        'pinia',
      ],
      dirs: [
        './src/@core/utils',
        './src/@core/composable/',
        './src/composables/',
        './src/utils/',
        './src/plugins/*/composables/*',
      ],
      vueTemplate: true,
      ignore: ['useCookies', 'useStorage'],
    }),

    svgLoader(),
  ],

  define: { 'process.env': {} },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@themeConfig': fileURLToPath(new URL('./themeConfig.ts', import.meta.url)),
      '@core': fileURLToPath(new URL('./src/@core', import.meta.url)),
      '@layouts': fileURLToPath(new URL('./src/@layouts', import.meta.url)),
      '@images': fileURLToPath(new URL('./src/assets/images/', import.meta.url)),
      '@styles': fileURLToPath(new URL('./src/assets/styles/', import.meta.url)),
      '@configured-variables': fileURLToPath(
        new URL('./src/assets/styles/variables/_template.scss', import.meta.url),
      ),
      '@db': fileURLToPath(
        new URL('./src/plugins/fake-api/handlers/', import.meta.url),
      ),
      '@api-utils': fileURLToPath(
        new URL('./src/plugins/fake-api/utils/', import.meta.url),
      ),
      '@modules': fileURLToPath(new URL('./src/modules', import.meta.url)),
      '@features': fileURLToPath(new URL('./src/features', import.meta.url)),
    },
  },

  build: {
    chunkSizeWarningLimit: 5000,
  },

  optimizeDeps: {
    exclude: ['vuetify'],
    entries: ['./src/**/*.vue'],
  },
})
