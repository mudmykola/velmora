const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://velmora.local'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
    '@nuxt/icon',
    '@nuxt/fonts'
  ],
  css: ['~/assets/scss/main.scss'],
  runtimeConfig: {
    shopifyStorefrontToken: process.env.SHOPIFY_STOREFRONT_TOKEN,
    shopifyApiVersion: process.env.SHOPIFY_API_VERSION || '2025-01',
    public: {
      siteUrl,
      siteName: 'Velmora',
      defaultLocale: 'uk',
      shopifyStoreDomain: process.env.NUXT_PUBLIC_SHOPIFY_STORE_DOMAIN || ''
    }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'uk'
      },
      titleTemplate: '%s · Velmora',
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1'
        },
        {
          name: 'theme-color',
          content: '#E7DCCF'
        },
        {
          name: 'description',
          content:
            'Velmora creates tactile home textiles that blend natural softness, modern interiors, and everyday comfort.'
        }
      ]
    }
  },
  pinia: {
    storesDirs: ['./stores/**']
  },
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    exposeConfig: true
  },
  i18n: {
    defaultLocale: 'uk',
    strategy: 'prefix_except_default',
    langDir: 'locales',
    locales: [
      { code: 'uk', name: 'Українська', language: 'uk-UA', file: 'uk.json' },
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' }
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'velmora_locale',
      redirectOn: 'root'
    },
    baseUrl: siteUrl
  },
  sitemap: {
    siteUrl,
    sources: ['/api/__sitemap__/urls']
  },
  fonts: {}
})
