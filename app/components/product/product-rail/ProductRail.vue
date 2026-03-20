<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'
import ProductCard from '~/components/product/product-card/ProductCard.vue'
import UiProductCardSkeleton from '~/components/ui/skeleton/UiProductCardSkeleton.vue'
import UiSliderNav from '~/components/ui/slider-nav/UiSliderNav.vue'
import { useCartDrawer } from '~/composables/useCartDrawer'
import {
  buildInitialVariantSelection,
  getAvailableSizesForColor,
  getSecondaryOptionLabel,
  resolveSelectedVariant
} from '~/utils/product-variants'

const { t } = useI18n()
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
  loading: {
    type: Boolean,
    default: false
  },
  embedded: {
    type: Boolean,
    default: false
  }
})

const sectionLink = computed(() => {
  return props.section.collectionHandle ? `/collections/${props.section.collectionHandle}` : '/collections'
})

const sliderTrackRef = ref(null)
const canScrollPrev = ref(false)
const canScrollNext = ref(false)
const selectedOptionsByProduct = reactive({})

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
              v-if="products.length && !loading"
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
            v-if="!loading && products.length > 1"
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
        v-if="loading"
        class="home-featured-products__slider flex gap-4 overflow-hidden pb-3 pr-5"
      >
        <UiProductCardSkeleton
          v-for="index in 4"
          :key="`skeleton-${index}`"
          mode="rail"
        />
      </div>

      <div
        v-else-if="products.length"
        ref="sliderTrackRef"
        class="home-featured-products__slider flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 pr-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        @scroll="updateSliderState"
      >
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          :selection="getProductSelection(product)"
          :displayed-image="getDisplayedImage(product)"
          :secondary-image="getSecondaryImage(product)"
          :displayed-price="getDisplayedPrice(product)"
          :displayed-compare-at-price="getDisplayedCompareAtPrice(product)"
          :available-sizes="getAvailableSizes(product)"
          :secondary-option-text="getSecondaryOptionText(product)"
          :available-for-sale="isAvailableForSale(product)"
          mode="rail"
          @set-color="setProductColor(product, $event)"
          @set-size="setProductSize(product, $event)"
          @add-to-cart="addSelectedProductToCart(product)"
        />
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
