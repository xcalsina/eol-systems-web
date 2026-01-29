<template>
  <div>
    <!-- Hero (Simple) -->
    <section class="bg-primary-900 text-white py-16">
      <div class="container mx-auto px-4">
        <div class="flex items-center gap-4 mb-4">
          <NuxtLink :to="localePath('/servicios')" class="text-primary-200 hover:text-white flex items-center">
            <ArrowLeft class="w-4 h-4 mr-2" />
            {{ $t('nav.services') }}
          </NuxtLink>
        </div>
        <div v-if="service" class="flex gap-4 items-center">
          <!-- Dynamic Icon? Or just title -->
          <h1 class="text-4xl font-bold">{{ service.title }}</h1>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section class="py-16" v-if="service">
      <div class="container mx-auto px-4">
        <div class="grid lg:grid-cols-3 gap-12">
          <div class="lg:col-span-2">
            <div class="prose prose-slate max-w-none dark:prose-invert">
              <ContentRenderer :value="service" />
            </div>
          </div>
          <div class="lg:col-span-1">
            <ServiceCTA />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import ServiceCTA from '@/components/services/ServiceCTA.vue'

const localePath = useLocalePath()
const route = useRoute()
const { fetchServiceBySlug } = useServices()
const service = await fetchServiceBySlug(route.params.slug as string)

if (!service) {
  throw createError({ statusCode: 404, statusMessage: 'Service Not Found' })
}

useHead({
  title: service ? `${service.title} - Services` : 'Service'
})
</script>
