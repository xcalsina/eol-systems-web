<template>
  <div>
    <!-- Hero -->
    <section class="bg-primary-900 text-white py-20">
      <div class="container mx-auto px-4">
        <h1 class="text-5xl font-bold mb-4">{{ $t('technologies.title') }}</h1>
        <p class="text-xl text-primary-100 max-w-3xl">
          {{ $t('technologies.subtitle') }}
        </p>
      </div>
    </section>

    <!-- Protocols -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <SectionTitle 
          :title="$t('technologies.protocols.title')"
          :subtitle="$t('technologies.protocols.subtitle')"
        />
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <ProtocolCard 
            :title="$t('technologies.protocols.modbus')"
            :description="'Serial & TCP communications'"
            icon="modbus"
          />
          <ProtocolCard 
            :title="$t('technologies.protocols.opcua')"
            :description="'Unified Architecture'"
            icon="opcua"
          />
          <ProtocolCard 
            :title="$t('technologies.protocols.mqtt')"
            :description="'IoT Messaging'"
            icon="mqtt"
          />
          <ProtocolCard 
            :title="$t('technologies.protocols.snmp')"
            :description="'Network Management'"
            icon="snmp"
          />
        </div>
      </div>
    </section>

    <!-- Tech Stack -->
    <section class="py-16 bg-muted/30">
      <div class="container mx-auto px-4">
        <SectionTitle 
          :title="$t('technologies.stack.title')"
          :subtitle="$t('technologies.stack.subtitle')"
        />
        
        <TechStackSection class="mt-8" />
      </div>
    </section>

    <!-- Architecture CTA or Diagram Placeholder -->
    <section class="py-16">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-2xl font-bold mb-8">{{ $t('technologies.architecture.title') }}</h2>
        <div class="aspect-video bg-muted rounded-xl flex items-center justify-center max-w-4xl mx-auto border-2 border-dashed border-muted-foreground/20">
          <p class="text-muted-foreground">Architectural Diagram Placeholder</p>
          <!-- SVG Diagram could go here -->
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import ProtocolCard from '@/components/technologies/ProtocolCard.vue'
import TechStackSection from '@/components/technologies/TechStackSection.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'

useHead({
  title: 'Technologies - EOL System',
  meta: [{ name: 'description', content: 'Our technology stack and industrial protocols.' }]
})
</script>
