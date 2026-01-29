<template>
  <div>
    <ProjectHero v-if="project" :project="project" />
    
    <section class="py-16" v-if="project">
      <div class="container mx-auto px-4">
        <div class="grid lg:grid-cols-3 gap-12">
          <!-- Main Content -->
          <div class="lg:col-span-2">
            <!-- Content Renderer -->
            <div class="prose prose-slate max-w-none dark:prose-invert">
              <ContentRenderer :value="project" />
            </div>
            
            <!-- Gallery -->
            <div v-if="project.gallery && project.gallery.length" class="mt-12">
              <h2 class="text-3xl font-bold mb-6">
                {{ $t('project_detail.gallery') }}
              </h2>
              <ProjectGallery :images="project.gallery" />
            </div>
          </div>
          
          <!-- Sidebar -->
          <div class="lg:col-span-1 space-y-8">
            <Card class="sticky top-24">
              <CardHeader>
                <CardTitle>{{ $t('project_detail.info') }}</CardTitle>
              </CardHeader>
              <CardContent class="space-y-4">
                <div v-if="project.client">
                  <div class="text-sm text-muted-foreground mb-1">
                    {{ $t('project_detail.client') }}
                  </div>
                  <div class="font-medium">{{ project.client }}</div>
                </div>
                
                <Separator />
                <div>
                  <div class="text-sm text-muted-foreground mb-1">
                    {{ $t('project_detail.sector') }}
                  </div>
                  <div class="font-medium">{{ project.sector }}</div>
                </div>
                
                <Separator />
                <div>
                  <div class="text-sm text-muted-foreground mb-2">
                    {{ $t('project_detail.technologies') }}
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <TechBadge 
                      v-for="tech in project.technologies"
                      :key="tech"
                      :tech="tech"
                    />
                  </div>
                </div>
                
                <div v-if="project.results">
                  <Separator class="my-4" />
                  <div class="text-sm text-muted-foreground mb-2">
                    {{ $t('project_detail.results') }}
                  </div>
                  <div class="space-y-2">
                    <div v-for="res in project.results" :key="res.metric" class="flex justify-between items-center text-sm">
                      <span class="text-muted-foreground">{{ res.metric }}</span>
                      <span class="font-bold text-accent-600">{{ res.value }}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card class="bg-secondary/5 border-secondary/20">
              <CardHeader>
                <CardTitle class="text-secondary-700">
                  {{ $t('project_detail.similar_project') }}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p class="text-sm text-secondary-600 mb-4">
                  {{ $t('project_detail.similar_text') }}
                </p>
                <Button class="w-full bg-secondary hover:bg-secondary-600" as-child>
                  <NuxtLink :to="localePath('/contacto')">
                    {{ $t('project_detail.contact_us') }}
                  </NuxtLink>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Related Projects -->
    <section class="py-16 bg-muted/30" v-if="project">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold mb-8">
          {{ $t('project_detail.related_projects') }}
        </h2>
        <RelatedProjects :current-project="project" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import ProjectHero from '@/components/projects/ProjectHero.vue'
import ProjectGallery from '@/components/projects/ProjectGallery.vue'
import RelatedProjects from '@/components/projects/RelatedProjects.vue'
import TechBadge from '@/components/common/TechBadge.vue'

const { fetchProjectBySlug } = useProjects()
const route = useRoute()
const result = await fetchProjectBySlug(route.params.slug as string)
const project = ref(result)

const localePath = useLocalePath()

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project Not Found' })
}

useHead({
  title: project.value ? `${project.value.title} - Projects` : 'Project',
})
</script>
