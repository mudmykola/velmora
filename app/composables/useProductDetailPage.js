import { formatProductMoney } from '~/utils/product-card'
import { useRecentlyViewedProducts } from '~/composables/useRecentlyViewedProducts'
import {
  buildInitialVariantSelection,
  getAvailableSizesForColor,
  getSecondaryOptionLabel,
  resolveSelectedVariant
} from '~/utils/product-variants'

const buildReviewsSection = (tm, rt) => {
  const source = tm('pages.productDetail.reviews') || {}

  return {
    eyebrow: rt(source?.eyebrow) || '',
    title: rt(source?.title) || '',
    description: rt(source?.description) || '',
    ratingValue: rt(source?.ratingValue) || '',
    ratingStars: rt(source?.ratingStars) || '',
    ratingLabel: rt(source?.ratingLabel) || '',
    ratingNote: rt(source?.ratingNote) || '',
    viewAllLabel: rt(source?.viewAllLabel) || '',
    modalTitle: rt(source?.modalTitle) || '',
    items: Array.isArray(source?.items)
      ? source.items.map((item) => ({
          initials: rt(item?.initials) || '',
          name: rt(item?.name) || '',
          location: rt(item?.location) || '',
          rating: rt(item?.rating) || '',
          text: rt(item?.text) || '',
          note: rt(item?.note) || ''
        })).filter((item) => item.name && item.text)
      : []
  }
}

const buildRelatedProductsSection = (t, primaryCollection) => {
  return {
    eyebrow: t('pages.productDetail.relatedProducts.eyebrow'),
    title: primaryCollection?.title
      ? t('pages.productDetail.relatedProducts.titleWithCollection', { title: primaryCollection.title })
      : t('pages.productDetail.relatedProducts.title'),
    description: primaryCollection?.title
      ? t('pages.productDetail.relatedProducts.descriptionWithCollection', { title: primaryCollection.title })
      : t('pages.productDetail.relatedProducts.description'),
    primaryCta: t('pages.productDetail.relatedProducts.primaryCta'),
    collectionHandle: primaryCollection?.handle || ''
  }
}

const buildFaqSection = (tm, rt) => {
  const source = tm('pages.productDetail.quickAnswers') || {}

  return {
    eyebrow: rt(source?.eyebrow) || '',
    title: rt(source?.title) || '',
    description: rt(source?.description) || '',
    items: Array.isArray(source?.items)
      ? source.items.map((item, index) => ({
          id: rt(item?.id) || `faq-${index + 1}`,
          icon: rt(item?.icon) || 'ph:dot-outline',
          title: rt(item?.title) || '',
          text: rt(item?.text) || ''
        })).filter((item) => item.title && item.text)
      : []
  }
}

const buildRecentlyViewedSection = (t) => {
  return {
    eyebrow: t('pages.productDetail.recentlyViewed.eyebrow'),
    title: t('pages.productDetail.recentlyViewed.title'),
    description: t('pages.productDetail.recentlyViewed.description'),
    primaryCta: t('pages.productDetail.recentlyViewed.primaryCta'),
    collectionHandle: ''
  }
}

