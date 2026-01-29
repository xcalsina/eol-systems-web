<template>
  <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
    <!-- Frontend -->
    <Card>
      <CardHeader>
        <CardTitle>Frontend & Web</CardTitle>
      </CardHeader>
      <CardContent>
        <div class="flex flex-wrap gap-2">
          <Badge v-for="tech in frontend" :key="tech" variant="secondary">{{ tech }}</Badge>
        </div>
      </CardContent>
    </Card>

    <!-- Backend -->
    <Card>
      <CardHeader>
        <CardTitle>Backend & Cloud</CardTitle>
      </CardHeader>
      <CardContent>
        <div class="flex flex-wrap gap-2">
          <Badge v-for="tech in backend" :key="tech" variant="secondary">{{ tech }}</Badge>
        </div>
      </CardContent>
    </Card>

    <!-- Industrial -->
    <Card>
      <CardHeader>
        <CardTitle>Industrial & IoT</CardTitle>
      </CardHeader>
      <CardContent>
        <div class="flex flex-wrap gap-2">
          <Badge v-for="tech in industrial" :key="tech" variant="secondary">{{ tech }}</Badge>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
const frontend = ['Vue.js 3', 'Nuxt 3', 'Tailwind CSS', 'TypeScript', 'shadcn-vue', 'Vite']
const backend = ['Python (AsyncIO)', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker']
const industrial = ['Modbus TCP/RTU', 'OPC-UA', 'MQTT', 'InfluxDB', 'Grafana', 'Raspberry Pi']
</script>
