<template>
  <section class="py-20 bg-muted">
    <div class="container mx-auto px-4">
      <h3 class="text-center text-2xl font-semibold text-muted-foreground mb-12">
        {{ $t('home.clients.title') }}
      </h3>
      
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
        <!-- Placeholders for Logos using plain text or colored boxes if images missing -->
        <div class="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 h-12 bg-white/50 rounded p-2">
          Coca-Cola EP
        </div>
        <div class="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 h-12 bg-white/50 rounded p-2">
          Magna Mirrors
        </div>
        <div class="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 h-12 bg-white/50 rounded p-2">
          Sebir
        </div>
        <div class="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 h-12 bg-white/50 rounded p-2">
          CEAB-CSIC
        </div>
        <div class="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 h-12 bg-white/50 rounded p-2">
          UdG
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Client Logos Component
</script>
