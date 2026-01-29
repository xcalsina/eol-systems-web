<template>
  <Sheet>
    <SheetTrigger as-child>
      <Button variant="ghost" size="icon" class="md:hidden">
        <Menu class="h-6 w-6" />
        <span class="sr-only">Toggle menu</span>
      </Button>
    </SheetTrigger>
    <SheetContent side="right" class="pr-0">
      <div class="px-7">
        <NuxtLink :to="localePath('/')" class="font-bold">
          EOL System
        </NuxtLink>
      </div>
      <div class="flex flex-col gap-4 py-8 px-6 h-full">
        <NuxtLink :to="localePath('/')" class="text-sm font-medium hover:text-primary transition-colors">
          {{ $t('nav.home') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/proyectos')" class="text-sm font-medium hover:text-primary transition-colors">
          {{ $t('nav.projects') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/servicios')" class="text-sm font-medium hover:text-primary transition-colors">
          {{ $t('nav.services') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/tecnologias')" class="text-sm font-medium hover:text-primary transition-colors">
          {{ $t('nav.technologies') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/sobre-nosotros')" class="text-sm font-medium hover:text-primary transition-colors">
          {{ $t('nav.about') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/contacto')" class="text-sm font-medium hover:text-primary transition-colors">
          {{ $t('nav.contact') }}
        </NuxtLink>
        
        <div class="mt-8 border-t pt-4">
          <p class="text-xs text-muted-foreground mb-2">{{ $t('contact.form.language') }}</p>
          <LanguageSwitcher />
        </div>
      </div>
    </SheetContent>
  </Sheet>
</template>

<script setup lang="ts">
import { Menu } from 'lucide-vue-next'
import LanguageSwitcher from './LanguageSwitcher.vue'
const localePath = useLocalePath()
</script>
