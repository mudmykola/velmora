import { computed, reactive, ref, watch } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const flushPromises = () => new Promise((resolve) => setTimeout(resolve, 0))

const buildCollectionResponse = () => ({
  collection: {
    handle: 'postilna-bilyzna',
    title: 'Постільна білизна',
    description: 'Колекція для спальні',
    productsCount: 3,
    products: [
      {
        id: 'product-1',
        handle: 'smuzhka-black',
        title: 'Смужка чорна',
        availableForSale: true,
        tags: ['badge:new'],
        colorOptions: ['Чорний', 'Бежевий'],
        sizeOptions: ['Півтораспальний', 'Двоспальний'],
        sizeOptionName: 'Розмір',
        price: { amount: '540', currencyCode: 'UAH' },
        compareAtPrice: { amount: '640', currencyCode: 'UAH' },
        image: { url: 'https://cdn.example.com/black-main.jpg', altText: 'Black main' },
        images: [
          { url: 'https://cdn.example.com/black-main.jpg', altText: 'Black main' },
          { url: 'https://cdn.example.com/black-alt.jpg', altText: 'Black alt' }
        ],
        options: [
          { name: 'Колір', values: ['Чорний', 'Бежевий'] },
          { name: 'Розмір', values: ['Півтораспальний', 'Двоспальний'] }
        ],
        variants: [
          {
            id: 'gid://shopify/ProductVariant/1',
            availableForSale: true,
            image: { url: 'https://cdn.example.com/black-main.jpg', altText: 'Black main' },
            price: { amount: '540', currencyCode: 'UAH' },
            compareAtPrice: { amount: '640', currencyCode: 'UAH' },
            selectedOptions: [
              { name: 'Колір', value: 'Чорний' },
              { name: 'Розмір', value: 'Півтораспальний' }
            ]
          },
          {
            id: 'gid://shopify/ProductVariant/2',
            availableForSale: true,
            image: { url: 'https://cdn.example.com/beige-main.jpg', altText: 'Beige main' },
            price: { amount: '560', currencyCode: 'UAH' },
            compareAtPrice: null,
            selectedOptions: [
              { name: 'Колір', value: 'Бежевий' },
              { name: 'Розмір', value: 'Двоспальний' }
            ]
          }
        ]
      },
      {
        id: 'product-2',
        handle: 'smuzhka-beige',
        title: 'Смужка бежева',
        availableForSale: false,
        tags: [],
        colorOptions: ['Бежевий'],
        sizeOptions: ['Євро'],
        sizeOptionName: 'Упаковка',
        price: { amount: '740', currencyCode: 'UAH' },
        compareAtPrice: null,
        image: { url: 'https://cdn.example.com/beige.jpg', altText: 'Beige' },
        images: [{ url: 'https://cdn.example.com/beige.jpg', altText: 'Beige' }],
        options: [
          { name: 'Колір', values: ['Бежевий'] },
          { name: 'Упаковка', values: ['Євро'] }
        ],
        variants: [
          {
            id: 'gid://shopify/ProductVariant/3',
            availableForSale: false,
            image: { url: 'https://cdn.example.com/beige.jpg', altText: 'Beige' },
            price: { amount: '740', currencyCode: 'UAH' },
            compareAtPrice: null,
            selectedOptions: [
              { name: 'Колір', value: 'Бежевий' },
              { name: 'Упаковка', value: 'Євро' }
            ]
          }
        ]
      },
      {
        id: 'product-3',
        handle: 'smuzhka-white',
        title: 'Смужка біла',
        availableForSale: true,
        tags: [],
        colorOptions: ['Білий'],
        sizeOptions: ['Сімейний'],
        sizeOptionName: 'Розмір',
        price: { amount: '430', currencyCode: 'UAH' },
        compareAtPrice: null,
        image: { url: 'https://cdn.example.com/white.jpg', altText: 'White' },
        images: [{ url: 'https://cdn.example.com/white.jpg', altText: 'White' }],
        options: [
          { name: 'Колір', values: ['Білий'] },
          { name: 'Розмір', values: ['Сімейний'] }
        ],
        variants: [
          {
            id: 'gid://shopify/ProductVariant/4',
            availableForSale: true,
            image: { url: 'https://cdn.example.com/white.jpg', altText: 'White' },
            price: { amount: '430', currencyCode: 'UAH' },
            compareAtPrice: null,
            selectedOptions: [
              { name: 'Колір', value: 'Білий' },
              { name: 'Розмір', value: 'Сімейний' }
            ]
          }
        ]
      }
    ]
  }
})

