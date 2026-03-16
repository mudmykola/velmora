<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'
import { useCartDrawer } from '~/composables/useCartDrawer'
import { formatProductMoney } from '~/utils/product-card'

const props = defineProps({
  section: {
    type: Object,
    required: true
  }
})

const { t, locale } = useI18n()
const { itemCount, subtotalAmount, openDrawer } = useCartDrawer()
const isExpanded = ref(false)

const localeCode = computed(() => {
  return locale.value === 'uk' ? 'uk-UA' : 'en-US'
})

const shippingThreshold = computed(() => {
  return Number(t('cartDrawer.shipping.threshold')) || 0
})

const thresholdPrice = computed(() => {
  return formatProductMoney({
    amount: String(shippingThreshold.value),
    currencyCode: 'UAH'
  }, localeCode.value)
})

const subtotalPrice = computed(() => {
  return formatProductMoney({
    amount: String(subtotalAmount.value),
    currencyCode: 'UAH'
  }, localeCode.value)
})

const shippingRemainingAmount = computed(() => {
  return Math.max(shippingThreshold.value - subtotalAmount.value, 0)
})

const shippingRemainingPrice = computed(() => {
  if (!shippingRemainingAmount.value) {
    return ''
  }

  return formatProductMoney({
    amount: String(shippingRemainingAmount.value),
    currencyCode: 'UAH'
  }, localeCode.value)
})

const shippingProgress = computed(() => {
  if (!shippingThreshold.value) {
    return 0
  }

  return Math.min(Math.round((subtotalAmount.value / shippingThreshold.value) * 100), 100)
})

const compactValue = computed(() => {
  if (!itemCount.value) {
    return thresholdPrice.value
  }

  if (!shippingRemainingPrice.value) {
    return t('cartDrawer.shipping.unlockedLabel')
  }

  return shippingRemainingPrice.value
})

const statusText = computed(() => {
  if (!itemCount.value) {
    return props.section.emptyLabel || props.section.note
  }

  if (!shippingRemainingPrice.value) {
    return t('cartDrawer.shipping.unlockedLabel')
  }

  return t('cartDrawer.shipping.remainingTemplate', {
    amount: shippingRemainingPrice.value
  })
})

const summaryText = computed(() => {
  if (!itemCount.value) {
    return props.section.note
  }

  return t('cartDrawer.shipping.summaryTemplate', {
    subtotal: subtotalPrice.value,
    threshold: thresholdPrice.value
  })
})

const toggleExpanded = () => {
  isExpanded.value = !isExpanded.value
}

const handleOpenCart = () => {
  isExpanded.value = false
  openDrawer()
}
</script>

<template>
  <aside class="home-shipping-progress pointer-events-none fixed bottom-4 right-0 z-30 flex max-w-[calc(100vw-1rem)] justify-end pl-4 sm:bottom-5 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2">
    <div class="pointer-events-auto flex items-end gap-3 lg:items-center">
      <div
        v-if="isExpanded"
        class="home-shipping-progress__panel w-[17rem] rounded-[1.15rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(255,255,255,0.97)] px-4 py-4 shadow-[0_22px_46px_rgba(44,44,42,0.14)] backdrop-blur-md lg:w-[18rem]"
      >
        <div class="mb-3 flex items-start justify-between gap-3">
          <div class="flex min-w-0 items-start gap-3">
            <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.95rem] border border-[rgba(95,107,87,0.08)] bg-[linear-gradient(180deg,rgba(248,243,237,0.96),rgba(255,255,255,0.82))] text-[color:var(--color-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
              <NuxtIcon name="ph:truck" class="text-[18px]" />
            </span>

            <div class="min-w-0">
              <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-accent-deep)]">
                {{ section.label || t('cartDrawer.shipping.label') }}
              </p>
              <p class="mt-1 text-[14px] font-medium leading-5 text-[color:var(--color-ink)]">
                {{ statusText }}
              </p>
            </div>
          </div>

          <button
            type="button"
            class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.1)] bg-[rgba(255,255,255,0.8)] text-[color:var(--color-ink-soft)]"
            :aria-label="t('cartDrawer.header.closeLabel')"
            @click="isExpanded = false"
          >
            <NuxtIcon name="ph:x" class="text-[16px]" />
          </button>
        </div>

        <div class="mb-3 h-1.5 overflow-hidden rounded-full bg-[rgba(95,107,87,0.12)]">
          <div class="h-full rounded-full bg-[color:var(--color-ink)]" :style="{ width: `${shippingProgress}%` }" />
        </div>

        <div class="rounded-[0.95rem] border border-[rgba(95,107,87,0.06)] bg-[rgba(248,243,237,0.72)] px-3.5 py-3">
          <div class="space-y-1.5 text-[12px] leading-5 text-[color:var(--color-ink-soft)]">
            <p>{{ summaryText }}</p>
            <p v-if="itemCount" class="font-medium text-[color:var(--color-ink)]">
              {{ t('cartDrawer.header.count', { count: itemCount }) }} · {{ subtotalPrice }}
            </p>
          </div>
        </div>

        <UiButton
          class="mt-4 w-full rounded-[0.9rem]"
          variant="outline"
          size="md"
          leading-icon="ph:shopping-bag-open"
          @click="handleOpenCart"
        >
          {{ section.actionLabel || t('cartDrawer.labels.checkout') }}
        </UiButton>
      </div>

      <button
        type="button"
        class="home-shipping-progress__trigger relative inline-flex min-h-[8.75rem] w-[3rem] shrink-0 items-center justify-center overflow-hidden rounded-l-[1.05rem] border border-r-0 border-[rgba(95,107,87,0.1)] bg-[rgba(255,255,255,0.97)] px-1.5 py-3 text-left shadow-[0_18px_42px_rgba(44,44,42,0.12)] backdrop-blur-md lg:min-h-[11rem] lg:w-[3.1rem]"
        :aria-expanded="isExpanded ? 'true' : 'false'"
        :aria-label="section.label || t('cartDrawer.shipping.label')"
        @click="toggleExpanded"
      >
        <span class="absolute inset-x-0 top-0 h-10 bg-[linear-gradient(180deg,rgba(201,122,99,0.14),rgba(201,122,99,0))]" />
        <span class="relative flex h-full flex-col items-center justify-between">
          <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgba(44,44,42,0.06)] text-[color:var(--color-ink)]">
            <NuxtIcon name="ph:truck" class="text-[16px]" />
          </span>

          <span class="flex flex-1 items-center py-2.5">
            <span class="flex -rotate-180 flex-col items-center gap-2 [writing-mode:vertical-rl]">
              <span class="text-[9px] font-semibold uppercase tracking-[0.15em] text-[color:var(--color-accent-deep)]">
                {{ section.label || t('cartDrawer.shipping.label') }}
              </span>
              <span class="max-h-[6rem] overflow-hidden text-[11px] font-medium text-[color:var(--color-ink)]">
                {{ compactValue }}
              </span>
            </span>
          </span>

          <NuxtIcon
            :name="isExpanded ? 'ph:caret-right' : 'ph:caret-left'"
            class="shrink-0 text-[14px] text-[color:var(--color-ink-soft)]"
          />
        </span>
      </button>
    </div>
  </aside>
</template>
