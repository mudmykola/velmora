<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'
import UiInput from '~/components/ui/input/UiInput.vue'
import CartDrawerItem from '../cart-drawer-item/CartDrawerItem.vue'
import { useCartDrawer } from '~/composables/useCartDrawer'
import { formatProductMoney } from '~/utils/product-card'
import { resolvePromoCodeFeedback } from '~/utils/promo-code'

const route = useRoute()
const { tm, rt, t, locale } = useI18n()
const {
  isOpen,
  items,
  discountCode,
  appliedDiscount,
  discountError,
  isApplyingDiscount,
  discountAmount,
  totalAmount,
  closeDrawer,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  applyDiscountCode,
  clearDiscountCode
} = useCartDrawer()

const promoCodeValue = ref('')
const isPromoCodeOpen = ref(false)

const localeCode = computed(() => {
  return locale.value === 'uk' ? 'uk-UA' : 'en-US'
})

const resolveText = (value) => {
  if (typeof value === 'string') {
    return value
  }

  if (value === null || value === undefined) {
    return ''
  }

  return rt(value)
}

const config = computed(() => {
  const source = tm('cartDrawer')

  return {
    header: {
      title: resolveText(source?.header?.title),
      closeLabel: resolveText(source?.header?.closeLabel),
      emptyCount: resolveText(source?.header?.emptyCount)
    },
    shipping: {
      label: resolveText(source?.shipping?.label),
      threshold: Number(resolveText(source?.shipping?.threshold)) || 0,
      summaryTemplate: resolveText(source?.shipping?.summaryTemplate),
      remainingTemplate: resolveText(source?.shipping?.remainingTemplate),
      unlockedLabel: resolveText(source?.shipping?.unlockedLabel)
    },
    itemsTitle: resolveText(source?.itemsTitle),
    emptyState: {
      title: resolveText(source?.emptyState?.title),
      description: resolveText(source?.emptyState?.description)
    },
    labels: {
      remove: resolveText(source?.labels?.remove),
      decrease: resolveText(source?.labels?.decrease),
      increase: resolveText(source?.labels?.increase),
      subtotal: resolveText(source?.labels?.subtotal),
      shipping: resolveText(source?.labels?.shipping),
      shippingCalculated: resolveText(source?.labels?.shippingCalculated),
      total: resolveText(source?.labels?.total),
      checkout: resolveText(source?.labels?.checkout),
      continueShopping: resolveText(source?.labels?.continueShopping)
    },
    upsell: {
      title: resolveText(source?.upsell?.title),
      items: Array.isArray(source?.upsell?.items)
        ? source.upsell.items.map((item) => ({
            title: resolveText(item.title),
            meta: resolveText(item.meta),
            price: resolveText(item.price),
            rating: resolveText(item.rating),
            button: resolveText(item.button),
            mediaColor: resolveText(item.mediaColor)
          }))
        : []
    },
    giftWrap: {
      title: resolveText(source?.giftWrap?.title),
      description: resolveText(source?.giftWrap?.description),
      price: resolveText(source?.giftWrap?.price),
      enabled: Boolean(source?.giftWrap?.enabled)
    },
    orderNote: {
      title: resolveText(source?.orderNote?.title),
      placeholder: resolveText(source?.orderNote?.placeholder)
    },
    promoCode: {
      title: resolveText(source?.promoCode?.title),
      placeholder: resolveText(source?.promoCode?.placeholder),
      action: resolveText(source?.promoCode?.action),
      appliedLabel: resolveText(source?.promoCode?.appliedLabel),
      removeAction: resolveText(source?.promoCode?.removeAction),
      invalidLabel: resolveText(source?.promoCode?.invalidLabel)
    },
    footer: {
      payments: Array.isArray(source?.footer?.payments) ? source.footer.payments.map(resolveText) : [],
      trust: Array.isArray(source?.footer?.trust)
        ? source.footer.trust.map((item) => ({
            icon: resolveText(item.icon),
            label: resolveText(item.label)
          }))
        : []
    }
  }
})

const itemCount = computed(() => {
  return items.value.reduce((sum, item) => sum + item.quantity, 0)
})

const subtotalAmount = computed(() => {
  return items.value.reduce((sum, item) => {
    const amount = Number(item.price?.amount || 0)
    return sum + (amount * item.quantity)
  }, 0)
})

const subtotalPrice = computed(() => {
  return formatProductMoney({
    amount: String(subtotalAmount.value),
    currencyCode: items.value[0]?.price?.currencyCode || 'UAH'
  }, localeCode.value)
})

