import { ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('useRecentlyViewedProducts', () => {
  const states = new Map()
  const localStorageStore = new Map()

  beforeEach(() => {
    vi.resetModules()
    vi.stubGlobal('useState', (key, init) => {
      if (!states.has(key)) {
        states.set(key, ref(init()))
      }

      return states.get(key)
    })
    vi.stubGlobal('localStorage', {
      getItem: vi.fn((key) => localStorageStore.has(key) ? localStorageStore.get(key) : null),
      setItem: vi.fn((key, value) => {
        localStorageStore.set(key, String(value))
      }),
      removeItem: vi.fn((key) => {
        localStorageStore.delete(key)
      })
    })
  })

  afterEach(() => {
    states.clear()
    localStorageStore.clear()
    vi.unstubAllGlobals()
  })

  it('deduplicates tracked products and keeps only the latest eight items', async () => {
    const { useRecentlyViewedProducts } = await import('../../app/composables/useRecentlyViewedProducts.js')
    const recentlyViewed = useRecentlyViewedProducts()

    for (let index = 1; index <= 9; index += 1) {
      recentlyViewed.trackProduct({
        id: `product-${index}`,
        handle: `handle-${index}`,
        title: `Product ${index}`
      })
    }

    recentlyViewed.trackProduct({
      id: 'product-5',
      handle: 'handle-5',
      title: 'Product 5'
    })

    expect(recentlyViewed.items.value).toHaveLength(8)
    expect(recentlyViewed.items.value[0].handle).toBe('handle-5')
    expect(recentlyViewed.items.value.at(-1).handle).toBe('handle-2')
    expect(recentlyViewed.getRecentProducts('handle-5').some((item) => item.handle === 'handle-5')).toBe(false)
  })

  it('hydrates persisted recently viewed products after a reload-like reinitialization', async () => {
    const { useRecentlyViewedProducts } = await import('../../app/composables/useRecentlyViewedProducts.js')
    const firstInstance = useRecentlyViewedProducts()

    firstInstance.trackProduct({
      id: 'product-1',
      handle: 'linen-bedding',
      title: 'Linen Bedding'
    })

    states.clear()
    vi.resetModules()
    vi.stubGlobal('useState', (key, init) => {
      if (!states.has(key)) {
        states.set(key, ref(init()))
      }

      return states.get(key)
    })
    vi.stubGlobal('localStorage', {
      getItem: vi.fn((key) => localStorageStore.has(key) ? localStorageStore.get(key) : null),
      setItem: vi.fn((key, value) => {
        localStorageStore.set(key, String(value))
      }),
      removeItem: vi.fn((key) => {
        localStorageStore.delete(key)
      })
    })

    const { useRecentlyViewedProducts: useReloadedRecentlyViewed } = await import('../../app/composables/useRecentlyViewedProducts.js')
    const secondInstance = useReloadedRecentlyViewed()

    expect(secondInstance.items.value).toHaveLength(1)
    expect(secondInstance.items.value[0].handle).toBe('linen-bedding')
  })

  it('persists and hydrates color swatches for product rail cards', async () => {
    const { useRecentlyViewedProducts } = await import('../../app/composables/useRecentlyViewedProducts.js')
    const recentlyViewed = useRecentlyViewedProducts()

    recentlyViewed.trackProduct({
      id: 'product-2',
      handle: 'stripe-blue',
      title: 'Stripe Blue',
      colorOptions: ['Синій'],
      options: [
        {
          name: 'Колір',
          optionValues: [
            {
              name: 'Синій',
              swatch: { color: '#3f5f9a' }
            }
          ]
        }
      ]
    })

    expect(recentlyViewed.items.value[0].colorSwatches).toEqual({
      'Синій': '#3f5f9a'
    })
  })

  it('migrates old persisted items by restoring color swatches from options.swatches map', async () => {
    localStorageStore.set('solmio-recently-viewed-products', JSON.stringify([
      {
        id: 'product-legacy',
        handle: 'legacy-item',
        title: 'Legacy item',
        colorOptions: ['Блакитний'],
        options: [
          {
            name: 'Колір',
            values: ['Блакитний'],
            swatches: {
              'Блакитний': '#9AAED8'
            }
          }
        ],
        variants: []
      }
    ]))

    const { useRecentlyViewedProducts } = await import('../../app/composables/useRecentlyViewedProducts.js')
    const recentlyViewed = useRecentlyViewedProducts()

    expect(recentlyViewed.items.value[0].colorSwatches).toEqual({
      'Блакитний': '#9AAED8'
    })
  })
})
