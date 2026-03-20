import { computed, watch } from 'vue'

const CART_STORAGE_KEY = 'solmio-cart-drawer-state'

const canUseStorage = () => typeof localStorage !== 'undefined'

const createCartItemFromProduct = (product) => {
  const color = product?.selectedColor || (Array.isArray(product?.colorOptions) ? product.colorOptions[0] || '' : '')
  const size = product?.selectedSize || (Array.isArray(product?.sizeOptions) ? product.sizeOptions[0] || '' : '')
  const metaParts = [color, size].filter(Boolean)
  const quantity = Math.max(Number(product?.quantity || 1), 1)

  return {
    id: product.cartItemId || product.variantId || product.id,
    variantId: product.variantId || product.cartItemId || '',
    handle: product.handle,
    href: `/product/${product.handle}`,
    title: product.title,
    meta: metaParts.join(' · '),
    note: '',
    image: product.image || product.images?.[0] || null,
    mediaColor: product.mediaColor || '',
    price: product.price || null,
    compareAtPrice: product.compareAtPrice || null,
    quantity
  }
}

const normalizeStoredCartItems = (items = []) => {
  return Array.isArray(items)
    ? items
        .filter((item) => item?.id && item?.handle && item?.title)
        .map((item) => ({
          id: item.id,
          variantId: item.variantId || (String(item.id || '').includes('ProductVariant') ? item.id : ''),
          handle: item.handle,
          href: item.href || `/product/${item.handle}`,
          title: item.title,
          meta: item.meta || '',
          note: item.note || '',
          image: item.image || null,
          mediaColor: item.mediaColor || '',
          price: item.price || null,
          compareAtPrice: item.compareAtPrice || null,
          quantity: Math.max(Number(item.quantity || 1), 1)
        }))
    : []
}

const normalizeStoredDiscount = (discount) => {
  if (!discount?.code || !discount?.currencyCode) {
    return null
  }

  return {
    code: String(discount.code).trim(),
    amount: String(discount.amount || '0'),
    subtotalAmount: String(discount.subtotalAmount || '0'),
    totalAmount: String(discount.totalAmount || '0'),
    currencyCode: String(discount.currencyCode)
  }
}

const normalizeStoredCartState = (value) => {
  if (Array.isArray(value)) {
    return {
      items: normalizeStoredCartItems(value),
      discountCode: '',
      appliedDiscount: null
    }
  }

  return {
    items: normalizeStoredCartItems(value?.items || []),
    discountCode: String(value?.discountCode || '').trim(),
    appliedDiscount: normalizeStoredDiscount(value?.appliedDiscount)
  }
}

const buildCartLinesPayload = (items = []) => {
  return items
    .filter((item) => (item?.variantId || item?.id) && Number(item?.quantity) > 0)
    .map((item) => ({
      merchandiseId: item.variantId || item.id,
      quantity: Number(item.quantity)
    }))
}

