<template>
  <div class="flex items-center space-x-1">
    <Button 
      v-for="item in locales" 
      :key="item.code"
      variant="ghost" 
      size="sm" 
      :class="{ 'bg-secondary/10 text-secondary': item.code === locale }"
      @click="setLocale(item.code)"
    >
      {{ item.name.substring(0, 2).toUpperCase() }}
    </Button>
  </div>
</template>

<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()
</script>
