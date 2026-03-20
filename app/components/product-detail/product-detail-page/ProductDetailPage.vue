<script setup>
import ProductDetailBreadcrumbs from '~/components/product-detail/product-detail-breadcrumbs/ProductDetailBreadcrumbs.vue'
import ProductDetailFaq from '~/components/product-detail/product-detail-faq/ProductDetailFaq.vue'
import ProductDetailOverview from '~/components/product-detail/product-detail-overview/ProductDetailOverview.vue'
import ProductDetailStickyBar from '~/components/product-detail/product-detail-sticky-bar/ProductDetailStickyBar.vue'
import ProductRail from '~/components/product/product-rail/ProductRail.vue'
import ReviewsSection from '~/components/reviews-section/ReviewsSection.vue'
import UiButton from '~/components/ui/button/UiButton.vue'
import UiSkeleton from '~/components/ui/skeleton/UiSkeleton.vue'
import { useProductDetailPage } from '~/composables/useProductDetailPage'
import { getProductBadgeTags } from '~/utils/product-badges'
import { formatProductMoney } from '~/utils/product-card'

const props = defineProps({
  handle: {
    type: String,
    required: true
  }
})

const { t, tm, rt, locale } = useI18n()
const thumbsSentinelRef = ref(null)
const isStickyVisible = ref(false)
const isZoomOpen = ref(false)

const {
  product,
  pending,
  error,
  quantity,
  giftWrapEnabled,
  selectedOptions,
  activeImageIndex,
  openDetailIds,
  expandedDetailIds,
  galleryImages,
  selectedImage,
  displayedPrice,
  displayedCompareAtPrice,
  isAvailableForSale,
  secondaryOptionLabel,
  availableSizes,
  productSku,
  breadcrumbs,
  ratingValue,
  reviewCount,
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
} = await useProductDetailPage({
  handle: computed(() => props.handle),
  t,
  tm,
  rt,
  locale
})

const localeCode = computed(() => locale.value === 'uk' ? 'uk-UA' : 'en-US')

const formattedPrice = computed(() => formatProductMoney(displayedPrice.value, localeCode.value))
const formattedCompareAtPrice = computed(() => formatProductMoney(displayedCompareAtPrice.value, localeCode.value))
const formattedSubtotal = computed(() => formatProductMoney({
  amount: subtotalWithCurrentSelection.value,
  currencyCode: displayedPrice.value?.currencyCode || 'UAH'
}, localeCode.value))

const savingsAmount = computed(() => {
  const current = Number(displayedPrice.value?.amount || 0)
  const compare = Number(displayedCompareAtPrice.value?.amount || 0)

  if (!current || !compare || compare <= current) {
    return ''
  }

  return formatProductMoney({
    amount: compare - current,
    currencyCode: displayedPrice.value?.currencyCode || 'UAH'
  }, localeCode.value)
})

const mediaBadgeTags = computed(() => getProductBadgeTags(product.value?.tags || []).slice(0, 3))

const getBadgeLabel = (tag) => {
  const badgeKey = String(tag || '').replace('badge:', '')
  return t(`home.featuredProducts.badges.${badgeKey}`)
}

const detailIcons = {
  description: 'ph:file-text',
  materials: 'ph:drop-half-bottom',
  delivery: 'ph:truck',
  returns: 'ph:arrows-left-right'
}

const updateStickyVisibility = () => {
  if (!import.meta.client || !thumbsSentinelRef.value) {
    isStickyVisible.value = false
    return
  }

  const threshold = thumbsSentinelRef.value.offsetTop + thumbsSentinelRef.value.offsetHeight + 24
  isStickyVisible.value = window.scrollY > threshold
}

onMounted(() => {
  updateStickyVisibility()
  window.addEventListener('scroll', updateStickyVisibility, { passive: true })
  window.addEventListener('resize', updateStickyVisibility)
})

watch([galleryImages, pending], async () => {
  if (!import.meta.client) {
    return
  }

  await nextTick()
  updateStickyVisibility()
}, { immediate: false })

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateStickyVisibility)
  window.removeEventListener('resize', updateStickyVisibility)
})

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value
})

useHead({
  titleTemplate: (title) => title ? `${title} · Solmio` : 'Solmio',
  link: [
    {
      rel: 'canonical',
      href: canonicalUrl
    }
  ]
})
</script>

