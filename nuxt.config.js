const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://solmio.local'
const shopifyStorefrontToken =
  process.env.NUXT_SHOPIFY_STOREFRONT_TOKEN || process.env.SHOPIFY_STOREFRONT_TOKEN || ''
const shopifyApiVersion =
  process.env.NUXT_SHOPIFY_API_VERSION || process.env.SHOPIFY_API_VERSION || '2025-01'
const novaPoshtaApiKey =
  process.env.NUXT_NOVA_POSHTA_API_KEY || process.env.NOVA_POSHTA_API_KEY || ''
const ukrposhtaBearerToken =
  process.env.NUXT_UKRPOSHTA_BEARER_TOKEN || process.env.UKRPOSHTA_BEARER_TOKEN || ''
const telegramBotToken =
  process.env.NUXT_TELEGRAM_BOT_TOKEN || process.env.NUXT_PUBLIC_TELEGRAM_BOT_TOKEN || ''
const telegramChatId =
  process.env.NUXT_TELEGRAM_CHAT_ID || process.env.NUXT_PUBLIC_TELEGRAM_CHAT_ID || ''
const shopifyDeliveryPageHandle =
  process.env.NUXT_SHOPIFY_DELIVERY_PAGE_HANDLE || process.env.SHOPIFY_DELIVERY_PAGE_HANDLE || ''
const shopifyReturnsPageHandle =
  process.env.NUXT_SHOPIFY_RETURNS_PAGE_HANDLE || process.env.SHOPIFY_RETURNS_PAGE_HANDLE || ''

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
    shopifyDeliveryPageHandle,
    shopifyReturnsPageHandle,
    novaPoshtaApiKey,
    ukrposhtaBearerToken,
    telegramBotToken,
    telegramChatId,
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
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon.svg'
        },
        {
          rel: 'alternate icon',
          type: 'image/x-icon',
          href: '/favicon.ico'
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
