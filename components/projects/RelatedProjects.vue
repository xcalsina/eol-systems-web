<template>
  <div class="grid md:grid-cols-3 gap-8">
    <ProjectCard 
      v-for="project in related" 
      :key="project._path"
      :project="project"
    />
  </div>
</template>

<script setup lang="ts">
import ProjectCard from './ProjectCard.vue'

const props = defineProps<{
  currentProject: any
}>()

const { fetchRelatedProjects } = useProjects()

// We need to fetch related projects
const related = await fetchRelatedProjects(props.currentProject.slug)
</script>
