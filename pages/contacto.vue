<template>
  <div>
    <!-- Hero -->
    <section class="bg-primary-900 text-white py-20">
      <div class="container mx-auto px-4">
        <h1 class="text-5xl font-bold mb-4">{{ $t('contact.title') }}</h1>
        <p class="text-xl text-primary-100 max-w-3xl">
          {{ $t('contact.subtitle') }}
        </p>
      </div>
    </section>

    <!-- Content -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Info -->
          <div>
            <h2 class="text-2xl font-bold mb-8">{{ $t('contact.info.title') }}</h2>
            
            <div class="space-y-8">
              <div class="flex gap-4">
                <div class="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 class="font-semibold mb-1">{{ $t('contact.info.location') }}</h3>
                  <p class="text-muted-foreground">
                    Carrer Explotacions, 12<br>
                    08691 Monistrol de Montserrat<br>
                    Barcelona, España
                  </p>
                </div>
              </div>

              <div class="flex gap-4">
                <div class="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 class="font-semibold mb-1">{{ $t('contact.info.hours') }}</h3>
                  <p class="text-muted-foreground">
                    {{ $t('contact.info.hours_detail') }}
                  </p>
                </div>
              </div>
              
              <div class="flex gap-4">
                <div class="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 class="font-semibold mb-1">Email</h3>
                  <p class="text-muted-foreground">
                    info@eol.cat
                  </p>
                </div>
              </div>
            </div>

            <!-- Map Placeholder -->
            <div class="mt-8 h-64 bg-muted rounded-xl w-full flex items-center justify-center">
              <span class="text-muted-foreground">Map Integration (Google Maps)</span>
            </div>
          </div>

          <!-- Form -->
          <div>
             <ContactForm />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import ContactForm from '@/components/common/ContactForm.vue'
import { MapPin, Clock, Mail } from 'lucide-vue-next'

useHead({
  title: 'Contact - EOL System',
  meta: [{ name: 'description', content: 'Get in touch with us.' }]
})
</script>
