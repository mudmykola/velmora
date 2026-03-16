import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'

describe('useCartDrawer', () => {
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
    vi.stubGlobal('$fetch', vi.fn())
  })

  afterEach(() => {
    states.clear()
    localStorageStore.clear()
    vi.unstubAllGlobals()
  })

  it('opens, closes, toggles, and manages line items in shared drawer state', async () => {
    const { useCartDrawer } = await import('../../app/composables/useCartDrawer.js')
    const drawer = useCartDrawer()

    expect(drawer.isOpen.value).toBe(false)
    expect(drawer.itemCount.value).toBe(0)

    drawer.openDrawer()
    expect(drawer.isOpen.value).toBe(true)

    drawer.toggleDrawer()
    expect(drawer.isOpen.value).toBe(false)

    drawer.closeDrawer()
    expect(drawer.isOpen.value).toBe(false)

    drawer.addItem({
      id: 'product-1',
      handle: 'linen-bedding',
      title: 'Linen Bedding',
      images: [{ url: 'https://cdn.example.com/product.jpg', altText: 'Linen Bedding' }],
      colorOptions: ['Sand'],
      sizeOptions: ['Queen'],
      price: {
        amount: '4200',
        currencyCode: 'UAH'
      },
      compareAtPrice: {
        amount: '4800',
        currencyCode: 'UAH'
      },
      quantity: 2
    })

    expect(drawer.items.value).toHaveLength(1)
    expect(drawer.items.value[0].quantity).toBe(2)
    expect(drawer.itemCount.value).toBe(2)
    expect(drawer.subtotalAmount.value).toBe(8400)
    expect(drawer.isOpen.value).toBe(true)

    drawer.addItem({
      id: 'product-1',
      handle: 'linen-bedding',
      title: 'Linen Bedding',
      price: {
        amount: '4200',
        currencyCode: 'UAH'
      }
    })

    expect(drawer.items.value[0].quantity).toBe(3)
    expect(drawer.itemCount.value).toBe(3)
    expect(drawer.subtotalAmount.value).toBe(12600)

    drawer.decreaseQuantity('product-1')
    expect(drawer.items.value[0].quantity).toBe(2)
    expect(drawer.itemCount.value).toBe(2)
    expect(drawer.subtotalAmount.value).toBe(8400)

    drawer.increaseQuantity('product-1')
    expect(drawer.items.value[0].quantity).toBe(3)
    expect(drawer.itemCount.value).toBe(3)
    expect(drawer.subtotalAmount.value).toBe(12600)

    drawer.removeItem('product-1')
    expect(drawer.items.value).toHaveLength(0)
    expect(drawer.itemCount.value).toBe(0)
    expect(drawer.subtotalAmount.value).toBe(0)
  })

  it('hydrates persisted cart items after a reload-like reinitialization', async () => {
    const { useCartDrawer } = await import('../../app/composables/useCartDrawer.js')

    const firstDrawer = useCartDrawer()
    firstDrawer.addItem({
      id: 'product-2',
      handle: 'striped-bedding',
      title: 'Striped Bedding',
      price: {
        amount: '3200',
        currencyCode: 'UAH'
      },
      quantity: 2
    })

    expect(firstDrawer.itemCount.value).toBe(2)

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
    vi.stubGlobal('$fetch', vi.fn())

    const { useCartDrawer: useReloadedCartDrawer } = await import('../../app/composables/useCartDrawer.js')
    const reloadedDrawer = useReloadedCartDrawer()

    expect(reloadedDrawer.items.value).toHaveLength(1)
    expect(reloadedDrawer.items.value[0].title).toBe('Striped Bedding')
    expect(reloadedDrawer.items.value[0].quantity).toBe(2)
    expect(reloadedDrawer.itemCount.value).toBe(2)
  })

  it('applies a promo code through the Shopify preview endpoint and updates totals', async () => {
    globalThis.$fetch.mockResolvedValue({
      applicable: true,
      code: 'SPRING10',
      discountAmount: '200',
      subtotalAmount: '3200',
      totalAmount: '3000',
      currencyCode: 'UAH'
    })

    const { useCartDrawer } = await import('../../app/composables/useCartDrawer.js')
    const drawer = useCartDrawer()

    drawer.addItem({
      id: 'gid://shopify/ProductVariant/42',
      handle: 'striped-bedding',
      title: 'Striped Bedding',
      price: {
        amount: '3200',
        currencyCode: 'UAH'
      }
    })

    const result = await drawer.applyDiscountCode('SPRING10')

    expect(result.success).toBe(true)
    expect(globalThis.$fetch).toHaveBeenCalledWith('/api/shopify/cart/discount-preview', expect.objectContaining({
      method: 'POST'
    }))
    expect(drawer.discountCode.value).toBe('SPRING10')
    expect(drawer.discountAmount.value).toBe(200)
    expect(drawer.totalAmount.value).toBe(3000)
    expect(drawer.appliedDiscount.value.code).toBe('SPRING10')
  })

  it('keeps the Shopify promo-code error message so minimum-purchase rules can be shown directly', async () => {
    globalThis.$fetch.mockResolvedValue({
      applicable: false,
      code: 'SAVE20',
      message: 'Minimum purchase amount of ₴800 is required to use this code.'
    })

    const { useCartDrawer } = await import('../../app/composables/useCartDrawer.js')
    const drawer = useCartDrawer()

    drawer.addItem({
      id: 'gid://shopify/ProductVariant/99',
      handle: 'bath-towel',
      title: 'Bath Towel',
      price: {
        amount: '500',
        currencyCode: 'UAH'
      }
    })

    const result = await drawer.applyDiscountCode('SAVE20')

    expect(result.success).toBe(false)
    expect(drawer.discountError.value).toBe('Minimum purchase amount of ₴800 is required to use this code.')
    expect(drawer.appliedDiscount.value).toBe(null)
  })

  it('asks to re-add items when the cart contains old non-variant line ids', async () => {
    const { useCartDrawer } = await import('../../app/composables/useCartDrawer.js')
    const drawer = useCartDrawer()

    drawer.addItem({
      id: 'gid://shopify/Product/123',
      handle: 'legacy-bedding',
      title: 'Legacy Bedding',
      price: {
        amount: '1200',
        currencyCode: 'UAH'
      }
    })

    const result = await drawer.applyDiscountCode('SAVE20')

    expect(result.success).toBe(false)
    expect(result.invalidLines).toBe(true)
    expect(drawer.discountError.value).toBe('Щоб застосувати промокод, оновіть товари в кошику: видаліть їх і додайте ще раз.')
  })
})
