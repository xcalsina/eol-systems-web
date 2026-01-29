<template>
  <div :class="['mb-12', centered ? 'text-center' : '']">
    <h2 class="text-3xl font-bold tracking-tight md:text-4xl mb-4">{{ title }}</h2>
    <p v-if="subtitle" class="text-xl text-muted-foreground">{{ subtitle }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  centered?: boolean
}>()
</script>
