<template>
  <div class="bg-primary-900 rounded-2xl p-8 md:p-12 text-center text-white">
    <h3 class="text-2xl font-bold mb-4">{{ $t('services.cta.title') }}</h3>
    <p class="text-primary-100 mb-8 max-w-2xl mx-auto">
      {{ $t('services.cta.subtitle') }}
    </p>
    <Button size="lg" variant="secondary" as-child>
      <NuxtLink :to="localePath('/contacto')">
        {{ $t('services.cta.button') }}
      </NuxtLink>
    </Button>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
</script>
