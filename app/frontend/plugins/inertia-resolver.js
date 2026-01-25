/**
 * Custom resolver for unplugin-vue-components to auto-import Inertia components
 */
export function InertiaResolver() {
  return (name) => {
    // Map component names to Inertia exports
    const inertiaComponents = {
      'iHead': 'Head',
      'iLink': 'Link'
    }

    if (name in inertiaComponents) {
      return {
        name: inertiaComponents[name],
        from: '@inertiajs/vue3'
      }
    }
  }
}
