import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import RubyPlugin from 'vite-plugin-ruby'
import vue from '@vitejs/plugin-vue'
import FullReload from 'vite-plugin-full-reload'
import vuetify from 'vite-plugin-vuetify'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    RubyPlugin(),
    vue(),
    vuetify({ autoImport: true }),
    tailwindcss(),
    FullReload(['config/routes.rb', 'app/views/**/*'], { delay: 200 }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./app/frontend', import.meta.url)),
      '@core': fileURLToPath(new URL('./app/frontend/core', import.meta.url)),
      '@modules': fileURLToPath(new URL('./app/frontend/modules', import.meta.url)),
      '@assets': fileURLToPath(new URL('./app/frontend/assets', import.meta.url)),
      '@plugins': fileURLToPath(new URL('./app/frontend/plugins', import.meta.url)),
      '@utils': fileURLToPath(new URL('./app/frontend/utils', import.meta.url)),
    },
  },
})