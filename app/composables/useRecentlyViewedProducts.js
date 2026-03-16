const STORAGE_KEY = 'solmio-recently-viewed-products'
const MAX_RECENTLY_VIEWED = 8
const canUseStorage = () => typeof localStorage !== 'undefined'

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
      items.value = Array.isArray(parsed) ? parsed.filter(Boolean) : []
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
