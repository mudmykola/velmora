<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'
import { getProductBadgeClass, getProductBadgeTags } from '~/utils/product-badges'
import { formatProductMoney } from '~/utils/product-card'

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  selection: {
    type: Object,
    default: () => ({ color: '', size: '' })
  },
  displayedImage: {
    type: Object,
    default: null
  },
  secondaryImage: {
    type: Object,
    default: null
  },
  displayedPrice: {
    type: Object,
    default: null
  },
  displayedCompareAtPrice: {
    type: Object,
    default: null
  },
  availableSizes: {
    type: Array,
    default: () => []
  },
  secondaryOptionText: {
    type: String,
    default: ''
  },
  availableForSale: {
    type: Boolean,
    default: true
  },
  mode: {
    type: String,
    default: 'rail'
  }
})

const emit = defineEmits(['set-color', 'set-size', 'add-to-cart'])

const { t, locale } = useI18n()
const showAllColors = ref(false)
const MAX_VISIBLE_COLORS = 4

const localeCode = computed(() => (locale.value === 'uk' ? 'uk-UA' : 'en-US'))
const isGridMode = computed(() => props.mode === 'grid')
const hasColorOptions = computed(() => Array.isArray(props.product?.colorOptions) && props.product.colorOptions.length > 0)
const shouldUseSecondaryHoverImage = computed(() => {
  // If color swatches are interactive, always keep primary image stable.
  // This prevents hover secondary image from masking selected-color image updates.
  return !hasColorOptions.value && Boolean(props.secondaryImage)
})

const productLink = computed(() => `/product/${props.product.handle}`)

const rootClass = computed(() => {
  return props.mode === 'grid'
    ? 'w-full'
    : 'min-w-[262px] max-w-[262px] snap-start sm:min-w-[272px] sm:max-w-[272px] lg:min-w-[284px] lg:max-w-[284px]'
})

const getBadgeLabel = (tag) => {
  const badgeKey = String(tag || '').replace('badge:', '')
  return t(`home.featuredProducts.badges.${badgeKey}`)
}

const getColorSwatchStyle = (color) => {
  const swatchSource = props.product?.colorSwatches?.[color]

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
    backgroundColor: swatchSource || '#d7cec2'
  }
}

const shouldClampColors = computed(() => {
  return props.product.colorOptions.length > MAX_VISIBLE_COLORS
})

const visibleColorOptions = computed(() => {
  if (!shouldClampColors.value || showAllColors.value) {
    return props.product.colorOptions
  }

  return props.product.colorOptions.slice(0, MAX_VISIBLE_COLORS)
})

const hiddenColorCount = computed(() => {
  if (!shouldClampColors.value) {
    return 0
  }

  return Math.max(props.product.colorOptions.length - MAX_VISIBLE_COLORS, 0)
})

const toggleAllColors = () => {
  showAllColors.value = !showAllColors.value
}
</script>

