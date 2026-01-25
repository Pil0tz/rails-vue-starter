<template>
  <div class="min-h-screen flex flex-col">
    <TheHeader />
    <TheMain>
      <slot />
    </TheMain>
    <TheFooter />
  </div>
</template>

<script setup>
  import TheHeader from '@/core/components/TheHeader.vue'
  import TheMain from '@/core/components/TheMain.vue'
  import TheFooter from '@/core/components/TheFooter.vue'
</script>
