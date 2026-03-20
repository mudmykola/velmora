import {
  buildInitialVariantSelection,
  getAvailableSizesForColor,
  getSecondaryOptionLabel,
  resolveSelectedVariant
} from '~/utils/product-variants'

const SIZE_PATTERNS = ['size', 'розмір', 'размер']
const PACKAGING_PATTERNS = ['pack', 'package', 'packaging', 'упаков', 'комплект', 'set']

const normalizeOptionName = (value) => String(value || '').trim().toLowerCase()

const matchesOptionPatterns = (value, patterns = []) => {
  const normalizedValue = normalizeOptionName(value)
  return patterns.some((pattern) => normalizedValue.includes(pattern))
}

const buildCollectionFilters = (t, products = []) => {
  const saleCount = products.filter((product) => Number(product?.compareAtPrice?.amount || 0) > Number(product?.price?.amount || 0)).length
  const availableCount = products.filter((product) => product?.availableForSale).length
  const newCount = products.filter((product) => (product?.tags || []).includes('badge:new')).length

  return [
    { key: 'all', label: t('pages.collectionDetail.filters.all'), count: products.length },
    { key: 'available', label: t('pages.collectionDetail.filters.available'), count: availableCount },
    { key: 'sale', label: t('pages.collectionDetail.filters.sale'), count: saleCount },
    { key: 'new', label: t('pages.collectionDetail.filters.new'), count: newCount }
  ].filter((item) => item.count > 0 || item.key === 'all')
}

const sortProducts = (products = [], sortKey = 'popular') => {
  const nextProducts = [...products]

  if (sortKey === 'price-asc') {
    return nextProducts.sort((left, right) => Number(left?.price?.amount || 0) - Number(right?.price?.amount || 0))
  }

  if (sortKey === 'price-desc') {
    return nextProducts.sort((left, right) => Number(right?.price?.amount || 0) - Number(left?.price?.amount || 0))
  }

  if (sortKey === 'title') {
    return nextProducts.sort((left, right) => String(left?.title || '').localeCompare(String(right?.title || '')))
  }

  return nextProducts
}

const collectFacetValues = (products = [], getter) => {
  return [...new Set(products.flatMap((product) => getter(product)).filter(Boolean))]
}

