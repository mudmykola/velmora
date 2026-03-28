<script setup>
import HeaderMain from '../header-main/HeaderMain.vue'
import HeaderMegamenu from '../header-megamenu/HeaderMegamenu.vue'
import HeaderMobileMenu from '../header-mobile-menu/HeaderMobileMenu.vue'
import HeaderMobileSearch from '../header-mobile-search/HeaderMobileSearch.vue'
import HeaderSearch from '../header-search/HeaderSearch.vue'
import { useCartDrawer } from '~/composables/useCartDrawer'
import { useUiAnalytics } from '~/composables/useUiAnalytics'

const emit = defineEmits(['open-cart'])

const isMobileMenuOpen = ref(false)
const isMobileSearchOpen = ref(false)
const isDesktopSearchOpen = ref(false)
const activeDesktopTabKey = ref('')
const searchQuery = ref('')
const router = useRouter()
const route = useRoute()
const { t, tm, rt } = useI18n()
const { itemCount } = useCartDrawer()
const { track } = useUiAnalytics()
const searchState = ref('idle')
const searchResults = ref([])
const activeSearchResultIndex = ref(-1)
const searchRequestId = ref(0)
const maxInlineSearchResults = 6
let searchTimer = null

const resolveText = (value) => {
  if (typeof value === 'string') {
    return value
  }

  if (value === null || value === undefined) {
    return ''
  }

  return rt(value)
}

const normalizeLinks = (items = []) => {
  return items.map((item) => ({
    label: resolveText(item.label),
    href: resolveText(item.href),
    meta: resolveText(item.meta),
    icon: resolveText(item.icon)
  }))
}

const quickLinks = computed(() => {
  const source = tm('header.quickLinks')
  return Array.isArray(source) ? normalizeLinks(source) : []
})

const headerTabs = computed(() => {
  const source = tm('header.tabs')

  if (!Array.isArray(source)) {
    return []
  }

  return source.map((tab) => ({
    key: resolveText(tab.key),
    label: resolveText(tab.label),
    badge: resolveText(tab.badge),
    to: resolveText(tab.to) || '/collections',
    hasPanel: Array.isArray(tab.panel?.columns) && tab.panel.columns.length > 0,
    panel: tab.panel
      ? {
          columns: (tab.panel.columns || []).map((column) => ({
            title: resolveText(column.title),
            links: normalizeLinks(column.links || [])
          })),
          featured: {
            eyebrow: resolveText(tab.panel.featured?.eyebrow),
            title: resolveText(tab.panel.featured?.title),
            description: resolveText(tab.panel.featured?.description),
            href: resolveText(tab.panel.featured?.href) || '/collections',
            cta: resolveText(tab.panel.featured?.cta)
          }
        }
      : null
  }))
})

const searchPanel = computed(() => {
  const source = tm('header.searchPanel')

  return {
    eyebrow: resolveText(source?.eyebrow),
    title: resolveText(source?.title),
    description: resolveText(source?.description),
    suggestionsTitle: resolveText(source?.suggestionsTitle),
    suggestions: Array.isArray(source?.suggestions) ? source.suggestions.map(resolveText) : [],
    linksTitle: resolveText(source?.linksTitle),
    links: Array.isArray(source?.links) ? normalizeLinks(source.links) : [],
    clearQueryLabel: resolveText(source?.clearQueryLabel) || resolveText(source?.closeLabel) || t('common.menu'),
    closeLabel: resolveText(source?.closeLabel) || t('common.menu')
  }
})

const activeDesktopTab = computed(() => {
  return headerTabs.value.find((tab) => tab.key === activeDesktopTabKey.value) || null
})

const isAnySearchOpen = computed(() => isDesktopSearchOpen.value || isMobileSearchOpen.value)
const normalizedSearchQuery = computed(() => searchQuery.value.trim())
const displayedSearchResults = computed(() => searchResults.value.slice(0, maxInlineSearchResults))
const hasMoreSearchResults = computed(() => searchResults.value.length > displayedSearchResults.value.length)
const searchStatusMessages = computed(() => ({
  loading: t('header.searchPanel.searchStates.loading'),
  empty: t('header.searchPanel.searchStates.empty'),
  error: t('header.searchPanel.searchStates.error')
}))

