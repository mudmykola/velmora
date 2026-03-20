const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://solmio.local'
const shopifyStorefrontToken =
  process.env.NUXT_SHOPIFY_STOREFRONT_TOKEN || process.env.SHOPIFY_STOREFRONT_TOKEN || ''
const shopifyApiVersion =
  process.env.NUXT_SHOPIFY_API_VERSION || process.env.SHOPIFY_API_VERSION || '2025-01'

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
  nitro: {
    cloudflare: {
      nodeCompat: true
    }
  },
  runtimeConfig: {
    shopifyStorefrontToken,
    shopifyApiVersion,
    public: {
      siteUrl,
      siteName: 'Solmio',
      defaultLocale: 'uk',
      shopifyStoreDomain: process.env.NUXT_PUBLIC_SHOPIFY_STORE_DOMAIN || ''
    }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'uk'
      },
      titleTemplate: '%s · Solmio',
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
            'Solmio creates calm home textiles that bring soft natural fabrics, quiet design, and everyday comfort into modern interiors.'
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
      cookieKey: 'solmio_locale',
      redirectOn: 'root'
    },
    baseUrl: siteUrl
  },
  sitemap: {
    siteUrl,
    sources: ['/api/__sitemap__/urls']
  },
  icon: {
    componentName: 'NuxtIcon',
    serverBundle: {
      collections: ['ph']
    }
  },
  fonts: {}
})
