const STORAGE_KEY = 'solmio-recently-viewed-products'
const MAX_RECENTLY_VIEWED = 8
const canUseStorage = () => typeof localStorage !== 'undefined'

const COLOR_PATTERNS = ['color', 'colour', 'shade', 'колір', 'цвет']

const buildColorSwatchesFromOptions = (product) => {
  const options = Array.isArray(product?.options) ? product.options : []
  const colorOption = options.find((option) => {
    const optionName = String(option?.name || '').toLowerCase()
    return COLOR_PATTERNS.some((pattern) => optionName.includes(pattern))
  })

  if (colorOption?.swatches && typeof colorOption.swatches === 'object') {
    const fromOptionMap = Object.entries(colorOption.swatches).reduce((acc, [name, swatch]) => {
      if (typeof name !== 'string' || !name.trim()) {
        return acc
      }

      if (typeof swatch === 'string' && swatch.trim()) {
        acc[name.trim()] = swatch.trim()
      }

      return acc
    }, {})

    if (Object.keys(fromOptionMap).length) {
      return fromOptionMap
    }
  }

  const optionValues = Array.isArray(colorOption?.optionValues) ? colorOption.optionValues : []
  const fromOptionValues = optionValues.reduce((acc, item) => {
    const name = typeof item?.name === 'string' ? item.name.trim() : ''
    const color = typeof item?.swatch?.color === 'string' ? item.swatch.color.trim() : ''

    if (name && color) {
      acc[name] = color
    }

    return acc
  }, {})

  if (Object.keys(fromOptionValues).length) {
    return fromOptionValues
  }

  const colorOptionName = String(colorOption?.name || '').trim()
  const variants = Array.isArray(product?.variants) ? product.variants : []
  const fromVariantImages = variants.reduce((acc, variant) => {
    const selectedOptions = Array.isArray(variant?.selectedOptions) ? variant.selectedOptions : []
    const colorValue = selectedOptions.find((item) => {
      const optionName = String(item?.name || '').trim().toLowerCase()

      if (colorOptionName) {
        return optionName === colorOptionName.toLowerCase()
      }

      return COLOR_PATTERNS.some((pattern) => optionName.includes(pattern))
    })?.value

    const normalizedColorValue = typeof colorValue === 'string' ? colorValue.trim() : ''
    if (!normalizedColorValue || acc[normalizedColorValue]) {
      return acc
    }

    const imageUrl = typeof variant?.image?.url === 'string' ? variant.image.url.trim() : ''
    if (imageUrl) {
      acc[normalizedColorValue] = `image:${imageUrl}`
    }

    return acc
  }, {})

  return fromVariantImages
}

const normalizeColorSwatches = (product) => {
  if (product?.colorSwatches && typeof product.colorSwatches === 'object') {
    return product.colorSwatches
  }

  return buildColorSwatchesFromOptions(product)
}

const serializeProduct = (product) => {
  if (!product?.id || !product?.handle || !product?.title) {
    return null
  }

  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    description: product.description || '',
    descriptionHtml: product.descriptionHtml || '',
    vendor: product.vendor || '',
    productType: product.productType || '',
    availableForSale: Boolean(product.availableForSale),
    image: product.image || null,
    images: Array.isArray(product.images) ? product.images : [],
    tags: Array.isArray(product.tags) ? product.tags : [],
    seo: product.seo || { title: '', description: '' },
    options: Array.isArray(product.options) ? product.options : [],
    variants: Array.isArray(product.variants) ? product.variants : [],
    colorOptions: Array.isArray(product.colorOptions) ? product.colorOptions : [],
    colorSwatches: normalizeColorSwatches(product),
    sizeOptions: Array.isArray(product.sizeOptions) ? product.sizeOptions : [],
    sizeOptionName: product.sizeOptionName || '',
    price: product.price || null,
    compareAtPrice: product.compareAtPrice || null,
    collections: Array.isArray(product.collections) ? product.collections : []
  }
}

export const useRecentlyViewedProducts = () => {
  const items = useState('recently-viewed-products', () => [])
  const hasHydrated = useState('recently-viewed-products-hydrated', () => false)

  const persist = () => {
    if (!canUseStorage()) {
      return
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  const hydrate = () => {
    if (!canUseStorage() || hasHydrated.value) {
      return
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      const hydratedItems = Array.isArray(parsed)
        ? parsed
            .filter(Boolean)
            .map((item) => ({
              ...item,
              colorSwatches: normalizeColorSwatches(item)
            }))
        : []

      items.value = hydratedItems
      // Persist migrated shape so reused ProductCard always gets normalized swatches.
      localStorage.setItem(STORAGE_KEY, JSON.stringify(hydratedItems))
    } catch {
      items.value = []
    }

    hasHydrated.value = true
  }

  hydrate()

  const trackProduct = (product) => {
    const serializedProduct = serializeProduct(product)

    if (!serializedProduct) {
      return
    }

    const nextItems = [
      serializedProduct,
      ...items.value.filter((item) => item.handle !== serializedProduct.handle)
    ].slice(0, MAX_RECENTLY_VIEWED)

    items.value = nextItems
    persist()
  }

  const getRecentProducts = (excludeHandle = '') => {
    return items.value.filter((item) => item.handle && item.handle !== excludeHandle)
  }

  return {
    items,
    hydrate,
    trackProduct,
    getRecentProducts
  }
}
