import { computed, nextTick, ref, unref, watch } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const flushPromises = () => new Promise((resolve) => setTimeout(resolve, 0))

const buildProductResponse = () => ({
  product: {
    id: 'gid://shopify/Product/1',
    handle: 'smuzhka-black',
    title: 'Комплект постільної білизни Смужка',
    description: 'Опис товару',
    vendor: 'Solmio',
    productType: 'Постільна білизна',
    availableForSale: true,
    tags: [],
    collections: [
      { handle: 'postilna-bilyzna', title: 'Постільна білизна' }
    ],
    colorOptions: ['Чорний', 'Бежевий'],
    sizeOptions: ['Півтораспальний', 'Двоспальний'],
    options: [
      { name: 'Колір', values: ['Чорний', 'Бежевий'] },
      { name: 'Розмір', values: ['Півтораспальний', 'Двоспальний'] }
    ],
    price: { amount: '540', currencyCode: 'UAH' },
    compareAtPrice: null,
    image: { url: 'https://cdn.example.com/black-main.jpg', altText: 'Black main' },
    images: [
      { url: 'https://cdn.example.com/black-main.jpg', altText: 'Black main' },
      { url: 'https://cdn.example.com/beige-main.jpg', altText: 'Beige main' },
      { url: 'https://cdn.example.com/lifestyle.jpg', altText: 'Lifestyle' }
    ],
    variants: [
      {
        id: 'gid://shopify/ProductVariant/black',
        availableForSale: true,
        image: { url: 'https://cdn.example.com/black-main.jpg', altText: 'Black main' },
        price: { amount: '540', currencyCode: 'UAH' },
        compareAtPrice: null,
        selectedOptions: [
          { name: 'Колір', value: 'Чорний' },
          { name: 'Розмір', value: 'Півтораспальний' }
        ]
      },
      {
        id: 'gid://shopify/ProductVariant/beige',
        availableForSale: true,
        image: { url: 'https://cdn.example.com/beige-main.jpg', altText: 'Beige main' },
        price: { amount: '560', currencyCode: 'UAH' },
        compareAtPrice: null,
        selectedOptions: [
          { name: 'Колір', value: 'Бежевий' },
          { name: 'Розмір', value: 'Двоспальний' }
        ]
      }
    ],
    seo: {
      title: 'PDP title',
      description: 'PDP description'
    }
  }
})

describe('useProductDetailPage', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.doMock('~/utils/product-card', async () => await import('../../app/utils/product-card.js'))
    vi.doMock('~/utils/product-variants', async () => await import('../../app/utils/product-variants.js'))
    vi.doMock('~/composables/useRecentlyViewedProducts', () => ({
      useRecentlyViewedProducts: () => ({
        hydrate: vi.fn(),
        trackProduct: vi.fn(),
        getRecentProducts: vi.fn(() => [])
      })
    }))
    vi.stubGlobal('ref', ref)
    vi.stubGlobal('computed', computed)
    vi.stubGlobal('unref', unref)
    vi.stubGlobal('watch', watch)
    vi.stubGlobal('onMounted', (fn) => fn())
    vi.stubGlobal('onBeforeUnmount', vi.fn())
    vi.stubGlobal('useRuntimeConfig', () => ({
      public: { siteUrl: 'https://example.com' }
    }))
    vi.stubGlobal('useCartDrawer', () => ({
      addItem: vi.fn(),
      openDrawer: vi.fn(),
      subtotalAmount: ref(0)
    }))
    vi.stubGlobal('useSeoMeta', vi.fn())
    vi.stubGlobal('useHead', vi.fn())
    vi.stubGlobal('$fetch', vi.fn(async (url) => {
      if (String(url).startsWith('/api/shopify/product/')) {
        return buildProductResponse()
      }

      if (url === '/api/shopify/home-products') {
        return { products: [] }
      }

      return {}
    }))
    vi.stubGlobal('useAsyncData', (_key, handler) => {
      const data = ref()
      const pending = ref(true)
      const error = ref(null)

      Promise.resolve()
        .then(handler)
        .then((result) => {
          data.value = result
          pending.value = false
        })
        .catch((nextError) => {
          error.value = nextError
          pending.value = false
        })

      return {
        data,
        pending,
        error,
        refresh: async () => {
          data.value = await handler()
          pending.value = false
        }
      }
    })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('keeps PDP gallery image synced with selected color after manual thumbnail selection', async () => {
    const { useProductDetailPage } = await import('../../app/composables/useProductDetailPage.js')

    const locale = ref('uk')
    const t = (key) => {
      if (key === 'cartDrawer.shipping.threshold') {
        return '800'
      }

      return key
    }
    const tm = () => ({})
    const rt = (value) => value

    const page = useProductDetailPage({
      handle: ref('smuzhka-black'),
      t,
      tm,
      rt,
      locale
    })

    // Confirm composable is synchronous (no await contract required).
    expect(typeof page?.then).toBe('undefined')

    await flushPromises()
    await nextTick()

    expect(page.galleryImages.value[0]?.url).toBe('https://cdn.example.com/black-main.jpg')

    // Simulate manual thumbnail click to a non-variant image.
    page.setActiveImageIndex(2)
    expect(page.selectedImage.value?.url).toBe('https://cdn.example.com/lifestyle.jpg')

    // Switch color and ensure main image snaps to selected variant image.
    page.setColor('Бежевий')
    await nextTick()

    expect(page.selectedOptions.value.color).toBe('Бежевий')
    expect(page.galleryImages.value[0]?.url).toBe('https://cdn.example.com/beige-main.jpg')
    expect(page.selectedImage.value?.url).toBe('https://cdn.example.com/beige-main.jpg')
  })
})
