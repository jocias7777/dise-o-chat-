export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  ssr: false,
  devtools: { enabled: false },
  devServer: { port: 3055 },
  css: [
    '@fontsource-variable/inter/opsz.css',
    '@fontsource-variable/jetbrains-mono/index.css',
    '~/assets/tokens.css',
    '~/assets/main.css',
  ],
  app: {
    head: {
      title: 'Chat',
      htmlAttrs: { lang: 'es' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
  typescript: { strict: true },
})
