<template>
  <section class="py-24 bg-gradient-to-r from-primary-900 to-secondary-900">
    <div class="container mx-auto px-4 text-center">
      <h2 class="text-4xl font-bold text-white mb-6">
        {{ $t('home.cta.title') }}
      </h2>
      <p class="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
        {{ $t('home.cta.subtitle') }}
      </p>
      <Button size="lg" variant="secondary" as-child>
        <NuxtLink :to="localePath('/contacto')">
          {{ $t('home.cta.button') }}
          <ArrowRight class="ml-2 w-4 h-4" />
        </NuxtLink>
      </Button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
const localePath = useLocalePath()
</script>
