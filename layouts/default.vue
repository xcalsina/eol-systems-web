<template>
  <div class="min-h-screen bg-background font-sans text-foreground flex flex-col">
    <Navbar />
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
// Nuxt auto-imports components from components/ directory if configured
// But "components/layout" might map to <LayoutNavbar /> if "pathPrefix" is true (default)
</script>
