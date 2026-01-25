import { createApp, h } from 'vue'
import { createInertiaApp, Head, Link } from '@inertiajs/vue3'
import { vuetifyPlugin } from '@/plugins/vuetify'
import { resolvePageComponent } from '@/utils/pageResolver'
import DefaultLayout from '@/core/layouts/DefaultLayout.vue'
import '@/assets/styles/main.css'

export default function () {
  createInertiaApp({
    resolve: async (name) => {
      const page = await resolvePageComponent(name)

      // Set default layout if page doesn't define one
      page.default.layout = page.default.layout || DefaultLayout

      return page
    },
    progress: {
      delay: 50,
      includeCSS: true,
      showSpinner: false,
    },
    setup({ el, App, props, plugin }) {
      const app = createApp({ render: () => h(App, props) })

      app.use(plugin)
      app.use(vuetifyPlugin)

      // Register global Inertia components
      app.component('iHead', Head)
      app.component('iLink', Link)

      app.mount(el)
    },
  })
}
