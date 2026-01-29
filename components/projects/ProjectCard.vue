<template>
  <Card class="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col group">
    <div class="relative h-48 overflow-hidden bg-muted">
      <!-- Image Placeholder or Real Image -->
      <img 
        v-if="project.image" 
        :src="project.image" 
        :alt="project.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div v-else class="w-full h-full flex items-center justify-center bg-secondary/10 text-secondary">
        <span class="text-4xl font-bold">{{ project.title.charAt(0) }}</span>
      </div>
      
      <div class="absolute top-2 right-2">
        <Badge variant="secondary" class="shadow-sm">{{ project.sector }}</Badge>
      </div>
    </div>
    
    <CardHeader>
      <div class="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{{ project.client }}</div>
      <CardTitle class="text-xl group-hover:text-primary transition-colors">
        <NuxtLink :to="localePath(`/proyectos/${project.slug}`)">
          {{ project.title }}
        </NuxtLink>
      </CardTitle>
    </CardHeader>
    
    <CardContent class="flex-grow">
      <div class="flex flex-wrap gap-2">
        <TechBadge 
          v-for="tech in project.technologies.slice(0, 3)" 
          :key="tech"
          :tech="tech"
        />
        <div v-if="project.technologies.length > 3" class="text-xs px-2 py-1 text-muted-foreground">
          +{{ project.technologies.length - 3 }}
        </div>
      </div>
    </CardContent>
    
    <CardFooter class="border-t bg-muted/20 p-4">
      <Button variant="ghost" class="w-full group/btn" as-child>
        <NuxtLink :to="localePath(`/proyectos/${project.slug}`)">
          {{ $t('home.hero.cta_primary') }} 
          <ArrowRight class="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </NuxtLink>
      </Button>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
const localePath = useLocalePath()

defineProps<{
  project: any // Type this properly if possible, e.g. ParsedContent
}>()
</script>
