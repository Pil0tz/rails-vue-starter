<template>
  <div class="min-h-screen flex flex-col bg-gray-100">
    <!-- Admin Header -->
    <header class="bg-gray-900 text-white shadow">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <iLink href="/admin" class="text-xl font-bold">
              Admin Panel
            </iLink>
          </div>

          <div class="flex items-center space-x-4">
            <iLink href="/admin/dashboard" class="text-gray-300 hover:text-white">
              Dashboard
            </iLink>
            <iLink href="/" class="text-gray-300 hover:text-white">
              Back to Site
            </iLink>
          </div>
        </div>
      </nav>
    </header>

    <!-- Admin Content -->
    <main class="flex-1">
      <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <slot />
      </div>
    </main>

    <TheFooter />
  </div>
</template>

<script setup>
import TheFooter from '@/core/components/TheFooter.vue'
</script>
