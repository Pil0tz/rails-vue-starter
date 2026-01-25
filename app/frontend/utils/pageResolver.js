/**
 * Resolves Inertia page components from the modules directory structure
 *
 * Expected page name formats from Rails:
 * - 'home/views/HomePage' -> frontend/modules/home/views/HomePage.vue
 * - 'admin/views/UserList' -> frontend/modules/admin/views/UserList.vue
 */
export async function resolvePageComponent(name) {
  const pages = import.meta.glob('../modules/**/views/*.vue')

  // Convert name like 'home/views/HomePage' to path like '../modules/home/views/HomePage.vue'
  const pagePath = `../modules/${name}.vue`

  const pageLoader = pages[pagePath]

  if (!pageLoader) {
    console.error(`Page not found: ${name}`)
    console.error('Available pages:', Object.keys(pages))
    throw new Error(`Page not found: ${name}`)
  }

  return await pageLoader()
}
