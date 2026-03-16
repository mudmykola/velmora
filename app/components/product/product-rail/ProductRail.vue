<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'
import UiSliderNav from '~/components/ui/slider-nav/UiSliderNav.vue'
import { useCartDrawer } from '~/composables/useCartDrawer'
import { getProductBadgeClass, getProductBadgeTags } from '~/utils/product-badges'
import { formatProductMoney } from '~/utils/product-card'
import { resolveColorSwatch } from '~/utils/product-options'
import {
  buildInitialVariantSelection,
  getAvailableSizesForColor,
  getSecondaryOptionLabel,
  resolveSelectedVariant
} from '~/utils/product-variants'

const { t, locale } = useI18n()
const { addItem } = useCartDrawer()

const props = defineProps({
  section: {
    type: Object,
    required: true
  },
  products: {
    type: Array,
    required: true
  },
  emptyState: {
    type: String,
    default: ''
  },
  embedded: {
    type: Boolean,
    default: false
  }
})

const sectionLink = computed(() => {
  return props.section.collectionHandle ? `/collections/${props.section.collectionHandle}` : '/collections'
})

const localeCode = computed(() => {
  return locale.value === 'uk' ? 'uk-UA' : 'en-US'
})

const sliderTrackRef = ref(null)
const canScrollPrev = ref(false)
const canScrollNext = ref(false)
const selectedOptionsByProduct = reactive({})

const getProductLink = (handle) => `/product/${handle}`

const ensureProductSelection = (product) => {
  if (!product?.id || selectedOptionsByProduct[product.id]) {
    return
  }

  selectedOptionsByProduct[product.id] = buildInitialVariantSelection(product)
}

const getProductSelection = (product) => {
  return selectedOptionsByProduct[product.id] || { color: '', size: '' }
}

const getSelectedVariant = (product) => {
  return resolveSelectedVariant(product, getProductSelection(product))
}

const getAvailableSizes = (product) => {
  const selection = getProductSelection(product)
  return getAvailableSizesForColor(product, selection.color)
}

const getSecondaryOptionText = (product) => {
  return getSecondaryOptionLabel(product) || t('home.featuredProducts.sizesLabel')
}

const setProductColor = (product, color) => {
  ensureProductSelection(product)

  const nextSelection = {
    ...selectedOptionsByProduct[product.id],
    color
  }

  const availableSizes = getAvailableSizesForColor(product, color)

  if (availableSizes.length && !availableSizes.includes(nextSelection.size)) {
    nextSelection.size = availableSizes[0]
  }

  selectedOptionsByProduct[product.id] = nextSelection
}

const setProductSize = (product, size) => {
  ensureProductSelection(product)
  selectedOptionsByProduct[product.id] = {
    ...selectedOptionsByProduct[product.id],
    size
  }
}

const getDisplayedImage = (product) => {
  const variant = getSelectedVariant(product)
  return variant?.image || product.images?.[0] || product.image || null
}

const getSecondaryImage = (product) => {
  const primaryImage = getDisplayedImage(product)
  return (product.images || []).find((image) => image.url !== primaryImage?.url) || null
}

const getDisplayedPrice = (product) => {
  return getSelectedVariant(product)?.price || product.price
}

const getDisplayedCompareAtPrice = (product) => {
  return getSelectedVariant(product)?.compareAtPrice || product.compareAtPrice
}

const isAvailableForSale = (product) => {
  const variant = getSelectedVariant(product)
  return typeof variant?.availableForSale === 'boolean' ? variant.availableForSale : product.availableForSale
}

const getBadgeLabel = (tag) => {
  const badgeKey = String(tag || '').replace('badge:', '')
  return t(`home.featuredProducts.badges.${badgeKey}`)
}

const getColorSwatchStyle = (color) => ({
  backgroundColor: resolveColorSwatch(color)
})

const addSelectedProductToCart = (product) => {
  const selection = getProductSelection(product)
  const variant = getSelectedVariant(product)

  addItem({
    id: product.id,
    cartItemId: variant?.id || product.id,
    variantId: variant?.id || '',
    handle: product.handle,
    title: product.title,
    image: getDisplayedImage(product),
    price: getDisplayedPrice(product),
    compareAtPrice: getDisplayedCompareAtPrice(product),
    selectedColor: selection.color,
    selectedSize: selection.size,
    colorOptions: product.colorOptions,
    sizeOptions: product.sizeOptions
  })
}

const updateSliderState = () => {
  const track = sliderTrackRef.value

  if (!track) {
    canScrollPrev.value = false
    canScrollNext.value = false
    return
  }

  const maxScrollLeft = Math.max(track.scrollWidth - track.clientWidth, 0)

  canScrollPrev.value = track.scrollLeft > 8
  canScrollNext.value = track.scrollLeft < maxScrollLeft - 8
}

