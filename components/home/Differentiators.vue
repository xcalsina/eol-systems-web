<template>
  <section class="py-24 bg-white">
    <div class="container mx-auto px-4">
      <SectionTitle 
        :title="$t('home.differentiators.title')"
        :subtitle="$t('home.differentiators.subtitle')"
        centered
      />
      
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        <div class="text-center">
          <div class="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar class="w-8 h-8 text-accent-600" />
          </div>
          <h4 class="text-lg font-semibold mb-2">{{ $t('home.differentiators.experience.title') }}</h4>
          <p class="text-muted-foreground">{{ $t('home.differentiators.experience.text') }}</p>
        </div>
        
        <div class="text-center">
          <div class="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Network class="w-8 h-8 text-secondary-600" />
          </div>
          <h4 class="text-lg font-semibold mb-2">{{ $t('home.differentiators.protocols.title') }}</h4>
          <p class="text-muted-foreground">{{ $t('home.differentiators.protocols.text') }}</p>
        </div>
        
        <div class="text-center">
          <div class="w-16 h-16 bg-warning-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap class="w-8 h-8 text-warning-600" />
          </div>
          <h4 class="text-lg font-semibold mb-2">{{ $t('home.differentiators.agile.title') }}</h4>
          <p class="text-muted-foreground">{{ $t('home.differentiators.agile.text') }}</p>
        </div>
        
        <div class="text-center">
          <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Layers class="w-8 h-8 text-primary-600" />
          </div>
          <h4 class="text-lg font-semibold mb-2">{{ $t('home.differentiators.endtoend.title') }}</h4>
          <p class="text-muted-foreground">{{ $t('home.differentiators.endtoend.text') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionTitle from '@/components/common/SectionTitle.vue'
import { Calendar, Network, Zap, Layers } from 'lucide-vue-next'
</script>
