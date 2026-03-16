export const useHomePageStorefront = ({ pageContent, t }) => {
  const homeCategoryCollections = useState('home-shopify-category-collections', () => [])
  const homeProducts = useState('home-shopify-products', () => [])
  const homeProductsStatus = useState('home-shopify-products-status', () => 'idle')

  const featuredProductSections = computed(() => pageContent.value.featuredProductSections || [])

  const categoryHandles = computed(() => {
    return [...new Set(
      (pageContent.value.categoryRails || [])
        .flatMap((section) => section.items || [])
        .map((item) => item.collectionHandle)
        .filter(Boolean)
    )]
  })

  const featuredProductHandleMap = computed(() => {
    return (featuredProductSections.value || []).map((section) => ({
      id: section.id,
      handle: section.collectionHandle
    }))
  })

  const loadHomePageStorefront = async () => {
    if (categoryHandles.value.length) {
      try {
        const response = await $fetch('/api/shopify/home-category-collections', {
          query: {
            handles: categoryHandles.value.join(',')
          }
        })

        homeCategoryCollections.value = response.collections || []
      } catch {
        homeCategoryCollections.value = []
      }
    } else {
      homeCategoryCollections.value = []
    }

    if (!featuredProductHandleMap.value.length) {
      homeProducts.value = []
      homeProductsStatus.value = 'success'
      return
    }

    homeProductsStatus.value = 'pending'

    homeProducts.value = await Promise.all(
      featuredProductHandleMap.value.map(async (section) => {
        if (!section.handle) {
          return {
            id: section.id,
            products: []
          }
        }

        try {
          const response = await $fetch('/api/shopify/home-products', {
            query: {
              collectionHandle: section.handle
            }
          })

          return {
            id: section.id,
            products: response.products || []
          }
        } catch {
          return {
            id: section.id,
            products: []
          }
        }
      })
    )

    homeProductsStatus.value = 'success'
  }

  const categoryRails = computed(() => {
    const collectionMap = new Map((homeCategoryCollections.value || []).map((item) => [item.handle, item]))

    return (pageContent.value.categoryRails || []).map((section) => ({
      ...section,
      items: (section.items || []).map((item) => {
        const collection = item.collectionHandle ? collectionMap.get(item.collectionHandle) : null

        return {
          ...item,
          collectionImage: collection?.image || null,
          collectionTitle: collection?.title || '',
          collectionDescription: collection?.description || '',
          collectionProductsCount: collection?.productsCount || 0
        }
      })
    }))
  })

  const featuredProductSectionsWithProducts = computed(() => {
    const productsMap = new Map((homeProducts.value || []).map((entry) => [entry.id, entry.products]))

    return featuredProductSections.value.map((section) => {
      const products = productsMap.get(section.id) || []
      let emptyState = ''

      if (!section.collectionHandle) {
        emptyState = t('home.featuredProducts.emptyNoCollection')
      } else if (homeProductsStatus.value === 'pending') {
        emptyState = t('home.featuredProducts.loading')
      } else if (!products.length) {
        emptyState = t('home.featuredProducts.emptyNoProducts', {
          handle: section.collectionHandle
        })
      }

      return {
        ...section,
        products,
        emptyState
      }
    })
  })

  watch([categoryHandles, featuredProductHandleMap], () => {
    if (import.meta.client) {
      loadHomePageStorefront()
    }
  }, { deep: true })

  return {
    categoryRails,
    featuredProductSectionsWithProducts,
    loadHomePageStorefront
  }
}
