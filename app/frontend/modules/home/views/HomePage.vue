<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold text-foreground">Inertia.js + Vue 3 + Rails</h1>

    <div class="mt-4 text-center">
      <h2 class="text-xl font-semibold text-foreground">Test Data:</h2>
      <pre class="bg-muted text-muted-foreground p-4 rounded-lg overflow-x-auto mt-2 border border-border">{{ testdata }}</pre>
    </div>

    <div class="mt-4 space-y-2">
      <p class="text-foreground"><strong>Foo:</strong> {{ testdata.foo }}</p>
      <p class="text-foreground"><strong>Bar:</strong> {{ testdata.bar }}</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  testdata: {
    type: Object,
    required: true
  }
})
</script>
