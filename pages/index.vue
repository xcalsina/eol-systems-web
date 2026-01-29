<template>
  <div>
    <HeroSection />
    <ServicesGrid />
    <ClientLogos />
    <Differentiators />
    <CTASection />
  </div>
</template>

<script setup lang="ts">
import HeroSection from '@/components/home/HeroSection.vue'
import ServicesGrid from '@/components/home/ServicesGrid.vue'
import ClientLogos from '@/components/home/ClientLogos.vue'
import Differentiators from '@/components/home/Differentiators.vue'
import CTASection from '@/components/home/CTASection.vue'

// SEO
useHead({
  title: 'EOL Systems - Industrial Software Solutions',
  meta: [
    { name: 'description', content: 'Experts in industrial protocols, notifications, and custom software.' }
  ]
})
</script>
