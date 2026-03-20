import { computed, ref, watch } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('useHomePageStorefront', () => {
  const states = new Map()

  beforeEach(() => {
    vi.resetModules()
    vi.stubGlobal('computed', computed)
    vi.stubGlobal('watch', watch)
    vi.stubGlobal('useState', (key, init) => {
      if (!states.has(key)) {
        states.set(key, ref(init()))
      }

      return states.get(key)
    })
    vi.stubGlobal('$fetch', vi.fn(async (url, options = {}) => {
      if (url === '/api/shopify/home-category-collections') {
        return {
          collections: [
            {
              handle: 'women',
              title: 'Жіночі парфуми',
              description: 'Добірка ароматів',
              productsCount: 23,
              image: { url: 'https://cdn.example.com/women.jpg', altText: 'Women' }
            }
          ]
        }
      }

      if (url === '/api/shopify/home-products' && options.query?.collectionHandle === 'postilna-bilyzna') {
        return {
          products: [
            { id: 'product-1', handle: 'stripe-black', title: 'Смужка чорна' }
          ]
        }
      }

      return { products: [] }
    }))
  })

  afterEach(() => {
    states.clear()
    vi.unstubAllGlobals()
  })

  it('enriches category rails and featured product sections from Shopify responses', async () => {
    const { useHomePageStorefront } = await import('../../app/composables/useHomePageStorefront.js')

    const pageContent = ref({
      categoryRails: [
        {
          id: 'rail-1',
          items: [
            { id: 'item-1', collectionHandle: 'women' },
            { id: 'item-2', collectionHandle: 'missing' }
          ]
        }
      ],
      featuredProductSections: [
        { id: 'featured-1', collectionHandle: 'postilna-bilyzna' },
        { id: 'featured-2', collectionHandle: '' }
      ]
    })

    const t = (key, params) => {
      const translations = {
        'home.featuredProducts.emptyNoCollection': 'Оберіть колекцію для секції.',
        'home.featuredProducts.loading': 'Завантаження товарів...',
        'home.featuredProducts.emptyNoProducts': `У колекції ${params?.handle} товарів немає.`
      }

      return translations[key] ?? key
    }

    const storefront = useHomePageStorefront({ pageContent, t })
    await storefront.loadHomePageStorefront()

    expect(storefront.categoryRails.value[0].items[0]).toMatchObject({
      collectionTitle: 'Жіночі парфуми',
      collectionDescription: 'Добірка ароматів',
      collectionProductsCount: 23
    })
    expect(storefront.categoryRails.value[0].items[1]).toMatchObject({
      collectionTitle: '',
      collectionProductsCount: 0
    })

    expect(storefront.featuredProductSectionsWithProducts.value[0].products).toHaveLength(1)
    expect(storefront.featuredProductSectionsWithProducts.value[0].emptyState).toBe('')
    expect(storefront.featuredProductSectionsWithProducts.value[1].emptyState).toBe('Оберіть колекцію для секції.')
  })
})
