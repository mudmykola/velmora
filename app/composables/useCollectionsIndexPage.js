export function useCollectionsIndexPage() {
  const { t, locale, tm, rt } = useI18n()

  const getLocaleHandles = () => {
    const rawHandles = tm('pages.collections.handles')

    if (!Array.isArray(rawHandles)) {
      return []
    }

    return rawHandles
      .map((handle) => rt(handle))
      .map((handle) => String(handle || '').trim())
      .filter(Boolean)
  }

  const collectionHandles = computed(() => {
    return [...new Set(getLocaleHandles())]
  })

  const { data, pending, error, refresh } = useAsyncData(
    () => `collections-index:${locale.value}:${collectionHandles.value.join(',')}`,
    async () => {
      if (!collectionHandles.value.length) {
        return {
          collections: []
        }
      }

      return await $fetch('/api/shopify/home-category-collections', {
        query: {
          handles: collectionHandles.value.join(',')
        }
      })
    },
    {
      watch: [locale]
    }
  )

  const collections = computed(() => {
    const collectionMap = new Map((data.value?.collections || []).map((item) => [item.handle, item]))

    return collectionHandles.value.map((handle) => collectionMap.get(handle)).filter(Boolean)
  })

  const emptyState = computed(() => {
    if (pending.value) {
      return t('pages.collections.loading')
    }

    if (collections.value.length) {
      return ''
    }

    return t('pages.collections.empty.description')
  })

  return {
    collections,
    collectionHandles,
    pending,
    error,
    refresh,
    emptyState
  }
}