<template>
  <section class="product-detail-page px-5 pb-12 pt-2 lg:px-8 lg:pt-3">
    <div class="product-detail-page__inner mx-auto max-w-9xl">
      <ProductDetailBreadcrumbs :items="breadcrumbs" />

      <div
        v-if="pending"
        class="grid gap-5 lg:grid-cols-[minmax(0,1.02fr)_minmax(23rem,0.98fr)]"
      >
        <div class="space-y-3">
          <UiSkeleton class="h-4 w-64 rounded-full" />
          <UiSkeleton class="aspect-[4/5] w-full rounded-[1.5rem]" />
        </div>
        <div class="space-y-4">
          <UiSkeleton class="h-5 w-28 rounded-full" />
          <UiSkeleton class="h-12 w-3/4 rounded-[1rem]" />
          <UiSkeleton class="h-32 rounded-[1.25rem]" />
          <UiSkeleton class="h-16 rounded-[1rem]" />
          <UiSkeleton class="h-28 rounded-[1rem]" />
        </div>
      </div>

      <div
        v-else-if="error || !product"
        class="rounded-[1.5rem] border border-[rgba(95,107,87,0.12)] bg-[rgba(248,243,237,0.72)] px-6 py-10 text-center"
      >
        <p class="eyebrow text-[color:var(--color-accent-deep)]">{{ t('pages.productDetail.eyebrow') }}</p>
        <h1 class="headline-serif mt-3 text-[32px] leading-[1.05] text-[color:var(--color-ink)]">
          {{ t('pages.productDetail.notFoundTitle') }}
        </h1>
        <p class="mx-auto mt-4 max-w-2xl text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
          {{ t('pages.productDetail.notFoundDescription') }}
        </p>
        <UiButton to="/collections" class="mt-6">
          {{ t('pages.productDetail.backToCollections') }}
        </UiButton>
      </div>

      <ProductDetailOverview
        v-else
        :t="t"
        :product="product"
        :gallery-images="galleryImages"
        :selected-image="selectedImage"
        :media-badge-tags="mediaBadgeTags"
        :get-badge-label="getBadgeLabel"
        :active-image-index="activeImageIndex"
        :quantity="quantity"
        :gift-wrap-enabled="giftWrapEnabled"
        :selected-options="selectedOptions"
        :displayed-price="displayedPrice"
        :displayed-compare-at-price="displayedCompareAtPrice"
        :formatted-price="formattedPrice"
        :formatted-compare-at-price="formattedCompareAtPrice"
        :savings-amount="savingsAmount"
        :is-available-for-sale="isAvailableForSale"
        :secondary-option-label="secondaryOptionLabel"
        :available-sizes="availableSizes"
        :product-sku="productSku"
        :rating-value="ratingValue"
        :review-count="reviewCount"
        :subtotal-label="t('pages.productDetail.shippingProgress.label', { amount: formattedSubtotal })"
        :free-shipping-progress="freeShippingProgress"
        :free-shipping-summary="freeShippingSummary"
        :highlight-items="highlightItems"
        :detail-sections="detailSections"
        :open-detail-ids="openDetailIds"
        :expanded-detail-ids="expandedDetailIds"
        :detail-icons="detailIcons"
        :thumbs-sentinel-ref="thumbsSentinelRef"
        :is-zoom-open="isZoomOpen"
        @set-active-image-index="setActiveImageIndex"
        @show-previous-image="showPreviousImage"
        @show-next-image="showNextImage"
        @set-zoom-open="isZoomOpen = $event"
        @set-color="setColor"
        @set-size="setSize"
        @set-quantity="setQuantity"
        @toggle-gift-wrap="giftWrapEnabled = !giftWrapEnabled"
        @add-to-cart="addSelectedProductToCart"
        @buy-now="buyNow"
        @toggle-detail="toggleDetail"
        @toggle-expanded-detail="toggleExpandedDetail"
      />

      <div
        v-if="!pending && !error && product"
        class="mt-8 space-y-8 lg:mt-10 lg:space-y-10"
      >
        <ReviewsSection
          v-if="reviewsSection.items.length"
          :section="reviewsSection"
          embedded
        />

        <ProductRail
          v-if="pending || relatedProducts.length"
          :section="relatedProductsSection"
          :products="relatedProducts"
          :empty-state="t('pages.productDetail.relatedProducts.emptyState')"
          :loading="pending"
          embedded
        />

        <ProductDetailFaq
          v-if="faqSection.items.length"
          :section="faqSection"
        />

        <ProductRail
          v-if="pending || recentlyViewedProducts.length"
          :section="recentlyViewedSection"
          :products="recentlyViewedProducts"
          :empty-state="t('pages.productDetail.recentlyViewed.emptyState')"
          :loading="pending"
          embedded
        />
      </div>
    </div>

    <ProductDetailStickyBar
      v-if="product && isStickyVisible"
      :product="product"
      :selected-image="selectedImage"
      :selected-options="selectedOptions"
      :formatted-price="formattedPrice"
      :formatted-compare-at-price="formattedCompareAtPrice"
      :button-label="t('pages.productDetail.stickyAddToCart')"
      @add-to-cart="addSelectedProductToCart"
    />

    <div
      v-if="isZoomOpen && selectedImage"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 sm:px-5 sm:py-8"
      @click.self="isZoomOpen = false"
    >
      <button
        type="button"
        class="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[color:var(--color-ink)]"
        :aria-label="t('pages.productDetail.closeZoom')"
        @click="isZoomOpen = false"
      >
        <NuxtIcon name="ph:x" class="text-[18px]" />
      </button>
      <img
        :src="selectedImage.url"
        :alt="selectedImage.altText || product.title"
        class="max-h-full max-w-full rounded-[1rem] object-contain"
      >
    </div>
  </section>
</template>
