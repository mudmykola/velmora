<script setup>
import ProductCard from '~/components/product/product-card/ProductCard.vue'
import UiProductCardSkeleton from '~/components/ui/skeleton/UiProductCardSkeleton.vue'
import UiSkeleton from '~/components/ui/skeleton/UiSkeleton.vue'

const props = defineProps({
  collection: {
    type: Object,
    default: null
  },
  collectionImage: {
    type: Object,
    default: null
  },
  collectionDescription: {
    type: String,
    default: ''
  },
  pending: {
    type: Boolean,
    default: false
  },
  error: {
    type: Object,
    default: null
  },
  activeFilter: {
    type: String,
    default: 'all'
  },
  activeSort: {
    type: String,
    default: 'popular'
  },
  activeColors: {
    type: Array,
    default: () => []
  },
  activeSizes: {
    type: Array,
    default: () => []
  },
  activePackagings: {
    type: Array,
    default: () => []
  },
  filterOptions: {
    type: Array,
    default: () => []
  },
  colorFacetOptions: {
    type: Array,
    default: () => []
  },
  sizeFacetOptions: {
    type: Array,
    default: () => []
  },
  packagingFacetOptions: {
    type: Array,
    default: () => []
  },
  products: {
    type: Array,
    default: () => []
  },
  breadcrumbs: {
    type: Array,
    default: () => []
  },
  getProductSelection: {
    type: Function,
    required: true
  },
  getSelectedVariant: {
    type: Function,
    required: true
  },
  getDisplayedImage: {
    type: Function,
    required: true
  },
  getSecondaryImage: {
    type: Function,
    required: true
  },
  getDisplayedPrice: {
    type: Function,
    required: true
  },
  getDisplayedCompareAtPrice: {
    type: Function,
    required: true
  },
  getAvailableSizes: {
    type: Function,
    required: true
  },
  getSecondaryOptionText: {
    type: Function,
    required: true
  }
})

const emit = defineEmits(['update:activeFilter', 'update:activeSort', 'toggle-facet', 'clear-facets', 'set-color', 'set-size', 'add-to-cart'])

const { t, tm, rt } = useI18n()
const isFiltersDrawerOpen = ref(false)

const TRUST_ICON_FALLBACKS = ['ph:leaf', 'ph:seal-check', 'ph:truck', 'ph:arrows-left-right']

const resolveTrustIcon = (iconValue, index) => {
  const icon = typeof iconValue === 'string' ? iconValue : rt(iconValue || '')
  return String(icon || TRUST_ICON_FALLBACKS[index] || 'ph:seal-check')
}

const trustItems = computed(() => {
  const source = tm('pages.collectionDetail.trustItems')

  return Array.isArray(source)
    ? source.map((item, index) => ({
        icon: resolveTrustIcon(item?.icon, index),
        title: rt(item?.title),
        description: rt(item?.description)
      }))
    : []
})

const hasAvailableProducts = computed(() => {
  const collectionProducts = props.collection?.products || []

  if (!collectionProducts.length) {
    return false
  }

  return collectionProducts.some((product) => product?.availableForSale)
})

const sortOptions = computed(() => {
  return [
    { value: 'popular', label: t('pages.collectionDetail.sort.popular') },
    { value: 'price-asc', label: t('pages.collectionDetail.sort.priceAsc') },
    { value: 'price-desc', label: t('pages.collectionDetail.sort.priceDesc') },
    { value: 'title', label: t('pages.collectionDetail.sort.title') }
  ]
})

const activeFilterOption = computed(() => {
  return props.filterOptions.find((option) => option.key === props.activeFilter) || props.filterOptions[0] || null
})

const activeSortOption = computed(() => {
  return sortOptions.value.find((option) => option.value === props.activeSort) || sortOptions.value[0] || null
})

const facetSummary = computed(() => {
  return props.activeColors.length + props.activeSizes.length + props.activePackagings.length
})

const closeFiltersDrawer = () => {
  isFiltersDrawerOpen.value = false
}

