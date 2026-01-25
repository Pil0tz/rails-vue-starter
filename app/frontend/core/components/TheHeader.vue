<template>
  <header class="border-b border-border shadow-sm">
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center">
          <iLink href="/" class="text-xl font-bold text-foreground"> Rails Vue Starter </iLink>
        </div>

        <div class="flex items-center space-x-4">
          <Button as-child variant="ghost">
            <iLink href="/"> Home </iLink>
          </Button>
          <!-- Add more nav links here -->
          <DarkModeToggle />
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import DarkModeToggle from './DarkModeToggle.vue'
</script>
