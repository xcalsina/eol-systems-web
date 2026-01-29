<template>
  <section class="relative h-96 bg-primary-900 overflow-hidden">
    <img 
      v-if="project.image"
      :src="project.image" 
      :alt="project.title"
      class="absolute inset-0 w-full h-full object-cover opacity-40"
    />
    <div v-else class="absolute inset-0 w-full h-full bg-primary-800 opacity-40"></div>
    
    <div class="absolute inset-0 bg-gradient-to-t from-primary-900 to-transparent" />
    
    <div class="container mx-auto px-4 h-full flex items-end pb-12 relative z-10">
      <div>
        <div class="flex gap-2 mb-4">
          <Badge variant="secondary" class="bg-secondary text-white border-none">{{ project.sector }}</Badge>
          <Badge variant="outline" class="text-white border-white">
            {{ project.client }}
          </Badge>
        </div>
        <h1 class="text-5xl font-bold text-white mb-4">
          {{ project.title }}
        </h1>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  project: any
}>()
</script>