describe('useCollectionDetailPage', () => {
  const addItem = vi.fn()

  beforeEach(() => {
    vi.resetModules()
    addItem.mockReset()
    vi.doMock('~/utils/product-variants', async () => await import('../../app/utils/product-variants.js'))
    vi.stubGlobal('ref', ref)
    vi.stubGlobal('computed', computed)
    vi.stubGlobal('reactive', reactive)
    vi.stubGlobal('watch', watch)
    vi.stubGlobal('useRoute', () => ({
      params: {
        slug: 'postilna-bilyzna'
      }
    }))
    vi.stubGlobal('useI18n', () => ({
      t: (key) => {
        const translations = {
          'pages.collectionDetail.filters.all': 'Усі',
          'pages.collectionDetail.filters.available': 'В наявності',
          'pages.collectionDetail.filters.sale': 'Акція',
          'pages.collectionDetail.filters.new': 'Новинка',
          'pages.collectionDetail.description': 'Опис за замовчуванням',
          'pages.collectionDetail.breadcrumbs.home': 'Головна',
          'pages.collectionDetail.breadcrumbs.collections': 'Колекції',
          'home.featuredProducts.sizesLabel': 'Розмір'
        }

        return translations[key] ?? key
      }
    }))
    vi.stubGlobal('useCartDrawer', () => ({
      addItem
    }))
    vi.stubGlobal('useSeoMeta', vi.fn())
    vi.stubGlobal('$fetch', vi.fn().mockResolvedValue(buildCollectionResponse()))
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

  it('builds dynamic filters, facets, sorting, and add-to-cart flow from the collection payload', async () => {
    const { useCollectionDetailPage } = await import('../../app/composables/useCollectionDetailPage.js')
    const page = useCollectionDetailPage()

    await flushPromises()

    expect(page.collection.value?.title).toBe('Постільна білизна')
    expect(page.filterOptions.value).toEqual([
      { key: 'all', label: 'Усі', count: 3 },
      { key: 'available', label: 'В наявності', count: 2 },
      { key: 'sale', label: 'Акція', count: 1 },
      { key: 'new', label: 'Новинка', count: 1 }
    ])
    expect(page.colorFacetOptions.value).toEqual(['Чорний', 'Бежевий', 'Білий'])
    expect(page.sizeFacetOptions.value).toEqual(['Півтораспальний', 'Двоспальний', 'Сімейний'])
    expect(page.packagingFacetOptions.value).toEqual(['Євро'])

    page.toggleFacetValue('colors', 'Чорний')
    expect(page.sortedProducts.value.map((product) => product.handle)).toEqual(['smuzhka-black'])

    page.clearFacetFilters()
    page.activeSort.value = 'price-desc'
    expect(page.sortedProducts.value.map((product) => product.handle)).toEqual(['smuzhka-beige', 'smuzhka-black', 'smuzhka-white'])

    page.setColor(page.sortedProducts.value[1], 'Бежевий')
    expect(page.getProductSelection(page.sortedProducts.value[1])).toEqual({
      color: 'Бежевий',
      size: 'Двоспальний'
    })
    expect(page.getDisplayedImage(page.sortedProducts.value[1])?.url).toBe('https://cdn.example.com/beige-main.jpg')

    page.addProductToCart(page.sortedProducts.value[1])

    expect(addItem).toHaveBeenCalledWith(expect.objectContaining({
      cartItemId: 'gid://shopify/ProductVariant/2',
      variantId: 'gid://shopify/ProductVariant/2',
      handle: 'smuzhka-black',
      selectedColor: 'Бежевий',
      selectedSize: 'Двоспальний'
    }))
  })
})