const resolveActiveSearchSurface = () => {
  if (isDesktopSearchOpen.value) {
    return 'desktop'
  }

  if (isMobileSearchOpen.value) {
    return 'mobile'
  }

  return 'unknown'
}

const resetSearchState = () => {
  if (searchTimer) {
    clearTimeout(searchTimer)
    searchTimer = null
  }

  searchState.value = 'idle'
  searchResults.value = []
  activeSearchResultIndex.value = -1
}

const buildFallbackSearchResults = (query) => {
  const normalizedQuery = String(query || '').trim().toLowerCase()
  const suggestionItems = (searchPanel.value.suggestions || []).map((item, index) => ({
    id: `suggestion-${index + 1}`,
    type: 'query',
    label: item,
    query: item
  }))
  const linkItems = (searchPanel.value.links || []).map((item, index) => ({
    id: `link-${index + 1}`,
    type: 'link',
    label: item.label,
    href: item.href
  }))
  const allItems = [...suggestionItems, ...linkItems]

  if (!normalizedQuery) {
    return allItems.slice(0, 8)
  }

  return allItems
    .filter((item) => item.label.toLowerCase().includes(normalizedQuery))
    .slice(0, 10)
}

const normalizeSearchResult = (item, index) => {
  const label = resolveText(item?.label)
  const href = resolveText(item?.href)
  const query = resolveText(item?.query)
  const type = resolveText(item?.type) || 'query'

  if (!label || (!href && !query)) {
    return null
  }

  return {
    id: resolveText(item?.id) || `${type}-${index + 1}-${label}`,
    type,
    label,
    href,
    query,
    image: item?.image?.url
      ? {
          url: resolveText(item.image.url),
          altText: resolveText(item.image.altText) || label
        }
      : null,
    price: item?.price
      ? {
          amount: resolveText(item.price.amount),
          currencyCode: resolveText(item.price.currencyCode)
        }
      : null
  }
}

const fetchSearchResults = async (query) => {
  const response = await $fetch('/api/shopify/search/suggest', {
    query: {
      q: query,
      limit: 10
    }
  })

  return Array.isArray(response?.results)
    ? response.results.map(normalizeSearchResult).filter(Boolean)
    : []
}

const scheduleSearchResultsUpdate = () => {
  if (!isAnySearchOpen.value) {
    resetSearchState()
    return
  }

  if (searchTimer) {
    clearTimeout(searchTimer)
    searchTimer = null
  }

  const currentRequestId = searchRequestId.value + 1
  searchRequestId.value = currentRequestId

  searchTimer = setTimeout(() => {
    const run = async () => {
      const query = normalizedSearchQuery.value

      if (!query) {
        searchState.value = 'ready'
        searchResults.value = buildFallbackSearchResults('')
        activeSearchResultIndex.value = -1
        return
      }

      searchState.value = 'loading'
      activeSearchResultIndex.value = -1

      try {
        const remoteResults = await fetchSearchResults(query)

        if (searchRequestId.value !== currentRequestId) {
          return
        }

        if (remoteResults.length) {
          searchResults.value = remoteResults
          searchState.value = 'ready'
          return
        }

        searchResults.value = []
        searchState.value = 'empty'
      } catch {
        if (searchRequestId.value !== currentRequestId) {
          return
        }

        searchResults.value = []
        searchState.value = 'error'
      }
    }

    run()
  }, 140)
}

const closeAllSearchPanels = (reason = '') => {
  const surface = resolveActiveSearchSurface()

  if (surface !== 'unknown') {
    track('header_search_close', { surface, reason })
  }

  isDesktopSearchOpen.value = false
  isMobileSearchOpen.value = false
  resetSearchState()
}

const selectDesktopTab = (key) => {
  if (activeDesktopTabKey.value === key) {
    activeDesktopTabKey.value = ''
    return
  }

  activeDesktopTabKey.value = key
  isDesktopSearchOpen.value = false
}

