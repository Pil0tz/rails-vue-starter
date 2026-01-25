// Standard vue/vite/ruby plugins
import { defineConfig } from 'vite'
import path from 'path'
import { fileURLToPath, URL } from 'node:url'
import RubyPlugin from 'vite-plugin-ruby'
import vue from '@vitejs/plugin-vue'

// Styling plugins
import vuetify from 'vite-plugin-vuetify'
import tailwindcss from '@tailwindcss/vite'

// Development + boilerplate plugins
import FullReload from 'vite-plugin-full-reload'
import Components from 'unplugin-vue-components/vite'
import { VuetifyResolver } from 'unplugin-vue-components/resolvers'
import { InertiaResolver } from './app/frontend/plugins/inertia-resolver.js'

export default defineConfig({
  plugins: [
    RubyPlugin(),
    vue(),
    vuetify({ autoImport: true }),
    FullReload(['config/routes.rb', 'app/views/**/*'], { delay: 200 }),
    tailwindcss(),
    Components({
      resolvers: [VuetifyResolver(), InertiaResolver()],
      dirs: [
        fileURLToPath(new URL('./app/frontend/core/components', import.meta.url)),
        fileURLToPath(new URL('./app/frontend/modules/*/components', import.meta.url)),
        fileURLToPath(new URL('./app/frontend/shadcn', import.meta.url)),
      ],
      dts: 'components.d.ts',
    }),
  ],
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './app/frontend'),
      '@': fileURLToPath(new URL('./app/frontend', import.meta.url)),
      '@core': fileURLToPath(new URL('./app/frontend/core', import.meta.url)),
      '@modules': fileURLToPath(new URL('./app/frontend/modules', import.meta.url)),
      '@assets': fileURLToPath(new URL('./app/frontend/assets', import.meta.url)),
      '@plugins': fileURLToPath(new URL('./app/frontend/plugins', import.meta.url)),
      '@utils': fileURLToPath(new URL('./app/frontend/utils', import.meta.url)),
    },
  },
})
