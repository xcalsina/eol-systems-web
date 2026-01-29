<template>
  <section ref="target" class="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 overflow-hidden perspective-1000">
    <!-- Parallax Background Layers -->
    <div class="absolute inset-0 pointer-events-none" :style="backgroundStyle">
      <!-- Grid Pattern -->
      <div class="absolute inset-0 opacity-40" :style="{ transform: `translateY(${y * 0.2}px)` }">
        <svg class="h-full w-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" stroke-width="0.5" class="text-white/40"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <!-- Floating Tech Elements - Higher opacity -->
      <div class="absolute top-1/4 right-1/4 w-64 h-64 bg-secondary-500/30 rounded-full blur-3xl mix-blend-screen"
           :style="floatElement1Style"></div>
      <div class="absolute bottom-1/3 left-1/3 w-96 h-96 bg-accent-500/30 rounded-full blur-3xl mix-blend-screen delay-700"
           :style="floatElement2Style"></div>
    </div>
    
    <div class="container mx-auto px-4 relative z-10" :style="contentStyle">
      <div class="max-w-4xl">
        <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          {{ $t('home.hero.title') }}
        </h1>
        
        <p class="text-xl md:text-2xl text-primary-100 mb-8 leading-relaxed">
          {{ $t('home.hero.subtitle') }}
        </p>
        
        <p class="text-lg text-primary-200 mb-10 max-w-2xl">
          {{ $t('home.hero.description') }}
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4">
          <Button size="lg" variant="default" as-child class="bg-secondary hover:bg-secondary-600 text-white shadow-lg shadow-secondary/25 transition-all hover:scale-105">
            <NuxtLink :to="localePath('/proyectos')">
              {{ $t('home.hero.cta_primary') }}
            </NuxtLink>
          </Button>
          <Button size="lg" variant="outline" as-child class="bg-white/5 backdrop-blur-sm text-white border-white/20 hover:bg-white/10 hover:border-white/40 transition-all">
            <NuxtLink :to="localePath('/contacto')">
              {{ $t('home.hero.cta_secondary') }}
            </NuxtLink>
          </Button>
        </div>
        
        <div class="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/10 pt-8 backdrop-blur-sm bg-white/5 rounded-xl p-6">
          <div class="group">
            <div class="text-4xl font-bold text-accent-400 group-hover:text-accent-300 transition-colors">20+</div>
            <div class="text-primary-300 text-sm uppercase tracking-wider">{{ $t('home.hero.stat_years') }}</div>
          </div>
          <div class="group">
            <div class="text-4xl font-bold text-accent-400 group-hover:text-accent-300 transition-colors">50+</div>
            <div class="text-primary-300 text-sm uppercase tracking-wider">{{ $t('home.hero.stat_projects') }}</div>
          </div>
          <div class="hidden md:block group">
            <div class="text-4xl font-bold text-accent-400 group-hover:text-accent-300 transition-colors">24/7</div>
            <div class="text-primary-300 text-sm uppercase tracking-wider">{{ $t('home.hero.stat_support') }}</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" @click="scrollToContent">
      <LucideChevronDown class="w-8 h-8 text-white opacity-70 hover:opacity-100 transition-opacity" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { LucideChevronDown } from 'lucide-vue-next'
import { useMouse, useWindowScroll } from '@vueuse/core'
import { computed, ref } from 'vue'

const localePath = useLocalePath()
const target = ref(null)

const { x, y: mouseY } = useMouse()
const { y } = useWindowScroll()

const backgroundStyle = computed(() => ({
  transform: `translateY(${y.value * 0.9}px)`, // Very strong parallax for BG
}))

const contentStyle = computed(() => ({
  transform: `translateY(${y.value * 0.4}px)`, // Distinct speed from BG
  opacity: 1 - Math.min(y.value / 500, 1)
}))

// Floating elements mouse parallax - aggressive values for visibility
const floatElement1Style = computed(() => ({
  transform: `translate(${x.value * -0.1}px, ${mouseY.value * -0.1}px)` // 0.1 factor is very noticeable
}))

const floatElement2Style = computed(() => ({
  transform: `translate(${x.value * 0.15}px, ${mouseY.value * -0.15}px)` // 0.15 factor is huge
}))
const scrollToContent = () => {
  window.scrollTo({
    top: window.innerHeight,
    behavior: 'smooth'
  })
}
</script>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}
</style>
