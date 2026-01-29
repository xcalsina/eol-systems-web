<template>
  <header class="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
    <div class="container flex h-16 items-center justify-between">
      <div class="flex items-center gap-6 md:gap-10">
        <NuxtLink :to="localePath('/')" class="flex items-center space-x-2">
          <span class="inline-block font-bold">EOL Systems</span>
        </NuxtLink>
        <nav class="hidden md:flex gap-6">
          <NuxtLink :to="localePath('/proyectos')" class="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            {{ $t('nav.projects') }}
          </NuxtLink>
          <NuxtLink :to="localePath('/servicios')" class="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            {{ $t('nav.services') }}
          </NuxtLink>
          <NuxtLink :to="localePath('/tecnologias')" class="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            {{ $t('nav.technologies') }}
          </NuxtLink>
          <NuxtLink :to="localePath('/sobre-nosotros')" class="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            {{ $t('nav.about') }}
          </NuxtLink>
          <NuxtLink :to="localePath('/contacto')" class="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            {{ $t('nav.contact') }}
          </NuxtLink>
        </nav>
      </div>
      <div class="flex items-center gap-4">
        <LanguageSwitcher class="hidden md:flex" />
        <MobileMenu />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import MobileMenu from './MobileMenu.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
const localePath = useLocalePath()
</script>