const scrollSlider = (direction) => {
  const track = sliderTrackRef.value

  if (!track) {
    return
  }

  const scrollOffset = Math.max(track.clientWidth * 0.78, 280)

  track.scrollBy({
    left: direction * scrollOffset,
    behavior: 'smooth'
  })
}

const handleResize = () => {
  updateSliderState()
}

watch(
  () => props.products,
  async (products) => {
    products.forEach(ensureProductSelection)
    await nextTick()
    updateSliderState()
  },
  {
    immediate: true,
    deep: false
  }
)

onMounted(async () => {
  await nextTick()
  props.products.forEach(ensureProductSelection)
  updateSliderState()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <section class="home-featured-products" :class="props.embedded ? '' : 'px-5 lg:px-8'">
    <div class="home-featured-products__inner" :class="props.embedded ? '' : 'mx-auto max-w-9xl'">
      <div class="home-featured-products__head mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div class="home-featured-products__copy max-w-[68rem]">
          <div class="home-featured-products__meta flex flex-wrap items-center gap-3">
            <p class="home-featured-products__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
              {{ section.eyebrow }}
            </p>
            <span
              v-if="products.length"
              class="home-featured-products__count inline-flex items-center rounded-full bg-[rgba(231,220,207,0.58)] px-3 py-1 text-[11px] font-medium text-[color:var(--color-ink)]"
            >
              {{ t('home.featuredProducts.productCount', { count: products.length }) }}
            </span>
          </div>

          <h2 class="home-featured-products__title mt-2 max-w-[18ch] text-[28px] leading-[1.05] text-[color:var(--color-ink)] sm:text-[32px]">
            {{ section.title }}
          </h2>
          <p class="home-featured-products__description mt-3 max-w-[72ch] text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
            {{ section.description }}
          </p>
        </div>

        <div class="home-featured-products__actions flex flex-wrap items-center gap-3 sm:gap-4">
          <UiSliderNav
            v-if="products.length > 1"
            class="home-featured-products__controls"
            :previous-label="t('home.featuredProducts.previous')"
            :next-label="t('home.featuredProducts.next')"
            :prev-disabled="!canScrollPrev"
            :next-disabled="!canScrollNext"
            @previous="scrollSlider(-1)"
            @next="scrollSlider(1)"
          />

          <UiButton
            :to="sectionLink"
            variant="outline"
            size="sm"
            trailing-icon="ph:arrow-up-right"
            class="home-featured-products__cta min-h-11 rounded-full px-4 py-2.5 text-[13px]"
          >
            {{ section.primaryCta }}
          </UiButton>
        </div>
      </div>

      <div
        v-if="products.length"
        ref="sliderTrackRef"
        class="home-featured-products__slider flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 pr-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        @scroll="updateSliderState"
      >
        <article
          v-for="product in products"
          :key="product.id"
          class="home-featured-products__card group flex min-w-[262px] max-w-[262px] snap-start flex-col overflow-hidden sm:min-w-[272px] sm:max-w-[272px] lg:min-w-[284px] lg:max-w-[284px]"
        >
          <NuxtLink
            :to="getProductLink(product.handle)"
            class="home-featured-products__card-link block"
          >
            <div class="home-featured-products__media relative aspect-[4/5] overflow-hidden rounded-[0.85rem] bg-[color:var(--color-surface-strong)]">
              <img
                v-if="getDisplayedImage(product)"
                :src="getDisplayedImage(product).url"
                :alt="getDisplayedImage(product).altText || product.title"
                class="home-featured-products__image home-featured-products__image--primary absolute inset-0 h-full w-full object-cover"
                :class="{ 'group-hover:opacity-0': getSecondaryImage(product) }"
              >

              <img
                v-if="getSecondaryImage(product)"
                :src="getSecondaryImage(product).url"
                :alt="getSecondaryImage(product).altText || product.title"
                class="home-featured-products__image home-featured-products__image--secondary absolute inset-0 h-full w-full object-cover opacity-0 group-hover:opacity-100"
              >

              <div
                v-if="!getDisplayedImage(product)"
                class="home-featured-products__image-fallback flex h-full items-end bg-gradient-to-br from-stone-300 to-stone-500 p-4"
              >
                <span class="home-featured-products__image-fallback-label eyebrow !text-white/75">Solmio</span>
              </div>

            </div>
          </NuxtLink>

          <div class="home-featured-products__body flex flex-1 flex-col gap-3 px-0.5 pb-0.5 pt-3">
            <div class="home-featured-products__body-copy">
              <div
                class="home-featured-products__meta-row mb-2 flex items-start justify-between gap-3"
              >
                <p
                  class="home-featured-products__stock-status inline-flex items-center gap-1.5 text-[11px]"
                  :class="isAvailableForSale(product) ? 'text-[color:var(--color-success,#1D9E75)]' : 'text-[color:var(--color-ink-soft)]'"
                >
                  <span
                    class="h-1.5 w-1.5 rounded-full"
                    :class="isAvailableForSale(product) ? 'bg-[color:var(--color-success,#1D9E75)]' : 'bg-[color:var(--color-ink-soft)]'"
                  >
                  </span>
                  <span>{{ isAvailableForSale(product) ? t('home.featuredProducts.inStock') : t('home.featuredProducts.soldOut') }}</span>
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
                :to="getProductLink(product.handle)"
                class="home-featured-products__product-title-link block"
              >
                <h3 class="home-featured-products__product-title mt-1.5 line-clamp-2 min-h-[2.9rem] text-[15px] font-semibold leading-[1.35] text-[color:var(--color-ink)]">
                  {{ product.title }}
                </h3>
              </NuxtLink>
            </div>

            <div
              v-if="product.colorOptions.length"
              class="home-featured-products__color-row flex items-center justify-between gap-3"
            >
              <div class="flex items-center gap-2.5">
                <span class="text-[11px] uppercase tracking-[0.1em] text-[color:var(--color-ink-soft)]">
                  {{ t('home.featuredProducts.colorsLabel') }}
                </span>
                <div class="flex items-center gap-1.5">
                  <button
                    v-for="color in product.colorOptions"
                    :key="`${product.id}-${color}`"
                    type="button"
                    class="home-featured-products__swatch block h-5 w-5 rounded-full ring-1 ring-[rgba(95,107,87,0.16)]"
                    :class="getProductSelection(product).color === color ? 'ring-2 ring-[color:var(--color-ink)] ring-offset-2 ring-offset-white' : ''"
                    :style="getColorSwatchStyle(color)"
                    :title="color"
                    :aria-label="color"
                    @click="setProductColor(product, color)"
                  />
                </div>
              </div>

              <span class="text-[12px] font-medium text-[color:var(--color-ink)]">
                {{ getProductSelection(product).color }}
              </span>
            </div>

            <div
              v-if="getAvailableSizes(product).length"
              class="home-featured-products__size-row flex items-center justify-between gap-3"
            >
              <label class="text-[11px] uppercase tracking-[0.1em] text-[color:var(--color-ink-soft)]">
                {{ getSecondaryOptionText(product) }}
              </label>

              <div class="relative min-w-[9rem]">
                <select
                  :value="getProductSelection(product).size"
                  class="home-featured-products__size-select h-10 w-full appearance-none rounded-[0.55rem] border border-[rgba(95,107,87,0.14)] bg-[rgba(248,243,237,0.78)] px-3 pr-9 text-[12px] font-medium text-[color:var(--color-ink)] outline-none"
                  @change="setProductSize(product, $event.target.value)"
                >
                  <option
                    v-for="size in getAvailableSizes(product)"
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
                  v-if="getDisplayedCompareAtPrice(product)"
                  class="home-featured-products__compare-price mt-1 text-[11px] text-[color:var(--color-ink-soft)] line-through"
                >
                  {{ formatProductMoney(getDisplayedCompareAtPrice(product), localeCode) }}
                </p>

                <p class="home-featured-products__price headline-serif mt-1 text-[22px] text-[color:var(--color-accent-deep)]">
                  {{ formatProductMoney(getDisplayedPrice(product), localeCode) }}
                </p>
              </div>

              <UiButton
                type="button"
                variant="solid"
                size="sm"
                class="home-featured-products__cart-link rounded-[0.55rem]"
                :aria-label="t('home.featuredProducts.addToCart')"
                @click="addSelectedProductToCart(product)"
              >
                <NuxtIcon name="ph:shopping-bag-open" class="home-featured-products__cart-icon text-[16px]" />
                {{ t('home.featuredProducts.addToCart') }}
              </UiButton>
            </div>
          </div>
        </article>
      </div>

      <div
        v-else
        class="home-featured-products__empty-state mt-7 px-1 py-8"
      >
        <p class="home-featured-products__empty-state-label eyebrow">{{ section.eyebrow }}</p>
        <h3 class="home-featured-products__empty-state-title headline-serif mt-4 text-[28px]">
          {{ section.title }}
        </h3>
        <p class="home-featured-products__empty-state-description mt-4 max-w-3xl text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
          {{ emptyState }}
        </p>
      </div>
    </div>
  </section>
</template>
