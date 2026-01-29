<template>
  <section class="py-24 bg-white">
    <div class="container mx-auto px-4">
      <SectionTitle 
        :title="$t('home.services.title')"
        :subtitle="$t('home.services.subtitle')"
        centered
      />
      
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        <!-- Service 1: Notificaciones -->
        <Card class="group hover:shadow-xl transition-all duration-300 border-2 hover:border-secondary-500">
          <CardHeader>
            <div class="w-16 h-16 bg-secondary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary-500 transition-colors">
              <Bell class="w-8 h-8 text-secondary-600 group-hover:text-white" />
            </div>
            <CardTitle>{{ $t('home.services.notification.title') }}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              {{ $t('home.services.notification.description') }}
            </CardDescription>
            <div class="flex flex-wrap gap-2 mt-4">
              <Badge variant="secondary">Modbus</Badge>
              <Badge variant="secondary">OPC-UA</Badge>
              <Badge variant="secondary">MQTT</Badge>
            </div>
          </CardContent>
        </Card>

        <!-- Service 2: Production Control -->
        <Card class="group hover:shadow-xl transition-all duration-300 border-2 hover:border-accent-500">
          <CardHeader>
            <div class="w-16 h-16 bg-accent-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent-500 transition-colors">
              <Factory class="w-8 h-8 text-accent-600 group-hover:text-white" />
            </div>
            <CardTitle>{{ $t('home.services.production.title') }}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              {{ $t('home.services.production.description') }}
            </CardDescription>
            <div class="flex flex-wrap gap-2 mt-4">
              <Badge variant="secondary">OEE</Badge>
              <Badge variant="secondary">SCADA</Badge>
            </div>
          </CardContent>
        </Card>

        <!-- Service 3: Scientific -->
        <Card class="group hover:shadow-xl transition-all duration-300 border-2 hover:border-warning-500">
          <CardHeader>
            <div class="w-16 h-16 bg-warning-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-warning-500 transition-colors">
              <FlaskConical class="w-8 h-8 text-warning-600 group-hover:text-white" />
            </div>
            <CardTitle>{{ $t('home.services.scientific.title') }}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              {{ $t('home.services.scientific.description') }}
            </CardDescription>
            <div class="flex flex-wrap gap-2 mt-4">
              <Badge variant="secondary">LIMS</Badge>
              <Badge variant="secondary">Analysis</Badge>
            </div>
          </CardContent>
        </Card>

        <!-- Service 4: Integration -->
        <Card class="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary-500">
          <CardHeader>
            <div class="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-500 transition-colors">
              <Network class="w-8 h-8 text-primary-600 group-hover:text-white" />
            </div>
            <CardTitle>{{ $t('home.services.integration.title') }}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              {{ $t('home.services.integration.description') }}
            </CardDescription>
            <div class="flex flex-wrap gap-2 mt-4">
              <Badge variant="secondary">API</Badge>
              <Badge variant="secondary">Legacy</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div class="text-center mt-12">
        <Button variant="outline" as-child>
          <NuxtLink :to="localePath('/servicios')">
            {{ $t('home.services.view_all') }}
          </NuxtLink>
        </Button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionTitle from '@/components/common/SectionTitle.vue'
import { Bell, Factory, FlaskConical, Network } from 'lucide-vue-next'
const localePath = useLocalePath()
</script>
