<template>
  <div>
    <!-- Hero -->
    <section class="bg-primary-900 text-white py-20">
      <div class="container mx-auto px-4">
        <h1 class="text-5xl font-bold mb-4">{{ $t('projects.title') }}</h1>
        <p class="text-xl text-primary-100 max-w-3xl">
          {{ $t('projects.subtitle') }}
        </p>
      </div>
    </section>
    
    <!-- Filtros -->
    <section class="py-12 border-b">
      <div class="container mx-auto px-4">
        <ProjectFilters 
          :sectors="uniqueSectors"
          :technologies="uniqueTechnologies"
          v-model:sector="selectedSector"
          v-model:technology="selectedTechnology"
        />
      </div>
    </section>
    
    <!-- Grid de proyectos -->
    <section class="py-16 bg-muted/20">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard 
            v-for="project in filteredProjects"
            :key="project._path"
            :project="project"
          />
        </div>
        
        <!-- Empty state -->
        <div v-if="filteredProjects.length === 0" class="text-center py-16">
          <div class="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <SearchX class="w-8 h-8 text-muted-foreground" />
          </div>
          <p class="text-xl text-muted-foreground">
            {{ $t('projects.no_results') }}
          </p>
          <Button variant="link" @click="resetFilters" class="mt-2">
            Clear filters
          </Button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import ProjectFilters from '@/components/projects/ProjectFilters.vue'
import ProjectCard from '@/components/projects/ProjectCard.vue'
import { SearchX } from 'lucide-vue-next'

// Data
const { fetchProjects } = useProjects()
const projects = await fetchProjects()

// Filters state
const selectedSector = ref('all')
const selectedTechnology = ref('all')

// Reset
const resetFilters = () => {
  selectedSector.value = 'all'
  selectedTechnology.value = 'all'
}

// Derived
const uniqueSectors = computed(() => {
  const sectors = projects.map((p: any) => p.sector).filter(Boolean)
  return [...new Set(sectors)]
})

const uniqueTechnologies = computed(() => {
  const techs = projects.flatMap((p: any) => p.technologies || [])
  return [...new Set(techs)]
})

const filteredProjects = computed(() => {
  return projects.filter((p: any) => {
    const matchSector = selectedSector.value === 'all' || p.sector === selectedSector.value
    const matchTech = selectedTechnology.value === 'all' || (p.technologies && p.technologies.includes(selectedTechnology.value))
    return matchSector && matchTech
  })
})

useHead({
  title: 'Projects - EOL System',
  meta: [{ name: 'description', content: 'Our portfolio of industrial software projects.' }]
})
</script>
