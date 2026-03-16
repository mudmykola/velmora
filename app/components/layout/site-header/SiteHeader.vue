<script setup>
import HeaderMain from '../header-main/HeaderMain.vue'
import HeaderMegamenu from '../header-megamenu/HeaderMegamenu.vue'
import HeaderMobileMenu from '../header-mobile-menu/HeaderMobileMenu.vue'
import HeaderMobileSearch from '../header-mobile-search/HeaderMobileSearch.vue'
import HeaderSearch from '../header-search/HeaderSearch.vue'
import { useCartDrawer } from '~/composables/useCartDrawer'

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
    closeLabel: resolveText(source?.closeLabel) || t('common.menu')
  }
})

const activeDesktopTab = computed(() => {
  return headerTabs.value.find((tab) => tab.key === activeDesktopTabKey.value) || null
})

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
  isDesktopSearchOpen.value = !isDesktopSearchOpen.value

  if (isDesktopSearchOpen.value) {
    activeDesktopTabKey.value = ''
  }
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value

  if (isMobileMenuOpen.value) {
    isMobileSearchOpen.value = false
  }
}

const toggleMobileSearch = () => {
  isMobileSearchOpen.value = !isMobileSearchOpen.value

  if (isMobileSearchOpen.value) {
    isMobileMenuOpen.value = false
  }
}

const handleOpenCart = () => {
  closeDesktopMenu()
  isDesktopSearchOpen.value = false
  isMobileMenuOpen.value = false
  isMobileSearchOpen.value = false
  emit('open-cart')
}

const submitSearch = () => {
  const normalizedQuery = searchQuery.value.trim()

  router.push({
    path: '/collections',
    query: normalizedQuery ? { search: normalizedQuery } : {}
  })

  isMobileMenuOpen.value = false
  isMobileSearchOpen.value = false
  isDesktopSearchOpen.value = false
}

watch(
  () => route.fullPath,
  () => {
    closeDesktopMenu()
    isDesktopSearchOpen.value = false
    isMobileMenuOpen.value = false
    isMobileSearchOpen.value = false
  }
)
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
    />

    <div class="site-header__desktop-panels hidden lg:block" @mouseleave="closeDesktopMenu">
      <HeaderMegamenu v-if="activeDesktopTab?.panel" :tab="activeDesktopTab" />
      <HeaderSearch
        v-else-if="isDesktopSearchOpen"
        :query="searchQuery"
        :placeholder="t('header.searchPlaceholder')"
        :action-label="t('header.searchAction')"
        :panel="searchPanel"
        @update:query="searchQuery = $event"
        @submit="submitSearch"
        @close="isDesktopSearchOpen = false"
      />
    </div>

    <HeaderMobileSearch
      v-if="isMobileSearchOpen"
      :query="searchQuery"
      :placeholder="t('header.searchPlaceholder')"
      :action-label="t('header.searchAction')"
      :panel="searchPanel"
      @update:query="searchQuery = $event"
      @submit="submitSearch"
      @close="isMobileSearchOpen = false"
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