const applyFilter = (filterKey) => {
  emit('update:activeFilter', filterKey)
}

const applySort = (sortValue) => {
  emit('update:activeSort', sortValue)
}

const toggleFacet = (facetKey, value) => {
  emit('toggle-facet', facetKey, value)
}
</script>

<template>
  <section class="collection-detail-page px-5 pb-14 pt-4 lg:px-8 lg:pb-20">
    <div class="collection-detail-page__inner mx-auto max-w-9xl">
      <nav class="collection-detail-page__breadcrumbs mb-4 flex flex-wrap items-center gap-2 text-[12px] text-[color:var(--color-ink-soft)]">
        <template v-for="(item, index) in breadcrumbs" :key="item.href || item.label">
          <NuxtLink
            v-if="index < breadcrumbs.length - 1"
            :to="item.href"
            class="collection-detail-page__breadcrumbs-link transition hover:text-[color:var(--color-ink)]"
          >
            {{ item.label }}
          </NuxtLink>
          <span v-else class="collection-detail-page__breadcrumbs-current font-medium text-[color:var(--color-ink)]">{{ item.label }}</span>
          <NuxtIcon
            v-if="index < breadcrumbs.length - 1"
            name="ph:caret-right"
            class="collection-detail-page__breadcrumbs-separator text-[11px] text-[color:var(--color-ink-soft)]"
          />
        </template>
      </nav>

      <div
        v-if="pending"
        class="collection-detail-page__hero overflow-hidden rounded-[1.65rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(241,239,232,0.72)] lg:h-[12.5rem]"
      >
        <div class="collection-detail-page__hero-grid grid gap-0 lg:h-full lg:grid-cols-[minmax(0,1fr)_minmax(12rem,0.42fr)]">
          <div class="px-4 py-3.5 sm:px-5 sm:py-4 lg:flex lg:h-full lg:flex-col lg:justify-center lg:px-6 lg:py-3">
            <UiSkeleton class="h-3.5 w-28 rounded-full" />
            <UiSkeleton class="mt-2 h-10 w-2/3 max-w-[18rem]" />
            <UiSkeleton class="mt-2 h-4 w-full max-w-[30rem]" />
            <UiSkeleton class="mt-2 h-4 w-2/3 max-w-[22rem]" />
            <div class="mt-3 flex gap-2">
              <UiSkeleton class="h-7 w-24 rounded-full" />
              <UiSkeleton class="h-7 w-20 rounded-full" />
            </div>
          </div>

          <UiSkeleton class="min-h-[7.5rem] rounded-none sm:min-h-[8.5rem] lg:h-full lg:min-h-0" />
        </div>
      </div>

      <div
        v-else-if="collection"
        class="collection-detail-page__hero overflow-hidden rounded-[1.65rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(241,239,232,0.72)] lg:h-[12.5rem]"
      >
        <div class="collection-detail-page__hero-grid grid gap-0 lg:h-full lg:grid-cols-[minmax(0,1fr)_minmax(12rem,0.42fr)]">
          <div class="collection-detail-page__hero-copy px-4 py-3.5 sm:px-5 sm:py-4 lg:flex lg:h-full lg:flex-col lg:justify-center lg:px-6 lg:py-3">
            <p class="collection-detail-page__hero-kicker text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
              {{ t('pages.collectionDetail.heroKicker') }}
            </p>
            <h1 class="collection-detail-page__hero-title headline-serif mt-1.5 max-w-[16ch] text-[24px] leading-[1] text-[color:var(--color-ink)] sm:text-[28px] lg:text-[2rem]">
              {{ collection.title }}
            </h1>
            <p class="collection-detail-page__hero-description mt-1.5 max-w-[34rem] text-[12px] leading-5 text-[color:var(--color-ink-soft)] line-clamp-2">
              {{ collectionDescription }}
            </p>

            <div class="collection-detail-page__hero-meta mt-2 flex flex-wrap gap-1.5">
              <span class="collection-detail-page__hero-meta-pill collection-detail-page__hero-meta-pill--count rounded-full bg-[color:var(--color-ink)] px-2.5 py-1 text-[10px] font-semibold text-white">
                {{ t('pages.collectionDetail.productCount', { count: collection.productsCount }) }}
              </span>
              <span
                v-if="hasAvailableProducts"
                class="collection-detail-page__hero-meta-pill collection-detail-page__hero-meta-pill--stock rounded-full bg-[rgba(29,158,117,0.12)] px-2.5 py-1 text-[10px] font-semibold text-[color:var(--color-success,#1D9E75)]"
              >
                {{ t('pages.collectionDetail.inStockBadge') }}
              </span>
            </div>
          </div>

          <div class="collection-detail-page__hero-media relative min-h-[7.5rem] overflow-hidden border-t border-[rgba(95,107,87,0.08)] bg-[rgba(211,209,199,0.42)] sm:min-h-[8.5rem] lg:h-full lg:min-h-0 lg:border-l lg:border-t-0">
            <img
              v-if="collectionImage?.url"
              :src="collectionImage.url"
              :alt="collectionImage.altText || collection.title"
              class="collection-detail-page__hero-image h-full w-full object-cover object-top"
            >
            <div v-else class="collection-detail-page__hero-placeholder absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.38),transparent_40%),linear-gradient(135deg,rgba(211,209,199,0.6),rgba(241,239,232,0.92))]" />
          </div>
        </div>
      </div>

      <div
        v-if="pending"
        class="collection-detail-page__trust relative z-20 mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div
          v-for="index in 4"
          :key="`trust-skeleton-${index}`"
          class="rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.72)] px-3 py-2.5"
        >
          <div class="flex items-center justify-between gap-2">
            <div class="flex min-w-0 items-center gap-2.5">
              <UiSkeleton class="h-8 w-8 rounded-[0.75rem]" />
              <UiSkeleton class="h-4 w-28" />
            </div>
            <UiSkeleton class="h-6 w-6 rounded-full" />
          </div>
        </div>
      </div>

      <div v-else class="collection-detail-page__trust relative z-20 mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in trustItems"
          :key="item.title"
          class="collection-detail-page__trust-item group relative z-0 rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.72)] px-3 py-2.5 text-left transition group-hover:z-30 group-focus-within:z-30"
        >
          <div class="collection-detail-page__trust-copy flex min-w-0 items-center justify-between gap-2">
            <div class="collection-detail-page__trust-main flex min-w-0 items-center gap-2.5">
              <div class="collection-detail-page__trust-icon inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.75rem] bg-[rgba(231,220,207,0.45)] text-[color:var(--color-accent-deep)]">
                <NuxtIcon :name="item.icon" class="text-[16px]" />
              </div>
              <p class="collection-detail-page__trust-title text-[12px] font-semibold leading-4 text-[color:var(--color-ink)]">
                {{ item.title }}
              </p>
            </div>

            <button
              type="button"
              class="collection-detail-page__trust-info inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-white/86 text-[color:var(--color-ink-soft)] transition hover:text-[color:var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(95,107,87,0.18)]"
              :aria-label="item.title"
            >
              <NuxtIcon name="ph:info" class="text-[13px]" />
            </button>
          </div>

          <div
            class="collection-detail-page__trust-tooltip pointer-events-none absolute bottom-[calc(100%+0.5rem)] left-0 right-0 z-40 rounded-[0.9rem] border border-[rgba(95,107,87,0.12)] bg-[rgba(255,250,244,0.98)] p-3 text-[12px] leading-5 text-[color:var(--color-ink)] opacity-0 shadow-[0_18px_40px_rgba(28,34,26,0.18)] backdrop-blur-md transition duration-150 ease-out group-hover:opacity-100 group-focus-within:opacity-100"
          >
            {{ item.description }}
          </div>
        </div>
      </div>

      <div class="collection-detail-page__toolbar relative z-10 mt-4 rounded-[1.3rem] border border-[rgba(95,107,87,0.08)] bg-white/80 px-4 py-4">
        <div class="collection-detail-page__toolbar-inner flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div class="collection-detail-page__toolbar-copy min-w-0">
            <p class="collection-detail-page__toolbar-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
              {{ t('pages.collectionDetail.toolbar.label') }}
            </p>
            <div class="collection-detail-page__toolbar-summary mt-2 flex flex-wrap items-center gap-2">
              <span class="collection-detail-page__toolbar-pill rounded-full border border-[rgba(95,107,87,0.12)] bg-[rgba(248,243,237,0.88)] px-3 py-1.5 text-[12px] font-medium text-[color:var(--color-ink)]">
                {{ activeFilterOption?.label || t('pages.collectionDetail.filters.all') }}
              </span>
              <span class="collection-detail-page__toolbar-pill rounded-full border border-[rgba(95,107,87,0.12)] bg-white px-3 py-1.5 text-[12px] font-medium text-[color:var(--color-ink-soft)]">
                {{ activeSortOption?.label || t('pages.collectionDetail.sort.popular') }}
              </span>
              <span
                v-if="facetSummary"
                class="collection-detail-page__toolbar-pill rounded-full border border-[rgba(95,107,87,0.12)] bg-white px-3 py-1.5 text-[12px] font-medium text-[color:var(--color-ink-soft)]"
              >
                {{ t('pages.collectionDetail.toolbar.facetsSelected', { count: facetSummary }) }}
              </span>
            </div>
          </div>

          <button
            type="button"
            class="collection-detail-page__toolbar-trigger inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(95,107,87,0.12)] bg-[color:var(--color-ink)] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:opacity-90"
            @click="isFiltersDrawerOpen = true"
          >
            <NuxtIcon name="ph:squares-four" class="text-[15px]" />
            <span>{{ t('pages.collectionDetail.toolbar.action') }}</span>
          </button>
        </div>
      </div>

      <div v-if="pending" class="collection-detail-page__grid mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <UiProductCardSkeleton
          v-for="index in 8"
          :key="`grid-skeleton-${index}`"
          mode="grid"
        />
      </div>

      <div v-else-if="error || !collection" class="collection-detail-page__state collection-detail-page__state--error mt-6 rounded-[1.5rem] border border-[rgba(95,107,87,0.08)] bg-white/80 px-6 py-10 text-center">
        <p class="collection-detail-page__state-title text-[16px] font-medium text-[color:var(--color-ink)]">{{ t('pages.collectionDetail.notFoundTitle') }}</p>
        <p class="collection-detail-page__state-description mt-2 text-[14px] leading-7 text-[color:var(--color-ink-soft)]">{{ t('pages.collectionDetail.notFoundDescription') }}</p>
      </div>

      <div v-else-if="products.length" class="collection-detail-page__grid mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          class="collection-detail-page__card"
          :product="product"
          :selection="getProductSelection(product)"
          :displayed-image="getDisplayedImage(product)"
          :secondary-image="getSecondaryImage(product)"
          :displayed-price="getDisplayedPrice(product)"
          :displayed-compare-at-price="getDisplayedCompareAtPrice(product)"
          :available-sizes="getAvailableSizes(product)"
          :secondary-option-text="getSecondaryOptionText(product)"
          :available-for-sale="getSelectedVariant(product)?.availableForSale ?? product.availableForSale"
          mode="grid"
          @set-color="emit('set-color', product, $event)"
          @set-size="emit('set-size', product, $event)"
          @add-to-cart="emit('add-to-cart', product)"
        />
      </div>

      <div v-else class="collection-detail-page__empty mt-6 rounded-[1.5rem] border border-[rgba(95,107,87,0.08)] bg-white/80 px-6 py-10 text-center">
        <p class="collection-detail-page__empty-eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
          {{ t('pages.collectionDetail.empty.eyebrow') }}
        </p>
        <h2 class="collection-detail-page__empty-title headline-serif mt-3 text-[28px] text-[color:var(--color-ink)]">
          {{ t('pages.collectionDetail.empty.title') }}
        </h2>
        <p class="collection-detail-page__empty-description mx-auto mt-3 max-w-[42rem] text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
          {{ t('pages.collectionDetail.empty.description') }}
        </p>
        <NuxtLink
          to="/collections"
          class="collection-detail-page__empty-link mt-5 inline-flex items-center gap-2 rounded-full border border-[rgba(95,107,87,0.12)] bg-[color:var(--color-ink)] px-5 py-3 text-[13px] font-semibold text-white transition hover:opacity-90"
        >
          <span>{{ t('pages.collectionDetail.empty.action') }}</span>
          <NuxtIcon name="ph:arrow-right" class="text-[15px]" />
        </NuxtLink>
      </div>

      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isFiltersDrawerOpen"
          class="collection-detail-page__filters-overlay fixed inset-0 z-40 bg-[rgba(27,30,26,0.32)] backdrop-blur-[2px]"
          @click="closeFiltersDrawer"
        />
      </Transition>

      <Transition
        enter-active-class="transition duration-250 ease-out"
        enter-from-class="translate-x-full opacity-0"
        enter-to-class="translate-x-0 opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="translate-x-0 opacity-100"
        leave-to-class="translate-x-full opacity-0"
      >
        <aside
          v-if="isFiltersDrawerOpen"
          class="collection-detail-page__filters-drawer fixed right-0 top-0 z-50 flex h-dvh w-full max-w-[24rem] flex-col border-l border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.98)] shadow-[0_24px_80px_rgba(28,34,26,0.18)]"
        >
          <div class="collection-detail-page__filters-drawer-head flex items-center justify-between border-b border-[rgba(95,107,87,0.08)] px-4 py-3">
            <div>
              <p class="collection-detail-page__filters-drawer-eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
                {{ t('pages.collectionDetail.toolbar.label') }}
              </p>
              <h2 class="collection-detail-page__filters-drawer-title mt-1 text-[16px] font-semibold text-[color:var(--color-ink)]">
                {{ t('pages.collectionDetail.toolbar.action') }}
              </h2>
            </div>

            <button
              type="button"
              class="collection-detail-page__filters-drawer-close inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-white text-[color:var(--color-ink)]"
              @click="closeFiltersDrawer"
            >
              <NuxtIcon name="ph:x" class="text-[18px]" />
            </button>
          </div>

          <div class="collection-detail-page__filters-drawer-body flex-1 overflow-y-auto px-4 py-4">
            <section class="collection-detail-page__filters-section">
              <p class="collection-detail-page__filters-section-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
                {{ t('pages.collectionDetail.filters.label') }}
              </p>
              <div class="collection-detail-page__filters-list mt-2.5 grid grid-cols-2 gap-2">
                <button
                  v-for="filter in filterOptions"
                  :key="filter.key"
                  type="button"
                  class="collection-detail-page__filters-option flex items-center justify-between rounded-[0.95rem] border px-3 py-2.5 text-left text-[12px] font-medium transition"
                  :class="filter.key === activeFilter ? 'border-[color:var(--color-ink)] bg-[color:var(--color-ink)] text-white' : 'border-[rgba(95,107,87,0.12)] bg-white text-[color:var(--color-ink)]'"
                  @click="applyFilter(filter.key)"
                >
                  <span>{{ filter.label }}</span>
                  <span class="opacity-70">{{ filter.count }}</span>
                </button>
              </div>
            </section>

            <section v-if="colorFacetOptions.length" class="collection-detail-page__filters-section mt-5">
              <p class="collection-detail-page__filters-section-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
                {{ t('pages.collectionDetail.facets.colors') }}
              </p>
              <div class="collection-detail-page__facets-list mt-2.5 flex flex-wrap gap-1.5">
                <button
                  v-for="color in colorFacetOptions"
                  :key="color"
                  type="button"
                  class="collection-detail-page__facet rounded-full border px-3 py-1.5 text-[11px] font-medium transition"
                  :class="activeColors.includes(color) ? 'border-[color:var(--color-ink)] bg-[color:var(--color-ink)] text-white' : 'border-[rgba(95,107,87,0.12)] bg-white text-[color:var(--color-ink)]'"
                  @click="toggleFacet('colors', color)"
                >
                  {{ color }}
                </button>
              </div>
            </section>

            <section v-if="sizeFacetOptions.length" class="collection-detail-page__filters-section mt-5">
              <p class="collection-detail-page__filters-section-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
                {{ t('pages.collectionDetail.facets.sizes') }}
              </p>
              <div class="collection-detail-page__facets-list mt-2.5 flex flex-wrap gap-1.5">
                <button
                  v-for="size in sizeFacetOptions"
                  :key="size"
                  type="button"
                  class="collection-detail-page__facet rounded-full border px-3 py-1.5 text-[11px] font-medium transition"
                  :class="activeSizes.includes(size) ? 'border-[color:var(--color-ink)] bg-[color:var(--color-ink)] text-white' : 'border-[rgba(95,107,87,0.12)] bg-white text-[color:var(--color-ink)]'"
                  @click="toggleFacet('sizes', size)"
                >
                  {{ size }}
                </button>
              </div>
            </section>

            <section v-if="packagingFacetOptions.length" class="collection-detail-page__filters-section mt-5">
              <p class="collection-detail-page__filters-section-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
                {{ t('pages.collectionDetail.facets.packaging') }}
              </p>
              <div class="collection-detail-page__facets-list mt-2.5 flex flex-wrap gap-1.5">
                <button
                  v-for="packaging in packagingFacetOptions"
                  :key="packaging"
                  type="button"
                  class="collection-detail-page__facet rounded-full border px-3 py-1.5 text-[11px] font-medium transition"
                  :class="activePackagings.includes(packaging) ? 'border-[color:var(--color-ink)] bg-[color:var(--color-ink)] text-white' : 'border-[rgba(95,107,87,0.12)] bg-white text-[color:var(--color-ink)]'"
                  @click="toggleFacet('packagings', packaging)"
                >
                  {{ packaging }}
                </button>
              </div>
            </section>

            <section class="collection-detail-page__filters-section mt-5">
              <p class="collection-detail-page__filters-section-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
                {{ t('pages.collectionDetail.sort.label') }}
              </p>
              <div class="collection-detail-page__sort-list mt-2.5 grid grid-cols-2 gap-2">
                <button
                  v-for="option in sortOptions"
                  :key="option.value"
                  type="button"
                  class="collection-detail-page__sort-option rounded-[0.95rem] border px-3 py-2.5 text-left text-[12px] font-medium transition"
                  :class="option.value === activeSort ? 'border-[color:var(--color-ink)] bg-[rgba(95,107,87,0.08)] text-[color:var(--color-ink)]' : 'border-[rgba(95,107,87,0.12)] bg-white text-[color:var(--color-ink-soft)]'"
                  @click="applySort(option.value)"
                >
                  {{ option.label }}
                </button>
              </div>
            </section>
          </div>

          <div class="collection-detail-page__filters-drawer-foot border-t border-[rgba(95,107,87,0.08)] px-4 py-3">
            <div class="flex gap-3">
              <button
                type="button"
                class="collection-detail-page__filters-drawer-reset inline-flex flex-1 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-white px-4 py-2.5 text-[12px] font-semibold text-[color:var(--color-ink)] transition hover:border-[rgba(95,107,87,0.22)]"
                @click="emit('clear-facets')"
              >
                {{ t('pages.collectionDetail.toolbar.reset') }}
              </button>
              <button
                type="button"
                class="collection-detail-page__filters-drawer-done inline-flex flex-1 items-center justify-center rounded-full bg-[color:var(--color-ink)] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:opacity-90"
                @click="closeFiltersDrawer"
              >
                {{ t('pages.collectionDetail.toolbar.done') }}
              </button>
            </div>
          </div>
        </aside>
      </Transition>
    </div>
  </section>
</template>