export function useCartDrawer() {
  const isOpen = useState('cart-drawer-open', () => false)
  const items = useState('cart-drawer-items', () => [])
  const discountCode = useState('cart-drawer-discount-code', () => '')
  const appliedDiscount = useState('cart-drawer-applied-discount', () => null)
  const discountError = useState('cart-drawer-discount-error', () => '')
  const isApplyingDiscount = useState('cart-drawer-discount-loading', () => false)
  const hasHydrated = useState('cart-drawer-items-hydrated', () => false)

  const hydrate = () => {
    if (!canUseStorage() || hasHydrated.value) {
      return
    }

    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      const normalized = normalizeStoredCartState(parsed)
      items.value = normalized.items
      discountCode.value = normalized.discountCode
      appliedDiscount.value = normalized.appliedDiscount
    } catch {
      items.value = []
      discountCode.value = ''
      appliedDiscount.value = null
    }

    hasHydrated.value = true
  }

  const persist = () => {
    if (!canUseStorage()) {
      return
    }

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({
      items: items.value,
      discountCode: discountCode.value,
      appliedDiscount: appliedDiscount.value
    }))
  }

  hydrate()

  const itemCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const subtotalAmount = computed(() => {
    return items.value.reduce((sum, item) => {
      const amount = Number(item.price?.amount || 0)
      return sum + (amount * item.quantity)
    }, 0)
  })

  const discountAmount = computed(() => {
    return Number(appliedDiscount.value?.amount || 0)
  })

  const totalAmount = computed(() => {
    if (appliedDiscount.value?.totalAmount) {
      return Number(appliedDiscount.value.totalAmount || subtotalAmount.value)
    }

    return Math.max(subtotalAmount.value - discountAmount.value, 0)
  })

  const openDrawer = () => {
    isOpen.value = true
  }

  const closeDrawer = () => {
    isOpen.value = false
  }

  const toggleDrawer = () => {
    isOpen.value = !isOpen.value
  }

  const clearDiscountCode = () => {
    discountCode.value = ''
    appliedDiscount.value = null
    discountError.value = ''
    persist()
  }

  const syncDiscountCode = async (code, { silent = false } = {}) => {
    const trimmedCode = String(code || '').trim()

    if (!trimmedCode) {
      clearDiscountCode()
      return { success: true, cleared: true }
    }

    if (!items.value.length) {
      if (!silent) {
        discountError.value = ''
      }
      clearDiscountCode()
      return { success: false }
    }

    const lines = buildCartLinesPayload(items.value)

    if (!lines.length || lines.some((line) => !String(line.merchandiseId).includes('ProductVariant'))) {
      appliedDiscount.value = null
      discountCode.value = trimmedCode
      discountError.value = 'Щоб застосувати промокод, оновіть товари в кошику: видаліть їх і додайте ще раз.'
      persist()
      return { success: false, invalidLines: true }
    }

    if (typeof $fetch !== 'function') {
      return { success: false }
    }

    isApplyingDiscount.value = true

    try {
      const response = await $fetch('/api/shopify/cart/discount-preview', {
        method: 'POST',
        body: {
          lines,
          discountCode: trimmedCode
        }
      })

      if (!response?.applicable) {
        appliedDiscount.value = null
        discountCode.value = trimmedCode
        discountError.value = response?.message || 'Discount code could not be applied'
        persist()
        return { success: false }
      }

      discountCode.value = response.code || trimmedCode
      discountError.value = ''
      appliedDiscount.value = {
        code: response.code || trimmedCode,
        amount: String(response.discountAmount || '0'),
        subtotalAmount: String(response.subtotalAmount || subtotalAmount.value),
        totalAmount: String(response.totalAmount || subtotalAmount.value),
        currencyCode: response.currencyCode || items.value[0]?.price?.currencyCode || 'UAH'
      }
      persist()

      return { success: true }
    } catch {
      if (!silent) {
        discountError.value = 'Discount code could not be applied'
      }
      appliedDiscount.value = null
      persist()
      return { success: false }
    } finally {
      isApplyingDiscount.value = false
    }
  }

  const applyDiscountCode = async (code) => {
    return syncDiscountCode(code)
  }

  const addItem = (product) => {
    if (!product?.id || !product?.handle || !product?.title) {
      return
    }

    const existingItem = items.value.find((item) => item.id === product.id)
    const nextQuantity = Math.max(Number(product?.quantity || 1), 1)

    if (existingItem) {
      existingItem.quantity += nextQuantity
    } else {
      items.value = [...items.value, createCartItemFromProduct(product)]
    }

    persist()
    openDrawer()
  }

  const increaseQuantity = (itemId) => {
    items.value = items.value.map((item) => {
      if (item.id !== itemId) {
        return item
      }

      return {
        ...item,
        quantity: item.quantity + 1
      }
    })
    persist()
  }

  const decreaseQuantity = (itemId) => {
    items.value = items.value
      .map((item) => {
        if (item.id !== itemId) {
          return item
        }

        return {
          ...item,
          quantity: item.quantity - 1
        }
      })
      .filter((item) => item.quantity > 0)
    persist()
  }

  const removeItem = (itemId) => {
    items.value = items.value.filter((item) => item.id !== itemId)
    persist()
  }

  const clearItems = () => {
    items.value = []
    clearDiscountCode()
    persist()
  }

  watch(
    items,
    async (nextItems, previousItems) => {
      if (!hasHydrated.value) {
        return
      }

      if (!nextItems.length) {
        clearDiscountCode()
        return
      }

      if (!discountCode.value) {
        persist()
        return
      }

      if (JSON.stringify(nextItems) === JSON.stringify(previousItems || [])) {
        return
      }

      await syncDiscountCode(discountCode.value, { silent: true })
    },
    { deep: true }
  )

  return {
    isOpen,
    items,
    hydrate,
    hasHydrated,
    itemCount,
    subtotalAmount,
    discountCode,
    appliedDiscount,
    discountError,
    isApplyingDiscount,
    discountAmount,
    totalAmount,
    openDrawer,
    closeDrawer,
    toggleDrawer,
    addItem,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearItems,
    applyDiscountCode,
    clearDiscountCode
  }
}