const discountPrice = computed(() => {
  if (!discountAmount.value) {
    return ''
  }

  return formatProductMoney({
    amount: String(discountAmount.value),
    currencyCode: appliedDiscount.value?.currencyCode || items.value[0]?.price?.currencyCode || 'UAH'
  }, localeCode.value)
})

const totalPrice = computed(() => {
  return formatProductMoney({
    amount: String(totalAmount.value),
    currencyCode: appliedDiscount.value?.currencyCode || items.value[0]?.price?.currencyCode || 'UAH'
  }, localeCode.value)
})

const shippingProgress = computed(() => {
  const threshold = config.value.shipping.threshold

  if (!threshold) {
    return 0
  }

  return Math.min(Math.round((subtotalAmount.value / threshold) * 100), 100)
})

const shippingRemainingPrice = computed(() => {
  const threshold = config.value.shipping.threshold
  const remaining = Math.max(threshold - subtotalAmount.value, 0)

  if (!threshold || !items.value.length || !remaining) {
    return ''
  }

  return formatProductMoney({
    amount: String(remaining),
    currencyCode: items.value[0].price?.currencyCode || 'UAH'
  }, localeCode.value)
})

const shippingSummary = computed(() => {
  if (!items.value.length || !config.value.shipping.threshold) {
    return ''
  }

  return t('cartDrawer.shipping.summaryTemplate', {
    subtotal: subtotalPrice.value,
    threshold: formatProductMoney({
      amount: String(config.value.shipping.threshold),
      currencyCode: items.value[0].price?.currencyCode || 'UAH'
    }, localeCode.value)
  })
})

const shippingStatus = computed(() => {
  if (!items.value.length) {
    return ''
  }

  if (!shippingRemainingPrice.value) {
    return config.value.shipping.unlockedLabel
  }

  return t('cartDrawer.shipping.remainingTemplate', {
    amount: shippingRemainingPrice.value
  })
})

const normalizedItems = computed(() => {
  return items.value.map((item) => ({
    ...item,
    price: formatProductMoney(item.price, localeCode.value),
    compareAt: item.compareAtPrice ? formatProductMoney(item.compareAtPrice, localeCode.value) : '',
    removeLabel: config.value.labels.remove,
    decreaseLabel: config.value.labels.decrease,
    increaseLabel: config.value.labels.increase
  }))
})

const checkoutLabel = computed(() => {
  if (!totalPrice.value) {
    return config.value.labels.checkout
  }

  return `${config.value.labels.checkout} · ${totalPrice.value}`
})

const summaryRows = computed(() => {
  const rows = [
    {
      label: config.value.labels.subtotal,
      value: subtotalPrice.value
    },
    {
      label: config.value.labels.shipping,
      value: config.value.labels.shippingCalculated
    }
  ]

  if (discountPrice.value) {
    rows.splice(1, 0, {
      label: config.value.promoCode.appliedLabel || 'Discount',
      value: `− ${discountPrice.value}`
    })
  }

  return rows
})

const countLabel = computed(() => {
  if (!itemCount.value) {
    return config.value.header.emptyCount
  }

  return t('cartDrawer.header.count', { count: itemCount.value })
})

const promoCodeFeedback = computed(() => {
  if (!discountError.value) {
    return ''
  }

  return resolvePromoCodeFeedback(discountError.value, locale.value === 'uk' ? 'uk' : 'en')
})

watch(
  discountCode,
  (value) => {
    promoCodeValue.value = value || ''

    if (value) {
      isPromoCodeOpen.value = true
    }
  },
  { immediate: true }
)

watch(
  promoCodeFeedback,
  (value) => {
    if (value) {
      isPromoCodeOpen.value = true
    }
  },
  { immediate: true }
)

const lockBodyScroll = () => {
  if (!import.meta.client) {
    return
  }

  const scrollbarWidth = Math.max(window.innerWidth - document.documentElement.clientWidth, 0)
  document.documentElement.style.setProperty('--scrollbar-compensation', `${scrollbarWidth}px`)
  document.body.style.overflow = 'hidden'
  document.body.style.paddingRight = scrollbarWidth ? `${scrollbarWidth}px` : ''
}

const unlockBodyScroll = () => {
  if (!import.meta.client) {
    return
  }

  document.body.style.overflow = ''
  document.body.style.paddingRight = ''
  document.documentElement.style.removeProperty('--scrollbar-compensation')
}

watch(
  () => route.fullPath,
  () => {
    closeDrawer()
  }
)

