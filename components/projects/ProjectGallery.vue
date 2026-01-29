<template>
  <div class="grid md:grid-cols-2 gap-4">
    <div 
      v-for="(image, index) in images" 
      :key="index"
      class="rounded-xl overflow-hidden border bg-muted"
    >
      <img 
        :src="image" 
        loading="lazy"
        class="w-full h-auto hover:scale-105 transition-transform duration-500"
        alt="Project screenshot"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  images: string[]
}>()
</script>