<template>
  <article
    class="home-featured-products__card group flex flex-col overflow-hidden"
    :class="rootClass"
  >
    <NuxtLink
      :to="productLink"
      class="home-featured-products__card-link block"
    >
      <div class="home-featured-products__media relative aspect-[4/5] overflow-hidden rounded-[0.85rem] bg-[color:var(--color-surface-strong)]">
        <img
          v-if="displayedImage"
          :key="`primary-${displayedImage.url}`"
          :src="displayedImage.url"
          :alt="displayedImage.altText || product.title"
          class="home-featured-products__image home-featured-products__image--primary absolute inset-0 h-full w-full object-cover"
          :class="{ 'group-hover:opacity-0': shouldUseSecondaryHoverImage }"
        >

        <img
          v-if="shouldUseSecondaryHoverImage"
          :key="`secondary-${secondaryImage.url}`"
          :src="secondaryImage.url"
          :alt="secondaryImage.altText || product.title"
          class="home-featured-products__image home-featured-products__image--secondary absolute inset-0 h-full w-full object-cover opacity-0 group-hover:opacity-100"
        >

        <div
          v-if="!displayedImage"
          class="home-featured-products__image-fallback flex h-full items-end bg-gradient-to-br from-stone-300 to-stone-500 p-4"
        >
          <span class="home-featured-products__image-fallback-label eyebrow !text-white/75">Solmio</span>
        </div>
      </div>
    </NuxtLink>

    <div class="home-featured-products__body flex flex-1 flex-col gap-3 px-0.5 pb-0.5 pt-3">
      <div class="home-featured-products__body-copy">
        <div class="home-featured-products__meta-row mb-2 flex items-start justify-between gap-3">
          <p
            class="home-featured-products__stock-status inline-flex items-center gap-1.5 text-[11px]"
            :class="availableForSale ? 'text-[color:var(--color-success,#1D9E75)]' : 'text-[color:var(--color-ink-soft)]'"
          >
            <span
              class="h-1.5 w-1.5 rounded-full"
              :class="availableForSale ? 'bg-[color:var(--color-success,#1D9E75)]' : 'bg-[color:var(--color-ink-soft)]'"
            />
            <span>{{ availableForSale ? t('home.featuredProducts.inStock') : t('home.featuredProducts.soldOut') }}</span>
          </p>

          <div
            v-if="getProductBadgeTags(product.tags).length"
            class="home-featured-products__badge-row flex flex-wrap justify-end gap-1.5"
          >
            <span
              v-for="tag in getProductBadgeTags(product.tags)"
              :key="`${product.id}-${tag}`"
              class="home-featured-products__badge inline-flex items-center rounded-[0.4rem] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]"
              :class="getProductBadgeClass(tag)"
            >
              {{ getBadgeLabel(tag) }}
            </span>
          </div>
        </div>

        <NuxtLink
          :to="productLink"
          class="home-featured-products__product-title-link block"
        >
          <h3 class="home-featured-products__product-title mt-1.5 line-clamp-2 min-h-[2.9rem] text-[15px] font-semibold leading-[1.35] text-[color:var(--color-ink)]">
            {{ product.title }}
          </h3>
        </NuxtLink>
      </div>

      <div
        v-if="product.colorOptions.length"
        class="home-featured-products__color-row gap-2.5"
        :class="'flex flex-col items-start'"
      >
        <div class="flex min-w-0 items-center gap-2.5">
          <span class="text-[11px] uppercase tracking-[0.1em] text-[color:var(--color-ink-soft)]">
            {{ t('home.featuredProducts.colorsLabel') }}
          </span>
          <div
            class="items-center gap-1.5"
            :class="'flex flex-wrap'"
          >
            <button
              v-for="color in visibleColorOptions"
              :key="`${product.id}-${color}`"
              type="button"
              class="home-featured-products__swatch block h-5 w-5 rounded-full ring-1 ring-[rgba(95,107,87,0.16)]"
              :class="selection.color === color ? 'ring-2 ring-[color:var(--color-ink)] ring-offset-2 ring-offset-white' : ''"
              :style="getColorSwatchStyle(color)"
              :title="color"
              :aria-label="color"
              @click="emit('set-color', color)"
            />
            <button
              v-if="shouldClampColors"
              type="button"
              class="home-featured-products__swatch-more inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full border border-[rgba(95,107,87,0.2)] bg-[rgba(248,243,237,0.9)] px-1 text-[9px] font-semibold leading-none text-[color:var(--color-ink-soft)] transition hover:border-[rgba(95,107,87,0.32)] hover:text-[color:var(--color-ink)]"
              :aria-expanded="showAllColors"
              :title="showAllColors ? 'Згорнути кольори' : `Показати ще ${hiddenColorCount}`"
              :aria-label="showAllColors ? 'Згорнути кольори' : `Показати ще ${hiddenColorCount} кольорів`"
              @click="toggleAllColors"
            >
              {{ showAllColors ? '−' : `+${hiddenColorCount}` }}
            </button>
          </div>
        </div>

        <span
          class="text-[12px] font-medium text-[color:var(--color-ink)]"
        >
          {{ selection.color }}
        </span>
      </div>

      <div
        v-if="availableSizes.length"
        class="home-featured-products__size-row flex items-center justify-between gap-3"
      >
        <label class="text-[11px] uppercase tracking-[0.1em] text-[color:var(--color-ink-soft)]">
          {{ secondaryOptionText }}
        </label>

        <div class="relative min-w-[9rem]">
          <select
            :value="selection.size"
            class="home-featured-products__size-select h-10 w-full appearance-none rounded-[0.55rem] border border-[rgba(95,107,87,0.14)] bg-[rgba(248,243,237,0.78)] px-3 pr-9 text-[12px] font-medium text-[color:var(--color-ink)] outline-none"
            @change="emit('set-size', $event.target.value)"
          >
            <option
              v-for="size in availableSizes"
              :key="`${product.id}-${size}`"
              :value="size"
            >
              {{ size }}
            </option>
          </select>
          <NuxtIcon
            name="ph:caret-down"
            class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[14px] text-[color:var(--color-ink-soft)]"
          />
        </div>
      </div>

      <div class="home-featured-products__footer mt-auto flex items-end justify-between gap-3 border-t border-[rgba(95,107,87,0.08)] pt-3">
        <div class="home-featured-products__price-stack">
          <p class="home-featured-products__price-label text-[10px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
            {{ t('home.featuredProducts.priceLabel') }}
          </p>

          <p
            v-if="displayedCompareAtPrice"
            class="home-featured-products__compare-price mt-1 text-[11px] text-[color:var(--color-ink-soft)] line-through"
          >
            {{ formatProductMoney(displayedCompareAtPrice, localeCode) }}
          </p>

          <p class="home-featured-products__price headline-serif mt-1 text-[22px] text-[color:var(--color-accent-deep)]">
            {{ formatProductMoney(displayedPrice, localeCode) }}
          </p>
        </div>

        <UiButton
          type="button"
          variant="solid"
          size="sm"
          class="home-featured-products__cart-link rounded-[0.55rem]"
          :aria-label="t('home.featuredProducts.addToCart')"
          @click="emit('add-to-cart')"
        >
          <NuxtIcon name="ph:shopping-bag-open" class="home-featured-products__cart-icon text-[16px]" />
          {{ t('home.featuredProducts.addToCart') }}
        </UiButton>
      </div>
    </div>
  </article>
</template>