export function useCollectionDetailPage() {
  const route = useRoute()
  const { t } = useI18n()
  const { addItem } = useCartDrawer()
  const activeFilter = ref('all')
  const activeSort = ref('popular')
  const activeColors = ref([])
  const activeSizes = ref([])
  const activePackagings = ref([])
  const productSelections = reactive({})

  const normalizedHandle = computed(() => String(route.params.slug || '').trim())

  const { data, pending, error, refresh } = useAsyncData(
    () => `collection-page:${normalizedHandle.value}`,
    () => $fetch(`/api/shopify/collection/${normalizedHandle.value}`),
    {
      watch: [normalizedHandle]
    }
  )

  const collection = computed(() => data.value?.collection || null)
  const collectionImage = computed(() => collection.value?.image || null)

  const collectionDescription = computed(() => {
    return collection.value?.description || t('pages.collectionDetail.description')
  })

  const filterOptions = computed(() => buildCollectionFilters(t, collection.value?.products || []))

  const colorFacetOptions = computed(() => {
    return collectFacetValues(collection.value?.products || [], (product) => product.colorOptions || [])
  })

  const sizeFacetOptions = computed(() => {
    return collectFacetValues(collection.value?.products || [], (product) => {
      return matchesOptionPatterns(product.sizeOptionName, SIZE_PATTERNS) ? (product.sizeOptions || []) : []
    })
  })

  const packagingFacetOptions = computed(() => {
    return collectFacetValues(collection.value?.products || [], (product) => {
      return matchesOptionPatterns(product.sizeOptionName, PACKAGING_PATTERNS) ? (product.sizeOptions || []) : []
    })
  })

  const filteredProducts = computed(() => {
    const products = collection.value?.products || []
    return products.filter((product) => {
      if (activeFilter.value === 'available' && !product.availableForSale) {
        return false
      }

      if (activeFilter.value === 'sale' && !(Number(product?.compareAtPrice?.amount || 0) > Number(product?.price?.amount || 0))) {
        return false
      }

      if (activeFilter.value === 'new' && !(product.tags || []).includes('badge:new')) {
        return false
      }

      if (activeColors.value.length && !product.colorOptions?.some((color) => activeColors.value.includes(color))) {
        return false
      }

      if (activeSizes.value.length) {
        const productSizes = matchesOptionPatterns(product.sizeOptionName, SIZE_PATTERNS) ? (product.sizeOptions || []) : []

        if (!productSizes.some((size) => activeSizes.value.includes(size))) {
          return false
        }
      }

      if (activePackagings.value.length) {
        const productPackagings = matchesOptionPatterns(product.sizeOptionName, PACKAGING_PATTERNS) ? (product.sizeOptions || []) : []

        if (!productPackagings.some((packaging) => activePackagings.value.includes(packaging))) {
          return false
        }
      }

      return true
    })
  })

  const sortedProducts = computed(() => {
    return sortProducts(filteredProducts.value, activeSort.value)
  })

  const breadcrumbs = computed(() => {
    return [
      { label: t('pages.collectionDetail.breadcrumbs.home'), href: '/' },
      { label: t('pages.collectionDetail.breadcrumbs.collections'), href: '/collections' },
      { label: collection.value?.title || normalizedHandle.value, href: `/collections/${normalizedHandle.value}` }
    ]
  })

  const getProductSelection = (product) => {
    if (!productSelections[product.id]) {
      productSelections[product.id] = buildInitialVariantSelection(product)
    }

    return productSelections[product.id]
  }

  const getSelectedVariant = (product) => {
    return resolveSelectedVariant(product, getProductSelection(product))
  }

  const getDisplayedImage = (product) => {
    const variant = getSelectedVariant(product)
    return variant?.image || product.images?.[0] || product.image || null
  }

  const getSecondaryImage = (product) => {
    const primaryImage = getDisplayedImage(product)
    return (product.images || []).find((image) => image.url !== primaryImage?.url) || null
  }

  const getDisplayedPrice = (product) => {
    return getSelectedVariant(product)?.price || product.price
  }

  const getDisplayedCompareAtPrice = (product) => {
    return getSelectedVariant(product)?.compareAtPrice || product.compareAtPrice
  }

  const setColor = (product, color) => {
    const selection = getProductSelection(product)
    selection.color = color

    const availableSizes = getAvailableSizesForColor(product, color)
    if (selection.size && availableSizes.includes(selection.size)) {
      return
    }

    selection.size = availableSizes[0] || ''
  }

  const setSize = (product, size) => {
    const selection = getProductSelection(product)
    selection.size = size
  }

  const getAvailableSizes = (product) => {
    return getAvailableSizesForColor(product, getProductSelection(product).color)
  }

  const getSecondaryOptionText = (product) => {
    return getSecondaryOptionLabel(product) || t('home.featuredProducts.sizesLabel')
  }

  const toggleFacetValue = (facetKey, value) => {
    const target = facetKey === 'colors'
      ? activeColors
      : facetKey === 'sizes'
        ? activeSizes
        : activePackagings

    target.value = target.value.includes(value)
      ? target.value.filter((item) => item !== value)
      : [...target.value, value]
  }

  const clearFacetFilters = () => {
    activeColors.value = []
    activeSizes.value = []
    activePackagings.value = []
  }

  const addProductToCart = (product) => {
    const selection = getProductSelection(product)
    const variant = getSelectedVariant(product)

    addItem({
      id: product.id,
      cartItemId: variant?.id || product.id,
      variantId: variant?.id || '',
      handle: product.handle,
      title: product.title,
      image: getDisplayedImage(product),
      price: getDisplayedPrice(product),
      compareAtPrice: getDisplayedCompareAtPrice(product),
      selectedColor: selection.color,
      selectedSize: selection.size,
      colorOptions: product.colorOptions,
      sizeOptions: product.sizeOptions
    })
  }

  useSeoMeta({
    title: () => collection.value?.seo?.title || `${collection.value?.title || normalizedHandle.value} · ${t('pages.collectionDetail.seoTitleSuffix')}`,
    description: () => collection.value?.seo?.description || collectionDescription.value
  })

  return {
    collection,
    collectionImage,
    collectionDescription,
    pending,
    error,
    refresh,
    activeFilter,
    activeSort,
    activeColors,
    activeSizes,
    activePackagings,
    filterOptions,
    colorFacetOptions,
    sizeFacetOptions,
    packagingFacetOptions,
    sortedProducts,
    breadcrumbs,
    getProductSelection,
    getSelectedVariant,
    getDisplayedImage,
    getSecondaryImage,
    getDisplayedPrice,
    getDisplayedCompareAtPrice,
    getAvailableSizes,
    getSecondaryOptionText,
    setColor,
    setSize,
    toggleFacetValue,
    clearFacetFilters,
    addProductToCart
  }
}
