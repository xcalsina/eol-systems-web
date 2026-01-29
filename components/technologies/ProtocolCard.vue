<template>
  <Card class="hover:shadow-lg transition-all duration-300 border-l-4 border-l-transparent hover:border-l-accent-500">
    <CardHeader>
      <div class="flex items-center gap-4 mb-2">
        <div class="p-2 bg-muted rounded-lg">
          <component :is="iconComponent" class="w-6 h-6 text-primary" />
        </div>
        <CardTitle class="text-lg">{{ title }}</CardTitle>
      </div>
      <CardDescription>{{ description }}</CardDescription>
    </CardHeader>
  </Card>
</template>

<script setup lang="ts">
import { Network, Database, Cpu, Radio } from 'lucide-vue-next'

const props = defineProps<{
  title: string
  description: string
  icon: string
}>()

const iconMap: Record<string, any> = {
  'modbus': Cpu,
  'opcua': Network,
  'mqtt': Radio,
  'snmp': Database
}

const iconComponent = computed(() => {
  return iconMap[props.icon] || Network
})
</script>