const closeDesktopMenu = () => {
  activeDesktopTabKey.value = ''
}

const toggleDesktopSearch = () => {
  const nextState = !isDesktopSearchOpen.value
  isDesktopSearchOpen.value = !isDesktopSearchOpen.value

  if (isDesktopSearchOpen.value) {
    activeDesktopTabKey.value = ''
    isMobileSearchOpen.value = false
    track('header_search_open', { surface: 'desktop' })
    scheduleSearchResultsUpdate()
    return
  }

  if (!nextState) {
    closeAllSearchPanels('toggle')
  }
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value

  if (isMobileMenuOpen.value) {
    isMobileSearchOpen.value = false
  }

  track('header_action_click', {
    area: 'header_main',
    action: 'toggle_mobile_menu',
    isOpen: isMobileMenuOpen.value
  })
}

const toggleMobileSearch = () => {
  const nextState = !isMobileSearchOpen.value
  isMobileSearchOpen.value = !isMobileSearchOpen.value

  if (isMobileSearchOpen.value) {
    isMobileMenuOpen.value = false
    isDesktopSearchOpen.value = false
    track('header_search_open', { surface: 'mobile' })
    scheduleSearchResultsUpdate()
    return
  }

  if (!nextState) {
    closeAllSearchPanels('toggle')
  }
}

const handleOpenCart = () => {
  closeDesktopMenu()
  closeAllSearchPanels('open_cart')
  isMobileMenuOpen.value = false
  track('header_action_click', { area: 'header_main', action: 'open_cart' })
  emit('open-cart')
}

const submitSearch = (surface = resolveActiveSearchSurface(), query = normalizedSearchQuery.value) => {
  const normalizedQuery = String(query || '').trim()

  track('header_search_submit', {
    surface,
    query: normalizedQuery,
    queryLength: normalizedQuery.length
  })

  router.push({
    path: '/collections',
    query: normalizedQuery ? { search: normalizedQuery } : {}
  })

  isMobileMenuOpen.value = false
  closeAllSearchPanels('submit')
}

const viewAllSearchResults = () => {
  const surface = resolveActiveSearchSurface()

  track('header_search_view_all', {
    surface,
    query: normalizedSearchQuery.value,
    totalResults: searchResults.value.length
  })

  submitSearch(surface, normalizedSearchQuery.value)
}

const selectSearchResult = (result) => {
  if (!result) {
    return
  }

  const surface = resolveActiveSearchSurface()

  track('header_search_result_click', {
    surface,
    resultType: result.type,
    resultLabel: result.label,
    resultHref: result.href || ''
  })

  if (result.href) {
    router.push(result.href)
    closeAllSearchPanels('select_link')
    return
  }

  const nextQuery = String(result.query || result.label || '').trim()
  searchQuery.value = nextQuery
  submitSearch(surface, nextQuery)
}

const handleSearchInputKeydown = (event) => {
  const key = event?.key
  const resultsCount = displayedSearchResults.value.length

  if (!key) {
    return
  }

  if (key === 'Escape') {
    event.preventDefault()
    closeAllSearchPanels('escape')
    return
  }

  if (key === 'ArrowDown') {
    if (!resultsCount) {
      return
    }

    event.preventDefault()
    activeSearchResultIndex.value = (activeSearchResultIndex.value + 1) % resultsCount
    return
  }

  if (key === 'ArrowUp') {
    if (!resultsCount) {
      return
    }

    event.preventDefault()
    activeSearchResultIndex.value = activeSearchResultIndex.value <= 0
      ? resultsCount - 1
      : activeSearchResultIndex.value - 1
    return
  }

  if (key === 'Enter') {
    event.preventDefault()

    if (activeSearchResultIndex.value >= 0) {
      selectSearchResult(displayedSearchResults.value[activeSearchResultIndex.value])
      return
    }

    submitSearch(resolveActiveSearchSurface())
  }
}

const trackHeaderAction = (action) => {
  track('header_action_click', { area: 'header_main', action })
}

