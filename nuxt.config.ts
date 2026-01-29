export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxtjs/i18n', '@nuxtjs/tailwindcss', '@vueuse/motion/nuxt', '@vueuse/nuxt', 'nuxt-studio'],

  // Components
  components: [
    {
      path: '~/components/ui',
      extensions: ['.vue'],
      pathPrefix: false
    },
    {
      path: '~/components',
      extensions: ['.vue'],
      pathPrefix: false
    }
  ],

  // Content v3 (configured in content.config.ts)
  content: {},
  studio: {
    route: '/admin',
    repository: {
      provider: 'github',
      owner: 'xcalsina', // TODO: CHANGE THIS
      repo: 'eol-systems-web', // TODO: CHANGE THIS
      branch: 'main'
    }
  },
  // Internacionalización
  i18n: {
    locales: [
      { code: 'ca', iso: 'ca-ES', file: 'ca.json', name: 'Català' },
      { code: 'es', iso: 'es-ES', file: 'es.json', name: 'Español' },
      { code: 'en', iso: 'en-US', file: 'en.json', name: 'English' }
    ],
    defaultLocale: 'es',
    strategy: 'prefix_except_default', // /es/proyectos, /ca/projectes, /en/projects
    langDir: 'locales',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  },

  // SEO
  app: {
    head: {
      htmlAttrs: {
        lang: 'es'
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'EOL System - Soluciones de Software Industrial',
      meta: [
        { name: 'description', content: 'Desarrollo de software industrial a medida. Expertos en Modbus, OPC-UA, MQTT y sistemas de notificación críticos.' },
        { name: 'keywords', content: 'software industrial, Modbus, OPC-UA, MQTT, notificaciones industriales, IoT industrial' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'EOL System' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  // Tailwind
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    configPath: 'tailwind.config.js'
  },

  // Build
  nitro: {
    prerender: {
      crawlLinks: true
    }
  },

  // Development
  devtools: { enabled: true },

  compatibilityDate: '2025-01-28'
})