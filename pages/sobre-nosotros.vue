<template>
  <div>
    <!-- Hero -->
    <section class="bg-primary-900 text-white py-20">
      <div class="container mx-auto px-4">
        <h1 class="text-5xl font-bold mb-4">{{ $t('about.title') }}</h1>
        <p class="text-xl text-primary-100 max-w-3xl">
          {{ $t('about.subtitle') }}
        </p>
      </div>
    </section>

    <!-- History -->
    <section class="py-16">
      <div class="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 class="text-3xl font-bold mb-6 text-primary-900">{{ $t('about.history.title') }}</h2>
          <div class="space-y-4 text-muted-foreground">
            <p>{{ $t('about.history.paragraph1') }}</p>
            <p>{{ $t('about.history.paragraph2') }}</p>
            <p>{{ $t('about.history.paragraph3') }}</p>
          </div>
        </div>
        <div class="bg-muted rounded-xl h-80 overflow-hidden relative">
          <!-- Image placeholder -->
          <div class="absolute inset-0 flex items-center justify-center text-muted-foreground bg-secondary/10">
            <span class="text-sm">Team Photo / Office</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="py-16 bg-muted/30">
      <div class="container mx-auto px-4">
        <SectionTitle 
          :title="$t('about.values.title')"
          :subtitle="$t('about.values.subtitle')"
          centered
        />
        
        <div class="grid md:grid-cols-3 gap-8 mt-12">
          <Card class="text-center border-none shadow-none bg-transparent">
            <CardHeader>
              <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users class="w-8 h-8 text-primary-600" />
              </div>
              <CardTitle>{{ $t('about.values.proximity.title') }}</CardTitle>
            </CardHeader>
            <CardContent>
              {{ $t('about.values.proximity.text') }}
            </CardContent>
          </Card>

          <Card class="text-center border-none shadow-none bg-transparent">
            <CardHeader>
              <div class="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award class="w-8 h-8 text-secondary-600" />
              </div>
              <CardTitle>{{ $t('about.values.excellence.title') }}</CardTitle>
            </CardHeader>
            <CardContent>
              {{ $t('about.values.excellence.text') }}
            </CardContent>
          </Card>

          <Card class="text-center border-none shadow-none bg-transparent">
            <CardHeader>
              <div class="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <HeartHandshake class="w-8 h-8 text-accent-600" />
              </div>
              <CardTitle>{{ $t('about.values.commitment.title') }}</CardTitle>
            </CardHeader>
            <CardContent>
              {{ $t('about.values.commitment.text') }}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import SectionTitle from '@/components/common/SectionTitle.vue'
import { Users, Award, HeartHandshake } from 'lucide-vue-next'

useHead({
  title: 'About Us - EOL System',
  meta: [{ name: 'description', content: 'Our history and values.' }]
})
</script>
