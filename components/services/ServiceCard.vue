<template>
  <Card :class="['h-full flex flex-col transition-all duration-300 hover:shadow-lg border-2', variantClasses]">
    <CardHeader>
      <div :class="['w-14 h-14 rounded-lg flex items-center justify-center mb-4 transition-colors', iconBgClass]">
        <!-- Dynamic icon using component :is or Lucide name mapping -->
        <component :is="iconComponent" :class="['w-7 h-7', iconColorClass]" />
      </div>
      <CardTitle class="text-xl">{{ service.title }}</CardTitle>
    </CardHeader>
    <CardContent class="flex-grow">
      <CardDescription class="text-base mb-6">
        {{ service.description }}
      </CardDescription>
      
      <ul class="space-y-2">
        <li v-for="feature in service.features" :key="feature" class="flex items-start text-sm text-muted-foreground">
          <Check class="w-4 h-4 mr-2 text-accent-500 mt-0.5 flex-shrink-0" />
          {{ feature }}
        </li>
      </ul>
    </CardContent>
    <CardFooter class="mt-auto pt-6">
      <Button variant="ghost" class="w-full group" as-child>
        <NuxtLink :to="localePath(`/servicios/${service.slug}`)">
          {{ $t('home.services.view_all') }} <!-- Reusing "View all" or specific CTA -->
          <ArrowRight class="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </NuxtLink>
      </Button>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
import { Check, ArrowRight, Search, Code, Bell, Network, Headphones } from 'lucide-vue-next'
const localePath = useLocalePath()

const props = defineProps<{
  service: any
  variant?: 'default' | 'secondary' | 'accent' | 'warning'
}>()

const iconMap: Record<string, any> = {
  'lucide:search': Search,
  'lucide:code': Code,
  'lucide:bell': Bell,
  'lucide:network': Network,
  'lucide:headphones': Headphones
}

const iconComponent = computed(() => {
  return iconMap[props.service.icon] || Search
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'secondary': return 'hover:border-secondary-500'
    case 'accent': return 'hover:border-accent-500'
    case 'warning': return 'hover:border-warning-500'
    default: return 'hover:border-primary-500'
  }
})

const iconBgClass = computed(() => {
  switch (props.variant) {
    case 'secondary': return 'bg-secondary-100 group-hover:bg-secondary-500' // context group-hover needs 'group' on card
    case 'accent': return 'bg-accent-100'
    case 'warning': return 'bg-warning-100'
    default: return 'bg-primary-100'
  }
})

const iconColorClass = computed(() => {
  switch (props.variant) {
    case 'secondary': return 'text-secondary-600'
    case 'accent': return 'text-accent-600'
    case 'warning': return 'text-warning-600'
    default: return 'text-primary-600'
  }
})
</script>
