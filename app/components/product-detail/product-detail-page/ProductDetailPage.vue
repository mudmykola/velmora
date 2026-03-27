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
const isCharacteristicsOpen = ref(false)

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
} = useProductDetailPage({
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
const productSchema = computed(() => {
  if (!product.value) {
    return null
  }

  const imageUrls = (Array.isArray(galleryImages.value) ? galleryImages.value : [])
    .map((image) => image?.url)
    .filter(Boolean)

  const additionalProperty = (Array.isArray(characteristics.value) ? characteristics.value : [])
    .map((item) => ({
      '@type': 'PropertyValue',
      name: item.label,
      value: item.value
    }))

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.value.title,
    description: seoDescription.value,
    sku: productSku.value || undefined,
    brand: product.value.vendor
      ? {
          '@type': 'Brand',
          name: product.value.vendor
        }
      : undefined,
    image: imageUrls.length ? imageUrls : undefined,
    additionalProperty: additionalProperty.length ? additionalProperty : undefined,
    offers: {
      '@type': 'Offer',
      priceCurrency: displayedPrice.value?.currencyCode || 'UAH',
      price: displayedPrice.value?.amount || undefined,
      availability: isAvailableForSale.value ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: canonicalUrl.value
    }
  }
})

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

useHead(() => ({
  titleTemplate: (title) => title ? `${title} · Solmio` : 'Solmio',
  link: [
    {
      rel: 'canonical',
      href: canonicalUrl.value
    }
  ],
  script: productSchema.value
    ? [
        {
          type: 'application/ld+json',
          key: 'product-json-ld',
          children: JSON.stringify(productSchema.value)
        }
      ]
    : []
}))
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
        :characteristics="characteristics"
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
        @open-characteristics="isCharacteristicsOpen = true"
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

    <div
      v-if="isCharacteristicsOpen && characteristics.length"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 py-6 sm:px-5 sm:py-8"
      @click.self="isCharacteristicsOpen = false"
    >
      <div class="product-detail-page__characteristics-modal max-h-[min(80vh,38rem)] w-full max-w-[38rem] overflow-hidden rounded-[1rem] border border-[rgba(95,107,87,0.12)] bg-white shadow-[0_28px_80px_rgba(20,20,20,0.24)]">
        <div class="product-detail-page__characteristics-modal-header flex items-center justify-between gap-3 border-b border-[rgba(95,107,87,0.1)] px-4 py-3">
          <p class="text-[14px] font-semibold text-[color:var(--color-ink)]">
            {{ t('pages.productDetail.characteristicsTitle') }}
          </p>
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] text-[color:var(--color-ink-soft)] transition hover:text-[color:var(--color-ink)]"
            :aria-label="t('pages.productDetail.closeZoom')"
            @click="isCharacteristicsOpen = false"
          >
            <NuxtIcon name="ph:x" class="text-[15px]" />
          </button>
        </div>
        <div class="product-detail-page__characteristics-modal-body overflow-y-auto px-4 py-3">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="border-b border-[rgba(95,107,87,0.1)]">
                <th class="px-0 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-accent-deep)]">
                  {{ t('pages.productDetail.characteristicsTableName') }}
                </th>
                <th class="px-0 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-accent-deep)]">
                  {{ t('pages.productDetail.characteristicsTableValue') }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(item, index) in characteristics"
                :key="`${item.label}-${index}`"
                class="border-b border-[rgba(95,107,87,0.08)] last:border-b-0"
              >
                <td class="px-0 py-2.5 pr-4 align-top text-[12px] font-semibold text-[color:var(--color-ink)]">{{ item.label }}</td>
                <td class="px-0 py-2.5 align-top text-[12px] leading-6 text-[color:var(--color-ink-soft)]">{{ item.value }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
