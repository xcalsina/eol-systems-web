<template>
  <footer class="border-t bg-muted/50">
    <div class="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
      <div class="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
        <p class="text-center text-sm leading-loose text-muted-foreground md:text-left">
          {{ $t('footer.description') }}
        </p>
      </div>
      <div class="flex flex-col items-center gap-4 text-sm text-muted-foreground md:flex-row">
        <span>{{ $t('footer.copyright') }}</span>
        <div class="flex gap-4">
          <NuxtLink to="/legal" class="hover:underline">{{ $t('footer.legal') }}</NuxtLink>
          <NuxtLink to="/privacy" class="hover:underline">{{ $t('footer.privacy') }}</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
