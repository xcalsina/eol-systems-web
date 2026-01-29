<template>
  <div>
    <!-- Hero -->
    <section class="bg-gradient-to-br from-secondary-900 to-primary-900 text-white py-20">
      <div class="container mx-auto px-4">
        <h1 class="text-5xl font-bold mb-4">{{ $t('services.title') }}</h1>
        <p class="text-xl text-primary-100 max-w-3xl">
          {{ $t('services.subtitle') }}
        </p>
      </div>
    </section>
    
    <!-- Servicios -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard
            v-for="service in services"
            :key="service._path"
            :service="service"
            :variant="getVariant(service.slug)"
          />
        </div>
      </div>
    </section>
    
    <!-- CTA -->
    <section class="py-20">
      <div class="container mx-auto px-4">
        <ServiceCTA />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import ServiceCard from '@/components/services/ServiceCard.vue'
import ServiceCTA from '@/components/services/ServiceCTA.vue'

const { fetchServices } = useServices()
const services = await fetchServices()

const getVariant = (slug: string) => {
  if (slug === 'desarrollo') return 'secondary'
  if (slug === 'integracion') return 'accent'
  if (slug === 'soporte') return 'warning'
  return 'default'
}

useHead({
  title: 'Services - EOL System',
  meta: [{ name: 'description', content: 'Our industrial software services.' }]
})
</script>