const stripHtml = (value = '') => {
  return String(value || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const getProductDescriptionContent = (product) => {
  const plainDescription = String(product?.description || '').trim()

  if (plainDescription) {
    return plainDescription
  }

  const htmlDescription = stripHtml(product?.descriptionHtml || '')
  return htmlDescription || ''
}

const getProductMaterialFallbackKey = (product) => {
  const collectionHandles = Array.isArray(product?.collections)
    ? product.collections.map((collection) => collection?.handle).filter(Boolean)
    : []
  const productType = String(product?.productType || '').toLowerCase()

  if (collectionHandles.includes('kukhonni-rushnyky') || productType.includes('кухон') || productType.includes('kitchen')) {
    return 'materialsKitchen'
  }

  if (collectionHandles.includes('bath-towels') || productType.includes('рушник') || productType.includes('towel')) {
    return 'materialsTowels'
  }

  if (
    collectionHandles.includes('blankets-and-bedspreads') ||
    productType.includes('плед') ||
    productType.includes('покрив') ||
    productType.includes('blanket') ||
    productType.includes('bedspread')
  ) {
    return 'materialsBlankets'
  }

  if (
    collectionHandles.includes('postilna-bilyzna') ||
    collectionHandles.includes('pillowcases') ||
    collectionHandles.includes('satin-bed-sheet') ||
    productType.includes('постіл') ||
    productType.includes('bed')
  ) {
    return 'materialsBedding'
  }

  return 'materialsDefault'
}

const buildFallbackProductDetails = (t, tm, rt, product) => {
  const details = tm('pages.productDetail.details') || {}
  const productDescription = getProductDescriptionContent(product)
  const materialsFallbackKey = getProductMaterialFallbackKey(product)
  const materialsFallbackContent = rt(details[materialsFallbackKey]) || rt(details.materialsDefault) || ''
  const materialsContent = String(product?.detailContent?.materialsCare || '').trim() || materialsFallbackContent
  const deliveryContent = String(product?.detailContent?.deliveryInfo || '').trim() || rt(details.delivery) || ''
  const returnsContent = String(product?.detailContent?.returnsInfo || '').trim() || rt(details.returns) || ''

  return [
    {
      id: 'description',
      title: t('pages.productDetail.accordion.description'),
      content: productDescription
    },
    {
      id: 'materials',
      title: t('pages.productDetail.accordion.materials'),
      content: materialsContent
    },
    {
      id: 'delivery',
      title: t('pages.productDetail.accordion.delivery'),
      content: deliveryContent
    },
    {
      id: 'returns',
      title: t('pages.productDetail.accordion.returns'),
      content: returnsContent
    }
  ].filter((item) => item.content)
}

export const useProductDetailPage = ({ handle, t, tm, rt, locale }) => {
  const runtimeConfig = useRuntimeConfig()
  const { addItem, openDrawer, subtotalAmount } = useCartDrawer()
  const {
    hydrate: hydrateRecentlyViewed,
    trackProduct,
    getRecentProducts
  } = useRecentlyViewedProducts()

  const normalizedHandle = computed(() => String(unref(handle) || '').trim())
  const quantity = ref(1)
  const giftWrapEnabled = ref(false)
  const selectedOptions = ref({ color: '', size: '' })
  const activeImageIndex = ref(0)
  const syncImageWithVariant = ref(false)
  const openDetailIds = ref(['description'])
  const expandedDetailIds = ref([])

  const asyncDataKey = computed(() => `product-detail-${normalizedHandle.value}`)

  const { data, pending, error, refresh } = useAsyncData(
    asyncDataKey,
    async () => {
      if (!normalizedHandle.value) {
        return { product: null }
      }

      return await $fetch(`/api/shopify/product/${normalizedHandle.value}`)
    },
    {
      watch: [normalizedHandle]
    }
  )

  const product = computed(() => data.value?.product || null)
  const primaryCollection = computed(() => {
    return product.value?.collections?.[0] || null
  })

  watch(product, (nextProduct) => {
    if (!nextProduct) {
      return
    }

    selectedOptions.value = buildInitialVariantSelection(nextProduct)
    activeImageIndex.value = 0
    quantity.value = 1
    expandedDetailIds.value = []
  }, { immediate: true })

  const selectedVariant = computed(() => {
    return product.value ? resolveSelectedVariant(product.value, selectedOptions.value) : null
  })

  const galleryImages = computed(() => {
    if (!product.value) {
      return []
    }

    const images = Array.isArray(product.value.images) ? product.value.images.filter(Boolean) : []
    const variantImage = selectedVariant.value?.image

    if (variantImage?.url) {
      return [
        variantImage,
        ...images.filter((image) => image.url !== variantImage.url)
      ]
    }

    if (images.length) {
      return images
    }

    return product.value.image ? [product.value.image] : []
  })

  watch(galleryImages, (nextImages) => {
    if (!nextImages.length) {
      activeImageIndex.value = 0
      syncImageWithVariant.value = false
      return
    }

    if (syncImageWithVariant.value) {
      const variantImageUrl = selectedVariant.value?.image?.url
      const variantImageIndex = variantImageUrl
        ? nextImages.findIndex((image) => image?.url === variantImageUrl)
        : -1

      activeImageIndex.value = variantImageIndex >= 0 ? variantImageIndex : 0
      syncImageWithVariant.value = false
      return
    }

    if (activeImageIndex.value > nextImages.length - 1) {
      activeImageIndex.value = 0
    }
  }, { immediate: true })

  const selectedImage = computed(() => {
    return galleryImages.value[activeImageIndex.value] || galleryImages.value[0] || null
  })

  const displayedPrice = computed(() => {
    return selectedVariant.value?.price || product.value?.price || null
  })

  const displayedCompareAtPrice = computed(() => {
    return selectedVariant.value?.compareAtPrice || product.value?.compareAtPrice || null
  })

  const isAvailableForSale = computed(() => {
    if (typeof selectedVariant.value?.availableForSale === 'boolean') {
      return selectedVariant.value.availableForSale
    }

    return Boolean(product.value?.availableForSale)
  })

  const secondaryOptionLabel = computed(() => {
    return product.value ? getSecondaryOptionLabel(product.value) : ''
  })

  const availableSizes = computed(() => {
    return product.value ? getAvailableSizesForColor(product.value, selectedOptions.value.color) : []
  })

  const productSku = computed(() => {
    return selectedVariant.value?.sku || ''
  })

  const breadcrumbs = computed(() => {
    const items = [
      {
        label: t('pages.productDetail.breadcrumbs.home'),
        href: '/'
      },
      {
        label: t('pages.productDetail.breadcrumbs.collections'),
        href: '/collections'
      }
    ]

    if (primaryCollection.value) {
      items.push({
        label: primaryCollection.value.title,
        href: `/collections/${primaryCollection.value.handle}`
      })
    }

    if (product.value?.title) {
      items.push({
        label: product.value.title,
        href: ''
      })
    }

    return items
  })

  const ratingValue = computed(() => {
    const tags = product.value?.tags || []

    if (tags.includes('badge:bestseller') || tags.includes('badge:top-seller')) {
      return '4.9'
    }

    if (tags.includes('badge:popular') || tags.includes('badge:recommended')) {
      return '4.8'
    }

    return '4.7'
  })

  const reviewCount = computed(() => {
    const variantsCount = product.value?.variants?.length || 0
    return Math.max(variantsCount * 14, 24)
  })

  const shippingTarget = computed(() => Number(t('cartDrawer.shipping.threshold')))
  const productPriceAmount = computed(() => Number(displayedPrice.value?.amount || 0))
  const subtotalWithCurrentSelection = computed(() => subtotalAmount.value + (productPriceAmount.value * quantity.value))
  const remainingForFreeShipping = computed(() => Math.max(shippingTarget.value - subtotalWithCurrentSelection.value, 0))
  const freeShippingProgress = computed(() => {
    if (!shippingTarget.value) {
      return 0
    }

    return Math.min(Math.round((subtotalWithCurrentSelection.value / shippingTarget.value) * 100), 100)
  })

  const freeShippingSummary = computed(() => {
    if (!shippingTarget.value || remainingForFreeShipping.value <= 0) {
      return t('pages.productDetail.shippingProgress.reached')
    }

    return t('pages.productDetail.shippingProgress.remaining', {
      amount: formatProductMoney({
        amount: remainingForFreeShipping.value,
        currencyCode: displayedPrice.value?.currencyCode || 'UAH'
      }, locale.value === 'uk' ? 'uk-UA' : 'en-US')
    })
  })

  const highlightItems = computed(() => {
    const trustItems = tm('pages.productDetail.highlights')
    return Array.isArray(trustItems)
      ? trustItems.map((item) => ({
          icon: rt(item?.icon) || '',
          title: rt(item?.title) || '',
          description: rt(item?.description) || ''
        })).filter((item) => item.icon && item.title)
      : []
  })

  const productDescription = computed(() => getProductDescriptionContent(product.value))
  const characteristics = computed(() => {
    if (!Array.isArray(product.value?.characteristics)) {
      return []
    }

    return product.value.characteristics
      .map((item) => ({
        label: String(item?.label || '').trim(),
        value: String(item?.value || '').trim(),
        order: Number.isFinite(Number(item?.order)) ? Number(item.order) : null
      }))
      .filter((item) => item.label && item.value)
  })
  const detailSections = computed(() => buildFallbackProductDetails(t, tm, rt, product.value))
  const reviewsSection = computed(() => buildReviewsSection(tm, rt))
  const relatedProductsSection = computed(() => buildRelatedProductsSection(t, primaryCollection.value))
  const faqSection = computed(() => buildFaqSection(tm, rt))
  const recentlyViewedSection = computed(() => buildRecentlyViewedSection(t))
  const relatedProducts = ref([])
  const recentlyViewedProducts = ref([])

  const syncRecentlyViewed = (nextProduct, nextHandle) => {
    if (!nextProduct?.id || !nextHandle) {
      recentlyViewedProducts.value = []
      return
    }

    trackProduct(nextProduct)
    recentlyViewedProducts.value = getRecentProducts(nextHandle).slice(0, 6)
  }

  onMounted(() => {
    hydrateRecentlyViewed()
    syncRecentlyViewed(product.value, normalizedHandle.value)
  })

  watch(
    [product, normalizedHandle],
    ([nextProduct, nextHandle]) => {
      syncRecentlyViewed(nextProduct, nextHandle)
    },
    {
      immediate: true
    }
  )

  watch(
    [primaryCollection, normalizedHandle],
    async ([nextCollection, nextHandle]) => {
      if (!nextCollection?.handle || !nextHandle) {
        relatedProducts.value = []
        return
      }

      try {
        const response = await $fetch('/api/shopify/home-products', {
          query: {
            collectionHandle: nextCollection.handle
          }
        })

        const products = Array.isArray(response?.products) ? response.products : []

        relatedProducts.value = products
          .filter((item) => item?.handle && item.handle !== nextHandle)
          .slice(0, 6)
      } catch {
        relatedProducts.value = []
      }
    },
    {
      immediate: true
    }
  )

  const seoTitle = computed(() => {
    return product.value?.seo?.title || product.value?.title || t('pages.productDetail.title')
  })

  const seoDescription = computed(() => {
    return product.value?.seo?.description || product.value?.description || t('pages.productDetail.description')
  })

  const canonicalUrl = computed(() => {
    return `${runtimeConfig.public.siteUrl}/product/${normalizedHandle.value}`
  })

  const setColor = (color) => {
    const currentColor = String(selectedOptions.value?.color || '').trim()
    const nextColor = String(color || '').trim()

    if (currentColor !== nextColor) {
      syncImageWithVariant.value = true
    }

    const nextSelection = {
      ...selectedOptions.value,
      color
    }

    const sizes = product.value ? getAvailableSizesForColor(product.value, color) : []

    if (sizes.length && !sizes.includes(nextSelection.size)) {
      nextSelection.size = sizes[0]
    }

    selectedOptions.value = nextSelection
  }

  const setSize = (size) => {
    selectedOptions.value = {
      ...selectedOptions.value,
      size
    }
  }

  const setQuantity = (nextQuantity) => {
    quantity.value = Math.max(Number(nextQuantity || 1), 1)
  }

  const toggleDetail = (detailId) => {
    openDetailIds.value = openDetailIds.value.includes(detailId)
      ? openDetailIds.value.filter((item) => item !== detailId)
      : [...openDetailIds.value, detailId]
  }

  const toggleExpandedDetail = (detailId) => {
    expandedDetailIds.value = expandedDetailIds.value.includes(detailId)
      ? expandedDetailIds.value.filter((item) => item !== detailId)
      : [...expandedDetailIds.value, detailId]
  }

  const setActiveImageIndex = (index) => {
    if (!galleryImages.value.length) {
      activeImageIndex.value = 0
      return
    }

    const normalizedIndex = Math.max(0, Math.min(index, galleryImages.value.length - 1))
    activeImageIndex.value = normalizedIndex
  }

  const showPreviousImage = () => {
    if (!galleryImages.value.length) {
      return
    }

    activeImageIndex.value = activeImageIndex.value === 0
      ? galleryImages.value.length - 1
      : activeImageIndex.value - 1
  }

  const showNextImage = () => {
    if (!galleryImages.value.length) {
      return
    }

    activeImageIndex.value = activeImageIndex.value === galleryImages.value.length - 1
      ? 0
      : activeImageIndex.value + 1
  }

  const addSelectedProductToCart = () => {
    if (!product.value) {
      return
    }

    addItem({
      id: product.value.id,
      cartItemId: selectedVariant.value?.id || product.value.id,
      variantId: selectedVariant.value?.id || '',
      handle: product.value.handle,
      title: product.value.title,
      image: selectedImage.value,
      price: displayedPrice.value,
      compareAtPrice: displayedCompareAtPrice.value,
      selectedColor: selectedOptions.value.color,
      selectedSize: selectedOptions.value.size,
      colorOptions: product.value.colorOptions,
      sizeOptions: product.value.sizeOptions,
      quantity: quantity.value
    })
  }

  const buyNow = () => {
    addSelectedProductToCart()
    openDrawer()
  }

  return {
    product,
    pending,
    error,
    refresh,
    quantity,
    giftWrapEnabled,
    selectedOptions,
    activeImageIndex,
    openDetailIds,
    expandedDetailIds,
    galleryImages,
    selectedImage,
    selectedVariant,
    displayedPrice,
    displayedCompareAtPrice,
    isAvailableForSale,
    secondaryOptionLabel,
    availableSizes,
    productSku,
    breadcrumbs,
    ratingValue,
    reviewCount,
    productDescription,
    characteristics,
    subtotalWithCurrentSelection,
    freeShippingProgress,
    freeShippingSummary,
    highlightItems,
    detailSections,
    reviewsSection,
    relatedProductsSection,
    faqSection,
    recentlyViewedSection,
    relatedProducts,
    recentlyViewedProducts,
    seoTitle,
    seoDescription,
    canonicalUrl,
    setColor,
    setSize,
    setQuantity,
    toggleDetail,
    toggleExpandedDetail,
    setActiveImageIndex,
    showPreviousImage,
    showNextImage,
    addSelectedProductToCart,
    buyNow
  }
}
