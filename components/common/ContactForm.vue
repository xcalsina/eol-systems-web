<template>
  <Card v-if="!success">
    <CardHeader>
      <CardTitle>{{ $t('contact.form.title') }}</CardTitle>
      <CardDescription>{{ $t('contact.form.message') }}</CardDescription>
    </CardHeader>
    <CardContent>
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div class="grid md:grid-cols-2 gap-4">
          <div class="space-y-2">
            <Label for="name">{{ $t('contact.form.name') }}</Label>
            <Input id="name" v-model="form.name" required />
          </div>
          <div class="space-y-2">
            <Label for="email">{{ $t('contact.form.email') }}</Label>
            <Input id="email" type="email" v-model="form.email" required />
          </div>
        </div>

        <div class="space-y-2">
          <Label for="subject">{{ $t('contact.form.project_type') }}</Label>
          <Select v-model="form.type">
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="notification">{{ $t('contact.form.project_types.notification') }}</SelectItem>
              <SelectItem value="production">{{ $t('contact.form.project_types.production') }}</SelectItem>
              <SelectItem value="integration">{{ $t('contact.form.project_types.integration') }}</SelectItem>
              <SelectItem value="other">{{ $t('contact.form.project_types.other') }}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div class="space-y-2">
          <Label for="message">{{ $t('contact.form.message') }}</Label>
          <Textarea id="message" v-model="form.message" class="min-h-[100px]" required />
        </div>

        <Button type="submit" class="w-full" :disabled="loading">
          {{ loading ? $t('contact.form.sending') : $t('contact.form.submit') }}
        </Button>
      </form>
    </CardContent>
  </Card>
  
  <Card v-else class="bg-accent-50 border-accent-200">
    <CardContent class="pt-6 text-center">
      <div class="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Check class="w-8 h-8 text-accent-600" />
      </div>
      <h3 class="text-xl font-bold text-accent-900 mb-2">{{ $t('contact.form.success') }}</h3>
      <Button variant="outline" @click="success = false">Send another</Button>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { Check } from 'lucide-vue-next'
const { loading, success, submitForm } = useContactForm()

const form = reactive({
  name: '',
  email: '',
  type: 'notification',
  message: ''
})

const handleSubmit = () => {
  submitForm(form)
}
</script>
