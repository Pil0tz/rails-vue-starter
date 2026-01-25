<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold">Inertia.js + Vue 3 + Rails</h1>

    <div class="mt-4 text-center">
      <h2 class="text-xl font-semibold">Test Data:</h2>
      <pre class="bg-gray-100 p-4 rounded overflow-x-auto mt-2">{{ testdata }}</pre>
    </div>

    <div class="mt-4 space-y-2">
      <p><strong>Foo:</strong> {{ testdata.foo }}</p>
      <p><strong>Bar:</strong> {{ testdata.bar }}</p>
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
