<template>
  <div class="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
    <div class="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
      <div class="w-full sm:w-48">
        <Label class="mb-2 block text-xs font-semibold text-muted-foreground uppercase">{{ $t('projects.filter_sector') }}</Label>
        <Select v-model="selectedSector" @update:modelValue="$emit('update:sector', $event)">
          <SelectTrigger>
            <SelectValue :placeholder="$t('projects.all_sectors')" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{{ $t('projects.all_sectors') }}</SelectItem>
            <SelectItem v-for="sector in sectors" :key="sector" :value="sector">
              {{ sector }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div class="w-full sm:w-48">
        <Label class="mb-2 block text-xs font-semibold text-muted-foreground uppercase">{{ $t('projects.filter_technology') }}</Label>
        <Select v-model="selectedTechnology" @update:modelValue="$emit('update:technology', $event)">
          <SelectTrigger>
            <SelectValue :placeholder="$t('projects.all_technologies')" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{{ $t('projects.all_technologies') }}</SelectItem>
            <SelectItem v-for="tech in technologies" :key="tech" :value="tech">
              {{ tech }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
    
    <!-- Maybe a search input later -->
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  sectors: string[]
  technologies: string[]
  sector: string
  technology: string
}>()

const emit = defineEmits(['update:sector', 'update:technology'])

const selectedSector = ref(props.sector)
const selectedTechnology = ref(props.technology)

watch(() => props.sector, (val) => selectedSector.value = val)
watch(() => props.technology, (val) => selectedTechnology.value = val)
</script>