watch(
  isOpen,
  (value) => {
    if (!import.meta.client) {
      return
    }

    if (value) {
      lockBodyScroll()
      return
    }

    unlockBodyScroll()
  }
)

onBeforeUnmount(() => {
  unlockBodyScroll()
})

const handleApplyPromoCode = async () => {
  await applyDiscountCode(promoCodeValue.value)
}

const handleClearPromoCode = () => {
  promoCodeValue.value = ''
  clearDiscountCode()
  isPromoCodeOpen.value = false
}

const togglePromoCode = () => {
  isPromoCodeOpen.value = !isPromoCodeOpen.value
}
</script>

<template>
  <Teleport to="body">
    <div class="cart-drawer pointer-events-none fixed inset-0 z-[70]">
      <Transition
        enter-active-class="transition-opacity duration-250 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <button
          v-if="isOpen"
          type="button"
          class="cart-drawer__overlay pointer-events-auto absolute inset-0 bg-[rgba(44,44,42,0.36)]"
          :aria-label="config.header.closeLabel"
          @click="closeDrawer"
        />
      </Transition>

      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="translate-x-6 opacity-0"
        enter-to-class="translate-x-0 opacity-100"
        leave-active-class="transition duration-220 ease-in"
        leave-from-class="translate-x-0 opacity-100"
        leave-to-class="translate-x-4 opacity-0"
      >
        <aside v-if="isOpen" class="cart-drawer__panel pointer-events-auto absolute inset-y-0 right-0 flex w-full max-w-[24.5rem] flex-col border-l border-[rgba(95,107,87,0.08)] bg-[color:var(--color-surface)] shadow-[-24px_0_64px_rgba(44,44,42,0.12)]">
        <header class="cart-drawer__header flex items-center justify-between border-b border-[rgba(95,107,87,0.08)] px-5 py-3.5">
          <div class="cart-drawer__header-copy flex items-center gap-2">
            <h2 class="text-[17px] font-medium text-[color:var(--color-ink)]">{{ config.header.title }}</h2>
            <span class="rounded-full bg-[rgba(95,107,87,0.1)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--color-ink)]">
              {{ countLabel }}
            </span>
          </div>

          <button
            type="button"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] text-[color:var(--color-ink-soft)]"
            :aria-label="config.header.closeLabel"
            @click="closeDrawer"
          >
            <NuxtIcon name="ph:x" class="text-[18px]" />
          </button>
        </header>

        <div
          v-if="items.length"
          class="cart-drawer__shipping border-b border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.7)] px-5 py-3.5"
        >
          <div class="mb-2.5 flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
                {{ config.shipping.label }}
              </p>
              <p class="mt-1 text-[11px] leading-5 text-[color:var(--color-ink-soft)]">
                {{ shippingSummary }}
              </p>
            </div>
            <span class="shrink-0 rounded-full bg-[rgba(29,158,117,0.1)] px-2.5 py-1 text-[10px] font-semibold leading-none text-[color:var(--color-success,#1D9E75)]">
              {{ shippingStatus }}
            </span>
          </div>
          <div class="h-1.5 overflow-hidden rounded-full bg-[rgba(95,107,87,0.14)]">
            <div
              class="h-full rounded-full bg-[color:var(--color-ink)]"
              :style="{ width: `${shippingProgress}%` }"
            />
          </div>
        </div>

        <div class="cart-drawer__scroll flex-1 overflow-y-auto">
          <section class="px-5 py-4">
            <p class="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
              {{ config.itemsTitle }}
            </p>

            <div v-if="normalizedItems.length" class="space-y-4">
              <template v-for="(item, index) in normalizedItems" :key="item.id">
                <CartDrawerItem
                  :item="item"
                  @remove="removeItem(item.id)"
                  @increase="increaseQuantity(item.id)"
                  @decrease="decreaseQuantity(item.id)"
                />
                <div
                  v-if="index < normalizedItems.length - 1"
                  class="h-px bg-[rgba(95,107,87,0.08)]"
                />
              </template>
            </div>

            <div v-else class="rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.62)] px-4 py-5 text-center">
              <p class="text-[14px] font-medium text-[color:var(--color-ink)]">{{ config.emptyState.title }}</p>
              <p class="mt-2 text-[12px] leading-6 text-[color:var(--color-ink-soft)]">{{ config.emptyState.description }}</p>
            </div>
          </section>

          <section
            v-if="items.length"
            class="mx-5 mb-4 rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.62)] px-4 py-4"
          >
            <div class="space-y-2.5">
              <div
                v-for="row in summaryRows"
                :key="row.label"
                class="flex items-start justify-between gap-3 text-[13px]"
              >
                <span class="min-w-0 text-[color:var(--color-ink-soft)]">{{ row.label }}</span>
                <span class="max-w-[10.5rem] text-right leading-5 text-[color:var(--color-ink)]">{{ row.value }}</span>
              </div>
            </div>

            <div v-if="items.length" class="mt-4 rounded-[0.95rem] border border-[rgba(95,107,87,0.08)] bg-white/70">
              <div class="flex items-center justify-between gap-3 px-3 py-3">
                <div class="min-w-0">
                  <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
                    {{ config.promoCode.title }}
                  </p>
                  <p
                    v-if="appliedDiscount?.code"
                    class="mt-1 truncate text-[12px] leading-5 text-[color:var(--color-success,#1D9E75)]"
                  >
                    {{ appliedDiscount.code }}
                  </p>
                  <p
                    v-else-if="promoCodeFeedback"
                    class="mt-1 line-clamp-2 text-[12px] leading-5 text-[color:var(--color-accent-deep)]"
                  >
                    {{ promoCodeFeedback || config.promoCode.invalidLabel }}
                  </p>
                </div>

                <div class="flex shrink-0 items-center gap-2">
                  <button
                    v-if="appliedDiscount?.code && isPromoCodeOpen"
                    type="button"
                    class="inline-flex items-center gap-1 text-[11px] font-medium text-[color:var(--color-accent-deep)]"
                    @click.stop="handleClearPromoCode"
                  >
                    <NuxtIcon name="ph:x-circle" class="text-[14px]" />
                    {{ config.promoCode.removeAction }}
                  </button>
                  <button
                    type="button"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(95,107,87,0.08)] text-[color:var(--color-ink-soft)] transition"
                    @click="togglePromoCode"
                  >
                    <NuxtIcon
                      name="ph:caret-down"
                      class="text-[16px] transition"
                      :class="isPromoCodeOpen ? 'rotate-180' : ''"
                    />
                  </button>
                </div>
              </div>

              <Transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="opacity-0 -translate-y-1"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition duration-150 ease-in"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 -translate-y-1"
              >
                <div v-if="isPromoCodeOpen" class="border-t border-[rgba(95,107,87,0.08)] px-3 pb-3 pt-2.5">
                  <div class="space-y-2">
                    <UiInput
                      v-model="promoCodeValue"
                      :placeholder="config.promoCode.placeholder"
                      size="md"
                      autocomplete="off"
                      class="w-full"
                    />

                    <UiButton
                      type="button"
                      variant="ghost"
                      size="sm"
                      full-width
                      class="justify-between rounded-[0.8rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.72)] px-3.5 text-[color:var(--color-ink)]"
                      :disabled="!promoCodeValue.trim() || isApplyingDiscount"
                      @click="handleApplyPromoCode"
                    >
                      <NuxtIcon v-if="isApplyingDiscount" name="ph:spinner-gap" class="animate-spin text-[15px]" />
                      <template v-else>
                        <span>{{ config.promoCode.action }}</span>
                        <NuxtIcon name="ph:arrow-right" class="text-[14px]" />
                      </template>
                    </UiButton>
                  </div>
                </div>
              </Transition>
            </div>

            <div class="my-3 h-px bg-[rgba(95,107,87,0.08)]" />

            <div class="flex items-end justify-between gap-3">
              <span class="text-[14px] font-medium text-[color:var(--color-ink)]">{{ config.labels.total }}</span>
              <span class="text-[20px] font-semibold text-[color:var(--color-ink)]">{{ totalPrice }}</span>
            </div>
          </section>
        </div>

        <footer class="cart-drawer__footer border-t border-[rgba(95,107,87,0.08)] px-5 py-4">
          <UiButton :to="items.length ? '/checkout' : ''" type="button" variant="solid" size="lg" full-width class="mb-3 rounded-[1rem]" :disabled="!items.length" @click="closeDrawer">
            {{ checkoutLabel }}
            <NuxtIcon name="ph:arrow-right" class="text-[16px]" />
          </UiButton>

          <UiButton type="button" variant="outline" size="md" full-width class="rounded-[1rem] text-[color:var(--color-ink-soft)]" @click="closeDrawer">
            {{ config.labels.continueShopping }}
          </UiButton>
        </footer>
        </aside>
      </Transition>
    </div>
  </Teleport>
</template>
