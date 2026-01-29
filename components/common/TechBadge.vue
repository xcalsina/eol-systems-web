<template>
  <Badge variant="secondary" class="text-xs font-normal">
    {{ tech }}
  </Badge>
</template>

<script setup lang="ts">
defineProps<{
  tech: string
}>()
</script>