watch(
  () => route.fullPath,
  () => {
    closeDesktopMenu()
    closeAllSearchPanels('route_change')
    isMobileMenuOpen.value = false
  }
)

watch(
  [isAnySearchOpen, normalizedSearchQuery, searchPanel],
  () => {
    scheduleSearchResultsUpdate()
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  if (searchTimer) {
    clearTimeout(searchTimer)
    searchTimer = null
  }
})
</script>

<template>
  <header
    class="site-header sticky top-0 z-40 border-b border-[color:var(--color-outline)] bg-[rgba(251,246,240,0.92)] backdrop-blur-xl"
    style="padding-right: var(--scrollbar-compensation, 0px);"
  >
    <HeaderMain
      :brand-tagline="t('brand.tagline')"
      :tabs="headerTabs"
      :active-tab-key="activeDesktopTabKey"
      :utility-account-label="t('header.utilityAccount')"
      :utility-story-label="t('header.utilityStory')"
      :utility-wishlist-label="t('header.utilityWishlist')"
      :cart-label="t('common.cart')"
      :search-action-label="t('header.searchAction')"
      :mobile-menu-label="t('common.menu')"
      :cart-count="itemCount"
      :is-mobile-menu-open="isMobileMenuOpen"
      :is-desktop-search-open="isDesktopSearchOpen"
      :is-mobile-search-open="isMobileSearchOpen"
      @toggle-mobile-menu="toggleMobileMenu"
      @toggle-desktop-search="toggleDesktopSearch"
      @toggle-mobile-search="toggleMobileSearch"
      @select-tab="selectDesktopTab"
      @open-cart="handleOpenCart"
      @open-story="trackHeaderAction('open_story')"
      @open-wishlist="trackHeaderAction('open_wishlist')"
      @open-account="trackHeaderAction('open_account')"
    />

    <div class="site-header__desktop-panels hidden lg:block" @mouseleave="closeDesktopMenu">
      <HeaderMegamenu v-if="activeDesktopTab?.panel" :tab="activeDesktopTab" />
      <HeaderSearch
        v-else-if="isDesktopSearchOpen"
        :query="searchQuery"
        :placeholder="t('header.searchPlaceholder')"
        :action-label="t('header.searchAction')"
        :panel="searchPanel"
        :results="displayedSearchResults"
        :has-more-results="hasMoreSearchResults"
        :view-all-label="t('header.searchPanel.viewAllResults')"
        :search-state="searchState"
        :active-result-index="activeSearchResultIndex"
        :status-messages="searchStatusMessages"
        @update:query="searchQuery = $event"
        @submit="submitSearch"
        @input-keydown="handleSearchInputKeydown"
        @select-result="selectSearchResult"
        @view-all="viewAllSearchResults"
        @close="closeAllSearchPanels('close_button')"
      />
    </div>

    <HeaderMobileSearch
      v-if="isMobileSearchOpen"
      :query="searchQuery"
      :placeholder="t('header.searchPlaceholder')"
      :action-label="t('header.searchAction')"
      :panel="searchPanel"
      :results="displayedSearchResults"
      :has-more-results="hasMoreSearchResults"
      :view-all-label="t('header.searchPanel.viewAllResults')"
      :search-state="searchState"
      :active-result-index="activeSearchResultIndex"
      :status-messages="searchStatusMessages"
      @update:query="searchQuery = $event"
      @submit="submitSearch"
      @input-keydown="handleSearchInputKeydown"
      @select-result="selectSearchResult"
      @view-all="viewAllSearchResults"
      @close="closeAllSearchPanels('close_button')"
    />

    <HeaderMobileMenu
      v-if="isMobileMenuOpen"
      :tabs="headerTabs"
      :quick-links="quickLinks"
      :utility-story-label="t('header.utilityStory')"
      :utility-account-label="t('header.utilityAccount')"
      :cart-label="t('common.cart')"
      @close="isMobileMenuOpen = false"
      @open-cart="handleOpenCart"
    />
  </header>
</template>
