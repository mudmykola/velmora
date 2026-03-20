import { computed, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const flushPromises = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('useCollectionsIndexPage', () => {
  const locale = ref('uk')

  beforeEach(() => {
    vi.resetModules()
    vi.stubGlobal('computed', computed)
    vi.stubGlobal('ref', ref)
    vi.stubGlobal('useI18n', () => ({
      locale,
      t: (key) => {
        const translations = {
          'pages.collections.loading': 'Завантаження колекцій...',
          'pages.collections.empty.description': 'Колекції ще готуються.'
        }

        return translations[key] ?? key
      },
      tm: (key) => {
        if (key === 'pages.collections.handles') {
          return ['women', 'postilna-bilyzna', 'women']
        }

        return []
      },
      rt: (value) => value
    }))
    vi.stubGlobal('$fetch', vi.fn().mockResolvedValue({
      collections: [
        { handle: 'postilna-bilyzna', title: 'Постільна білизна' },
        { handle: 'women', title: 'Жіночі парфуми' }
      ]
    }))
    vi.stubGlobal('useAsyncData', (_key, handler) => {
      const data = ref()
      const pending = ref(true)
      const error = ref(null)

      Promise.resolve()
        .then(handler)
        .then((result) => {
          data.value = result
          pending.value = false
        })
        .catch((nextError) => {
          error.value = nextError
          pending.value = false
        })

      return {
        data,
        pending,
        error,
        refresh: async () => {
          data.value = await handler()
          pending.value = false
        }
      }
    })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('deduplicates locale handles, fetches collections, and preserves the configured order', async () => {
    const { useCollectionsIndexPage } = await import('../../app/composables/useCollectionsIndexPage.js')
    const page = useCollectionsIndexPage()

    expect(page.collectionHandles.value).toEqual(['women', 'postilna-bilyzna'])

    await flushPromises()

    expect(globalThis.$fetch).toHaveBeenCalledWith('/api/shopify/home-category-collections', {
      query: {
        handles: 'women,postilna-bilyzna'
      }
    })
    expect(page.collections.value.map((item) => item.handle)).toEqual(['women', 'postilna-bilyzna'])
    expect(page.emptyState.value).toBe('')
  })

  it('returns the localized empty-state text when no handles are configured', async () => {
    globalThis.useI18n = () => ({
      locale,
      t: (key) => {
        const translations = {
          'pages.collections.loading': 'Завантаження колекцій...',
          'pages.collections.empty.description': 'Колекції ще готуються.'
        }

        return translations[key] ?? key
      },
      tm: () => [],
      rt: (value) => value
    })

    const { useCollectionsIndexPage } = await import('../../app/composables/useCollectionsIndexPage.js')
    const page = useCollectionsIndexPage()

    await flushPromises()

    expect(globalThis.$fetch).not.toHaveBeenCalled()
    expect(page.collections.value).toEqual([])
    expect(page.emptyState.value).toBe('Колекції ще готуються.')
  })
})
