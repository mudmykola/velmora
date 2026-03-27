<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'
import { getProductBadgeClass } from '~/utils/product-badges'

defineProps({
  t: {
    type: Function,
    required: true
  },
  product: {
    type: Object,
    required: true
  },
  galleryImages: {
    type: Array,
    required: true
  },
  selectedImage: {
    type: Object,
    default: null
  },
  mediaBadgeTags: {
    type: Array,
    required: true
  },
  getBadgeLabel: {
    type: Function,
    required: true
  },
  activeImageIndex: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  giftWrapEnabled: {
    type: Boolean,
    required: true
  },
  selectedOptions: {
    type: Object,
    required: true
  },
  displayedPrice: {
    type: Object,
    default: null
  },
  displayedCompareAtPrice: {
    type: Object,
    default: null
  },
  formattedPrice: {
    type: String,
    required: true
  },
  formattedCompareAtPrice: {
    type: String,
    default: ''
  },
  savingsAmount: {
    type: String,
    default: ''
  },
  isAvailableForSale: {
    type: Boolean,
    required: true
  },
  secondaryOptionLabel: {
    type: String,
    default: ''
  },
  availableSizes: {
    type: Array,
    required: true
  },
  productSku: {
    type: String,
    default: ''
  },
  ratingValue: {
    type: String,
    required: true
  },
  reviewCount: {
    type: Number,
    required: true
  },
  characteristics: {
    type: Array,
    required: true
  },
  subtotalLabel: {
    type: String,
    required: true
  },
  freeShippingProgress: {
    type: Number,
    required: true
  },
  freeShippingSummary: {
    type: String,
    required: true
  },
  highlightItems: {
    type: Array,
    required: true
  },
  detailSections: {
    type: Array,
    required: true
  },
  openDetailIds: {
    type: Array,
    required: true
  },
  expandedDetailIds: {
    type: Array,
    required: true
  },
  detailIcons: {
    type: Object,
    required: true
  },
  thumbsSentinelRef: {
    default: null
  },
  isZoomOpen: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits([
  'set-active-image-index',
  'show-previous-image',
  'show-next-image',
  'set-zoom-open',
  'set-color',
  'set-size',
  'set-quantity',
  'toggle-gift-wrap',
  'add-to-cart',
  'buy-now',
  'toggle-detail',
  'toggle-expanded-detail',
  'open-characteristics'
])

const parseDetailLines = (content = '') => {
  return String(content || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

const parseMaterialsRows = (content = '') => {
  return parseDetailLines(content).map((line) => {
    const separatorIndex = line.indexOf(':')

    if (separatorIndex === -1) {
      return {
        label: '',
        value: line
      }
    }

    return {
      label: line.slice(0, separatorIndex).trim(),
      value: line.slice(separatorIndex + 1).trim()
    }
  })
}

const getColorSwatchStyle = (product, color) => {
  const swatchSource = product?.colorSwatches?.[color]

  if (typeof swatchSource === 'string' && swatchSource.startsWith('image:')) {
    const imageUrl = swatchSource.slice('image:'.length)

    return {
      backgroundImage: `url(${imageUrl})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundColor: 'transparent'
    }
  }

  return {
    backgroundColor: typeof swatchSource === 'string' && swatchSource ? swatchSource : '#d7cec2'
  }
}
</script>

<template>
  <div class="grid gap-3 lg:grid-cols-[auto_minmax(22rem,1fr)] lg:items-start lg:justify-start xl:gap-4">
    <div class="product-detail-page__gallery lg:min-w-0">
      <div class="grid gap-2 lg:grid-cols-[4rem_auto] lg:items-start lg:justify-start">
        <div
          v-if="galleryImages.length > 1"
          :ref="thumbsSentinelRef"
          class="order-2 grid grid-cols-5 gap-2 lg:order-1 lg:sticky lg:top-24 lg:grid-cols-1"
        >
          <button
            v-for="(image, index) in galleryImages.slice(0, 5)"
            :key="image.url"
            type="button"
            class="overflow-hidden rounded-[0.8rem] border bg-[rgba(248,243,237,0.56)]"
            :class="index === activeImageIndex ? 'border-[color:var(--color-ink)]' : 'border-[rgba(95,107,87,0.12)]'"
            @click="emit('set-active-image-index', index)"
          >
            <img :src="image.url" :alt="image.altText || product.title" class="aspect-square h-full w-full object-cover">
          </button>
        </div>

        <div class="relative order-1 overflow-hidden rounded-[1rem] bg-white lg:order-2 lg:w-fit">
          <div class="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
            <span
              v-for="tag in mediaBadgeTags"
              :key="tag"
              class="inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold shadow-[0_8px_22px_rgba(44,44,42,0.08)]"
              :class="getProductBadgeClass(tag)"
            >
              {{ getBadgeLabel(tag) }}
            </span>
          </div>

          <div class="absolute right-3 top-3 z-10 flex items-center gap-1.5">
            <button
              type="button"
              class="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-white/90 text-[color:var(--color-ink)]"
              :aria-label="t('pages.productDetail.zoomImage')"
              @click="emit('set-zoom-open', true)"
            >
              <NuxtIcon name="ph:magnifying-glass-plus" class="text-[16px]" />
            </button>
          </div>

          <button
            v-if="galleryImages.length > 1"
            type="button"
            class="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-white/90 text-[color:var(--color-ink)]"
            :aria-label="t('pages.productDetail.previousImage')"
            @click="emit('show-previous-image')"
          >
            <NuxtIcon name="ph:caret-left" class="text-[16px]" />
          </button>

          <button
            v-if="galleryImages.length > 1"
            type="button"
            class="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-white/90 text-[color:var(--color-ink)]"
            :aria-label="t('pages.productDetail.nextImage')"
            @click="emit('show-next-image')"
          >
            <NuxtIcon name="ph:caret-right" class="text-[16px]" />
          </button>

          <div class="aspect-[4/5] min-h-[20rem] sm:min-h-[26rem] lg:w-[min(100%,38rem)] lg:min-w-[31rem] lg:max-w-[40rem] lg:h-[calc(100svh-13.5rem)] lg:min-h-[31rem] lg:max-h-[43rem] xl:w-[40rem]">
            <img
              v-if="selectedImage"
              :src="selectedImage.url"
              :alt="selectedImage.altText || product.title"
              class="h-full w-full object-cover object-center"
            >
            <div
              v-else
              class="flex h-full items-end bg-[linear-gradient(135deg,rgba(231,220,207,0.72),rgba(248,243,237,0.98))] p-6"
            >
              <span class="eyebrow text-[color:var(--color-accent-deep)]">Solmio</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="product-detail-page__summary lg:min-w-0">
      <div class="rounded-[1rem] border border-[rgba(95,107,87,0.1)] bg-[rgba(255,255,255,0.9)] p-3 shadow-[0_18px_50px_rgba(44,44,42,0.06)] lg:p-3.5">
        <p class="eyebrow text-[color:var(--color-accent-deep)]">
          {{ product.vendor || 'Solmio' }}
          <span v-if="product.productType">· {{ product.productType }}</span>
        </p>

        <h1 class="headline-serif mt-1 text-[20px] leading-[1.02] text-[color:var(--color-ink)] sm:text-[22px] lg:text-[26px]">
          {{ product.title }}
        </h1>

        <div class="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-[color:var(--color-ink-soft)]">
          <div class="inline-flex items-center gap-2">
            <div class="flex items-center gap-0.5 text-[#EF9F27]">
              <NuxtIcon v-for="star in 5" :key="star" name="ph:star-fill" class="text-[13px]" />
            </div>
            <span class="font-semibold text-[color:var(--color-ink)]">{{ ratingValue }}</span>
            <span>({{ reviewCount }})</span>
          </div>

          <span class="h-4 w-px bg-[rgba(95,107,87,0.14)]" />

          <p
            class="inline-flex items-center gap-2"
            :class="isAvailableForSale ? 'text-[color:var(--color-success,#1D9E75)]' : 'text-[color:var(--color-ink-soft)]'"
          >
            <span
              class="h-2 w-2 rounded-full"
              :class="isAvailableForSale ? 'bg-[color:var(--color-success,#1D9E75)]' : 'bg-[color:var(--color-ink-soft)]'"
            />
            {{ isAvailableForSale ? t('pages.productDetail.inStock') : t('pages.productDetail.soldOut') }}
          </p>
        </div>

        <div class="mt-2.5 flex flex-wrap items-end gap-2">
          <p class="text-[22px] font-semibold leading-none text-[color:var(--color-ink)] lg:text-[24px]">
            {{ formattedPrice }}
          </p>
          <p
            v-if="formattedCompareAtPrice"
            class="pb-0.5 text-[14px] text-[color:var(--color-ink-soft)] line-through"
          >
            {{ formattedCompareAtPrice }}
          </p>
          <span
            v-if="savingsAmount"
            class="inline-flex items-center rounded-full bg-[rgba(249,221,221,0.92)] px-3 py-1 text-[11px] font-semibold text-[color:var(--color-accent-deep)]"
          >
            {{ t('pages.productDetail.saveLabel', { amount: savingsAmount }) }}
          </span>
        </div>

        <p
          v-if="productSku"
          class="mt-1 text-[11px] text-[color:var(--color-ink-soft)]"
        >
          {{ t('pages.productDetail.skuLabel') }}: {{ productSku }}
        </p>

        <button
          v-if="characteristics.length"
          type="button"
          class="product-detail-overview__characteristics-trigger mt-2 inline-flex items-center gap-2 rounded-full border border-[rgba(95,107,87,0.12)] bg-[rgba(248,243,237,0.62)] px-3 py-1.5 text-[11px] font-semibold text-[color:var(--color-ink)] transition hover:border-[rgba(95,107,87,0.24)]"
          @click="emit('open-characteristics')"
        >
          <NuxtIcon name="ph:list-checks" class="text-[14px] text-[color:var(--color-accent-deep)]" />
          <span>{{ t('pages.productDetail.characteristicsCta') }}</span>
        </button>

        <div
          v-if="product.colorOptions?.length"
          class="product-detail-overview__color-row mt-2.5 border-t border-[rgba(95,107,87,0.1)] pt-2.5"
        >
          <div class="product-detail-overview__color-header mb-2 flex items-center justify-between gap-3">
            <p class="product-detail-overview__color-label text-[11px] font-semibold text-[color:var(--color-ink)]">
              {{ t('pages.productDetail.colorLabel') }}:
              <span class="font-normal text-[color:var(--color-ink-soft)]">{{ selectedOptions.color }}</span>
            </p>
          </div>

          <div class="product-detail-overview__color-options flex flex-wrap items-center gap-2">
            <button
              v-for="color in product.colorOptions"
              :key="color"
              type="button"
              class="product-detail-overview__color-option inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] transition"
              :class="selectedOptions.color === color ? 'border-[color:var(--color-ink)] bg-[rgba(248,243,237,0.92)]' : 'border-[rgba(95,107,87,0.12)] bg-white/70'"
              @click="emit('set-color', color)"
            >
              <span class="product-detail-overview__color-swatch h-4 w-4 rounded-full border border-black/10" :style="getColorSwatchStyle(product, color)" />
              <span class="product-detail-overview__color-name">{{ color }}</span>
            </button>
          </div>
        </div>

        <div
          v-if="availableSizes.length"
          class="mt-2.5 border-t border-[rgba(95,107,87,0.1)] pt-2.5"
        >
          <div class="mb-2 flex items-center justify-between gap-3">
            <p class="text-[11px] font-semibold text-[color:var(--color-ink)]">
              {{ secondaryOptionLabel || t('pages.productDetail.sizeLabel') }}:
              <span class="font-normal text-[color:var(--color-ink-soft)]">{{ selectedOptions.size }}</span>
            </p>
          </div>

          <div class="flex flex-wrap gap-2">
            <button
              v-for="size in availableSizes"
              :key="size"
              type="button"
              class="min-w-[5.6rem] rounded-[0.75rem] border px-3 py-2.5 text-left text-[11px] font-medium transition"
              :class="selectedOptions.size === size ? 'border-[color:var(--color-ink)] bg-[color:var(--color-ink)] text-white' : 'border-[rgba(95,107,87,0.12)] bg-white text-[color:var(--color-ink)]'"
              @click="emit('set-size', size)"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <div class="mt-2.5 rounded-[0.85rem] bg-[rgba(241,239,232,0.9)] px-3 py-2.5">
          <div class="mb-1.5 flex items-center justify-between gap-3 text-[10px]">
            <p class="text-[color:var(--color-ink-soft)]">
              {{ subtotalLabel }}
            </p>
            <p class="font-semibold text-[color:var(--color-accent-deep)]">
              {{ freeShippingSummary }}
            </p>
          </div>
          <div class="h-1.5 overflow-hidden rounded-full bg-[rgba(95,107,87,0.14)]">
            <div class="h-full rounded-full bg-[color:var(--color-ink)]" :style="{ width: `${freeShippingProgress}%` }" />
          </div>
        </div>

        <div class="mt-2.5 border-t border-[rgba(95,107,87,0.1)] pt-2.5">
          <div class="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
            <div class="inline-flex h-10 items-center overflow-hidden rounded-[0.75rem] border border-[rgba(95,107,87,0.12)] bg-white">
              <button type="button" class="h-full w-9 text-[16px] text-[color:var(--color-ink-soft)]" @click="emit('set-quantity', quantity - 1)">−</button>
              <span class="inline-flex h-full min-w-[2.5rem] items-center justify-center border-x border-[rgba(95,107,87,0.1)] text-[12px] font-semibold text-[color:var(--color-ink)]">{{ quantity }}</span>
              <button type="button" class="h-full w-9 text-[16px] text-[color:var(--color-ink-soft)]" @click="emit('set-quantity', quantity + 1)">+</button>
            </div>

            <UiButton
              class="flex-1 sm:min-w-0"
              size="md"
              leading-icon="ph:shopping-bag"
              :disabled="!isAvailableForSale"
              @click="emit('add-to-cart')"
            >
              {{ t('pages.productDetail.addToCart', { amount: formattedPrice }) }}
            </UiButton>

            <UiButton
              variant="outline"
              size="md"
              class="sm:min-w-[10rem]"
              leading-icon="ph:lightning"
              @click="emit('buy-now')"
            >
              {{ t('pages.productDetail.buyNow') }}
            </UiButton>
          </div>

          <button
            type="button"
            class="mt-2 flex w-full items-center justify-between rounded-[0.82rem] border border-[rgba(95,107,87,0.1)] bg-[rgba(248,243,237,0.72)] px-3 py-1.5 text-left"
            @click="emit('toggle-gift-wrap')"
          >
            <span class="flex items-center gap-3">
              <span class="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[color:var(--color-accent-deep)]">
                <NuxtIcon name="ph:gift" class="text-[16px]" />
              </span>
              <span>
                <span class="block text-[12px] font-semibold text-[color:var(--color-ink)]">{{ t('pages.productDetail.giftWrapTitle') }}</span>
                <span class="block text-[11px] text-[color:var(--color-ink-soft)]">{{ t('pages.productDetail.giftWrapDescription') }}</span>
              </span>
            </span>

            <span
              class="inline-flex h-6 w-11 items-center rounded-full px-1 transition"
              :class="giftWrapEnabled ? 'bg-[color:var(--color-ink)] justify-end' : 'bg-[rgba(95,107,87,0.18)] justify-start'"
            >
              <span class="h-4 w-4 rounded-full bg-white" />
            </span>
          </button>
        </div>

        <div class="mt-2.5 grid gap-2 sm:grid-cols-3">
          <div
            v-for="item in highlightItems"
            :key="item.title"
            class="rounded-[0.9rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(255,255,255,0.78)] px-3 py-2.5"
          >
            <div class="flex items-start gap-3">
              <span class="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(248,243,237,0.82)] text-[color:var(--color-accent-deep)]">
                <NuxtIcon :name="item.icon" class="text-[14px]" />
              </span>
              <div>
                <p class="text-[12px] font-semibold text-[color:var(--color-ink)]">{{ item.title }}</p>
                <p class="mt-1 text-[11px] leading-5 text-[color:var(--color-ink-soft)]">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-2.5 border-t border-[rgba(95,107,87,0.1)] pt-2">
          <div
            v-for="detail in detailSections"
            :key="detail.id"
            class="border-b border-[rgba(95,107,87,0.08)] last:border-b-0"
          >
            <button
              type="button"
              class="flex w-full items-center justify-between gap-4 py-3 text-left"
              @click="emit('toggle-detail', detail.id)"
            >
              <span class="flex items-center gap-2.5 text-[13px] font-semibold text-[color:var(--color-ink)]">
                <span class="flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(248,243,237,0.82)] text-[color:var(--color-accent-deep)]">
                  <NuxtIcon :name="detailIcons[detail.id] || 'ph:dot-outline'" class="text-[14px]" />
                </span>
                <span>{{ detail.title }}</span>
              </span>
              <NuxtIcon
                :name="openDetailIds.includes(detail.id) ? 'ph:minus' : 'ph:plus'"
                class="text-[15px] text-[color:var(--color-ink-soft)]"
              />
            </button>
            <div
              v-if="openDetailIds.includes(detail.id)"
              class="pb-3 text-[12px] leading-6 text-[color:var(--color-ink-soft)]"
            >
              <div
                v-if="detail.id === 'materials'"
                class="overflow-hidden rounded-[0.95rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.5)]"
              >
                <div
                  v-for="(row, index) in parseMaterialsRows(detail.content)"
                  :key="`${detail.id}-${index}`"
                  class="grid gap-1 px-3 py-2.5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-3"
                  :class="index < parseMaterialsRows(detail.content).length - 1 ? 'border-b border-[rgba(95,107,87,0.08)]' : ''"
                >
                  <p
                    v-if="row.label"
                    class="text-[11px] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-accent-deep)]"
                  >
                    {{ row.label }}
                  </p>
                  <p
                    :class="row.label ? 'text-[12px] leading-6 text-[color:var(--color-ink)]' : 'sm:col-span-2 text-[12px] leading-6 text-[color:var(--color-ink)]'"
                  >
                    {{ row.value }}
                  </p>
                </div>
              </div>

              <p
                v-else
                :class="[detail.id === 'description' && !expandedDetailIds.includes(detail.id) ? 'line-clamp-3' : '', 'whitespace-pre-line']"
              >
                {{ detail.content }}
              </p>
              <button
                v-if="detail.id === 'description'"
                type="button"
                class="mt-1 inline-flex items-center gap-1 text-[12px] font-medium text-[color:var(--color-accent-deep)]"
                @click="emit('toggle-expanded-detail', detail.id)"
              >
                {{ expandedDetailIds.includes(detail.id) ? t('pages.productDetail.showLess') : t('pages.productDetail.showMore') }}
                <NuxtIcon :name="expandedDetailIds.includes(detail.id) ? 'ph:caret-up' : 'ph:caret-down'" class="text-[12px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
