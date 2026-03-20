<script setup>
import CheckoutDeliveryFields from '~/components/checkout/delivery-fields/CheckoutDeliveryFields.vue'
import CheckoutSummaryItem from '~/components/checkout/CheckoutSummaryItem.vue'
import UiButton from '~/components/ui/button/UiButton.vue'
import UiInput from '~/components/ui/input/UiInput.vue'
import UiPaymentIcon from '~/components/ui/payment-icon/UiPaymentIcon.vue'
import UiSkeleton from '~/components/ui/skeleton/UiSkeleton.vue'

const props = defineProps({
  config: {
    type: Object,
    required: true
  },
  isHydrated: {
    type: Boolean,
    required: true
  },
  itemCount: {
    type: Number,
    required: true
  },
  summaryItems: {
    type: Array,
    default: () => []
  },
  summaryRows: {
    type: Array,
    default: () => []
  },
  shippingProgress: {
    type: Number,
    default: 0
  },
  shippingSummary: {
    type: String,
    default: ''
  },
  form: {
    type: Object,
    required: true
  },
  delivery: {
    type: Object,
    required: true
  },
  activeTab: {
    type: String,
    required: true
  },
  selectedShippingMethod: {
    type: Object,
    default: null
  },
  selectedPaymentMethod: {
    type: Object,
    default: null
  },
  promoCodeValue: {
    type: String,
    default: ''
  },
  appliedDiscount: {
    type: Object,
    default: null
  },
  discountError: {
    type: String,
    default: ''
  },
  isApplyingDiscount: {
    type: Boolean,
    default: false
  },
  contactStepComplete: {
    type: Boolean,
    default: false
  },
  deliveryStepComplete: {
    type: Boolean,
    default: false
  },
  paymentStepComplete: {
    type: Boolean,
    default: false
  },
  contactSummary: {
    type: String,
    default: ''
  },
  deliverySummary: {
    type: String,
    default: ''
  },
  paymentSummary: {
    type: String,
    default: ''
  },
  isSubmittingOrder: {
    type: Boolean,
    default: false
  },
  submitError: {
    type: String,
    default: ''
  },
  submitSuccess: {
    type: Boolean,
    default: false
  },
  canSubmit: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits([
  'set-active-tab',
  'continue-to-delivery',
  'continue-to-payment',
  'update:promo-code-value',
  'apply-promo-code',
  'remove-promo-code',
  'submit-order'
])

const setPromoCodeValue = (value) => {
  emit('update:promo-code-value', value)
}

const checkoutTabs = computed(() => ([
  {
    id: 'contact',
    label: props.config.contact.title,
    icon: 'ph:user-circle',
    done: props.contactStepComplete
  },
  {
    id: 'delivery',
    label: props.config.shipping.title,
    icon: 'ph:truck',
    done: props.deliveryStepComplete
  },
  {
    id: 'payment',
    label: props.config.payment.title,
    icon: 'ph:credit-card',
    done: props.paymentStepComplete
  }
]))
</script>

<template>
  <section class="checkout-page px-5 pb-12 pt-4 lg:px-8 lg:pb-16">
    <div class="checkout-page__inner mx-auto max-w-9xl overflow-visible rounded-[1.65rem] border border-[rgba(95,107,87,0.08)] bg-[color:var(--color-surface)] shadow-[0_20px_60px_rgba(44,44,42,0.06)]">
      <header class="checkout-page__header border-b border-[rgba(95,107,87,0.08)] bg-[color:var(--color-ink)] px-5 py-3.5 lg:px-8">
        <div class="grid gap-3 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-8">
          <div class="checkout-page__brand">
            <p class="text-[17px] font-semibold uppercase tracking-[0.14em] text-white">Solmio</p>
            <p class="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/54">{{ config.header.brandLabel }}</p>
          </div>

          <div class="checkout-page__header-trust flex flex-wrap items-center gap-2 lg:justify-end">
            <div
              v-for="item in config.header.trustItems"
              :key="item.label"
              class="checkout-page__header-trust-item inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-[rgba(255,255,255,0.12)] px-3 py-1.5 text-[10px] font-medium text-white"
            >
              <NuxtIcon :name="item.icon" class="text-[12px]" />
              <span>{{ item.label }}</span>
            </div>
          </div>
        </div>
      </header>

      <div v-if="isHydrated && itemCount" class="checkout-page__shipping-strip border-b border-[rgba(95,107,87,0.08)] bg-[rgba(234,243,222,0.86)] px-5 py-3 lg:px-8">
        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p class="text-[10px] font-medium uppercase tracking-[0.12em] text-[#27500A]">{{ config.shipping.title }}</p>
          <p class="text-[11px] font-semibold text-[color:var(--color-success,#1D9E75)]">{{ shippingSummary }}</p>
        </div>
        <div class="h-1.5 overflow-hidden rounded-full bg-[#C0DD97]">
          <div class="h-full rounded-full bg-[#3B6D11]" :style="{ width: `${shippingProgress}%` }" />
        </div>
      </div>

      <div v-if="!isHydrated" class="checkout-page__loading grid gap-5 px-5 py-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:px-8">
        <div class="space-y-4">
          <UiSkeleton class="h-8 w-64 rounded-[0.9rem]" />
          <UiSkeleton class="h-16 rounded-[1rem]" />
          <UiSkeleton class="h-12 rounded-[1rem]" />
          <UiSkeleton class="h-48 rounded-[1.25rem]" />
        </div>
        <div class="space-y-4">
          <UiSkeleton class="h-24 rounded-[1rem]" />
          <UiSkeleton class="h-40 rounded-[1.25rem]" />
        </div>
      </div>

      <div v-else-if="itemCount" class="checkout-page__layout grid lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start">
        <div class="checkout-page__content border-b border-[rgba(95,107,87,0.08)] lg:border-b-0 lg:border-r">
          <section class="checkout-page__section border-b border-[rgba(95,107,87,0.08)] px-5 py-4 lg:px-8">
            <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h1 class="text-[21px] font-semibold leading-[1.08] text-[color:var(--color-ink)] lg:text-[24px]">
                {{ config.title }}
              </h1>
              <p class="text-[11px] text-[color:var(--color-accent-deep)]">{{ config.contact.accountHint }}</p>
            </div>
            <p class="max-w-2xl text-[12px] leading-5 text-[color:var(--color-ink-soft)]">
              {{ config.description }}
            </p>
          </section>

          <section class="checkout-page__section border-b border-[rgba(95,107,87,0.08)] px-5 py-3.5 lg:px-8">
            <div class="grid gap-2 sm:grid-cols-3">
              <button
                v-for="tab in checkoutTabs"
                :key="tab.id"
                type="button"
                class="inline-flex items-center justify-center gap-2 rounded-[0.95rem] border px-3 py-2.5 text-[12px] font-medium transition"
                :class="props.activeTab === tab.id ? 'border-[color:var(--color-ink)] bg-[rgba(249,248,245,0.92)] text-[color:var(--color-ink)]' : 'border-[rgba(95,107,87,0.12)] bg-white/70 text-[color:var(--color-ink-soft)] hover:border-[rgba(95,107,87,0.22)] hover:text-[color:var(--color-ink)]'"
                @click="$emit('set-active-tab', tab.id)"
              >
                <NuxtIcon :name="tab.icon" class="text-[14px]" />
                <span>{{ tab.label }}</span>
                <NuxtIcon v-if="tab.done" name="ph:check-circle-fill" class="text-[14px] text-[color:var(--color-success,#1D9E75)]" />
              </button>
            </div>
          </section>

          <section v-if="props.activeTab === 'contact'" class="checkout-page__section border-b border-[rgba(95,107,87,0.08)] px-5 py-4 lg:px-8">
            <div class="mb-3 flex items-center gap-2">
              <NuxtIcon name="ph:user-circle" class="text-[17px] text-[color:var(--color-accent-deep)]" />
              <h2 class="text-[15px] font-semibold text-[color:var(--color-ink)]">{{ config.contact.title }}</h2>
            </div>

            <div class="grid gap-3 sm:grid-cols-2">
              <label class="block">
                <span class="mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">{{ config.contact.fields.firstName }}</span>
                <UiInput v-model="form.firstName" :placeholder="config.contact.fields.firstName" size="md" autocomplete="given-name" />
              </label>
              <label class="block">
                <span class="mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">{{ config.contact.fields.lastName }}</span>
                <UiInput v-model="form.lastName" :placeholder="config.contact.fields.lastName" size="md" autocomplete="family-name" />
              </label>
              <label class="block sm:col-span-2">
                <span class="mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">{{ config.contact.fields.email }}</span>
                <UiInput v-model="form.email" type="email" :placeholder="config.contact.fields.email" size="md" autocomplete="email" />
              </label>
              <label class="block sm:col-span-2">
                <span class="mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">{{ config.contact.fields.phone }}</span>
                <UiInput v-model="form.phone" type="tel" :placeholder="config.contact.fields.phone" size="md" autocomplete="tel" inputmode="tel" maxlength="17" />
              </label>
            </div>

            <label class="mt-3 inline-flex items-center gap-2.5 text-[11px] text-[color:var(--color-ink-soft)]">
              <input v-model="form.wantsNews" type="checkbox" class="h-4 w-4 rounded border-[rgba(95,107,87,0.16)] text-[color:var(--color-ink)] focus:ring-[rgba(95,107,87,0.12)]">
              <span>{{ config.contact.marketingLabel }}</span>
            </label>

            <div class="checkout-page__step-card checkout-page__step-card--contact mt-4 rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(249,248,245,0.72)] p-3.5">
              <div class="checkout-page__step-card-inner flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <div class="checkout-page__step-copy min-w-0">
                  <p class="checkout-page__step-eyebrow text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-ink-soft)]">
                    {{ config.contact.title }}
                  </p>
                  <p class="checkout-page__step-summary mt-1 text-[13px] leading-5 text-[color:var(--color-ink)]">
                    {{ contactSummary || config.flow.contactIncompleteLabel }}
                  </p>
                </div>
                <div class="checkout-page__step-actions">
                  <UiButton
                    type="button"
                    variant="solid"
                    size="lg"
                    trailing-icon="ph:arrow-right"
                    :disabled="!contactStepComplete"
                    @click="$emit('continue-to-delivery')"
                  >
                    {{ config.flow.contactContinueLabel }}
                  </UiButton>
                </div>
              </div>
            </div>
          </section>

          <section v-if="props.activeTab === 'delivery'" class="checkout-page__section border-b border-[rgba(95,107,87,0.08)] px-5 py-4 lg:px-8">
            <div class="mb-3 flex items-center gap-2">
              <NuxtIcon name="ph:truck" class="text-[17px] text-[color:var(--color-accent-deep)]" />
              <h2 class="text-[15px] font-semibold text-[color:var(--color-ink)]">{{ config.shipping.title }}</h2>
            </div>

            <CheckoutDeliveryFields
              :config="config.shipping"
              :form="form"
              :selected-shipping-method="selectedShippingMethod"
              :delivery="delivery"
            />

            <div class="mt-4 rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(249,248,245,0.92)] p-3.5">
              <div class="flex items-start gap-3">
                <div class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-white text-[color:var(--color-accent-deep)]">
                  <NuxtIcon name="ph:gift" class="text-[16px]" />
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p class="text-[13px] font-medium text-[color:var(--color-ink)]">{{ config.giftWrap.title }}</p>
                      <p class="mt-1 text-[11px] leading-5 text-[color:var(--color-ink-soft)]">{{ config.giftWrap.description }}</p>
                    </div>
                    <label class="inline-flex items-center gap-2.5">
                      <span class="text-[11px] font-semibold text-[color:var(--color-ink)]">{{ config.giftWrap.priceLabel }}</span>
                      <input v-model="form.giftWrap" type="checkbox" class="h-5 w-5 rounded border-[rgba(95,107,87,0.16)] text-[color:var(--color-ink)] focus:ring-[rgba(95,107,87,0.12)]">
                    </label>
                  </div>
                  <UiInput
                    v-if="form.giftWrap"
                    v-model="form.giftMessage"
                    :placeholder="config.giftWrap.messagePlaceholder"
                    size="md"
                    autocomplete="off"
                    class="mt-3"
                  />
                </div>
              </div>
            </div>

            <div class="checkout-page__step-card checkout-page__step-card--delivery mt-4 rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(249,248,245,0.72)] p-3.5">
              <div class="checkout-page__step-card-inner flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <div class="checkout-page__step-copy min-w-0">
                  <p class="checkout-page__step-eyebrow text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-ink-soft)]">
                    {{ config.flow.deliverySummaryTitle }}
                  </p>
                  <p class="checkout-page__step-summary mt-1 text-[13px] leading-5 text-[color:var(--color-ink)]">
                    {{ deliverySummary || config.flow.deliveryIncompleteLabel }}
                  </p>
                </div>
                <div class="checkout-page__step-actions">
                  <UiButton
                    type="button"
                    variant="solid"
                    size="lg"
                    trailing-icon="ph:arrow-right"
                    :disabled="!deliveryStepComplete"
                    @click="$emit('continue-to-payment')"
                  >
                    {{ config.flow.deliveryContinueLabel }}
                  </UiButton>
                </div>
              </div>
            </div>
          </section>

          <section v-if="props.activeTab === 'payment'" class="checkout-page__section border-b border-[rgba(95,107,87,0.08)] px-5 py-4 lg:px-8">
            <div class="mb-3 flex items-center gap-2">
              <NuxtIcon name="ph:credit-card" class="text-[17px] text-[color:var(--color-accent-deep)]" />
              <h2 class="text-[15px] font-semibold text-[color:var(--color-ink)]">{{ config.payment.title }}</h2>
            </div>

            <div class="space-y-2.5">
              <button
                v-for="method in config.payment.methods"
                :key="method.id"
                type="button"
                class="checkout-page__choice w-full rounded-[0.95rem] border px-3.5 py-2.5 text-left transition"
                :class="method.id === selectedPaymentMethod?.id ? 'border-[color:var(--color-ink)] bg-[rgba(249,248,245,0.92)]' : 'border-[rgba(95,107,87,0.12)] bg-white/72 hover:border-[rgba(95,107,87,0.24)]'"
                @click="form.paymentMethod = method.id"
              >
                <div class="flex items-start gap-3">
                  <span
                    class="mt-0.5 inline-flex h-4 w-4 shrink-0 rounded-full border"
                    :class="method.id === selectedPaymentMethod?.id ? 'border-[color:var(--color-ink)] bg-[color:var(--color-ink)] shadow-[inset_0_0_0_3px_white]' : 'border-[rgba(95,107,87,0.18)] bg-white'"
                  />
                  <div class="min-w-0">
                    <p class="text-[12px] font-medium text-[color:var(--color-ink)]">{{ method.title }}</p>
                    <p class="mt-0.5 text-[11px] leading-4 text-[color:var(--color-ink-soft)]">{{ method.meta }}</p>
                  </div>
                </div>
              </button>
            </div>

            <div v-if="selectedPaymentMethod?.id === 'card'" class="mt-4 grid gap-3 rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(249,248,245,0.62)] p-3 sm:grid-cols-2">
              <label class="block sm:col-span-2">
                <span class="mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">{{ config.payment.cardFields.number }}</span>
                <UiInput v-model="form.cardNumber" :placeholder="config.payment.cardFields.number" size="md" autocomplete="cc-number" inputmode="numeric" maxlength="19" />
              </label>
              <label class="block">
                <span class="mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">{{ config.payment.cardFields.expiry }}</span>
                <UiInput v-model="form.cardExpiry" :placeholder="config.payment.cardFields.expiry" size="md" autocomplete="cc-exp" inputmode="numeric" maxlength="5" />
              </label>
              <label class="block">
                <span class="mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">{{ config.payment.cardFields.cvc }}</span>
                <UiInput v-model="form.cardCvc" :placeholder="config.payment.cardFields.cvc" size="md" autocomplete="cc-csc" inputmode="numeric" maxlength="3" />
              </label>
            </div>

            <div class="mt-4 rounded-[1rem] border border-[rgba(95,107,87,0.12)] bg-[rgba(249,248,245,0.92)] p-3.5">
              <div class="flex items-center justify-between gap-3">
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">{{ config.promoCode.title }}</p>
                  <p
                    v-if="appliedDiscount?.code"
                    class="mt-1 text-[12px] text-[color:var(--color-success,#1D9E75)]"
                  >
                    {{ appliedDiscount.code }}
                  </p>
                  <p
                    v-else-if="discountError"
                    class="mt-1 text-[12px] leading-5 text-[color:var(--color-accent-deep)]"
                  >
                    {{ discountError }}
                  </p>
                </div>

                <UiButton
                  v-if="appliedDiscount?.code"
                  variant="ghost"
                  size="sm"
                  @click="$emit('remove-promo-code')"
                >
                  {{ config.promoCode.removeLabel }}
                </UiButton>
              </div>

              <div v-if="!appliedDiscount?.code" class="mt-3 flex flex-col gap-2 sm:flex-row">
                <div class="w-full">
                  <span class="mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">{{ config.promoCode.placeholder }}</span>
                  <UiInput
                    :model-value="promoCodeValue"
                    :placeholder="config.promoCode.placeholder"
                    size="md"
                    class="w-full"
                    @update:model-value="setPromoCodeValue"
                  />
                </div>
                <UiButton
                  type="button"
                  variant="outline"
                  size="md"
                  class="shrink-0 self-end"
                  :disabled="!promoCodeValue.trim() || isApplyingDiscount"
                  @click="$emit('apply-promo-code')"
                >
                  <NuxtIcon v-if="isApplyingDiscount" name="ph:spinner-gap" class="animate-spin text-[15px]" />
                  <template v-else>{{ config.promoCode.actionLabel }}</template>
                </UiButton>
              </div>
            </div>

            <div class="mt-4 rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(249,248,245,0.72)] p-3.5">
              <p class="text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-ink-soft)]">{{ config.flow.paymentSummaryTitle }}</p>
              <div class="mt-3 space-y-2.5">
                <div class="checkout-page__recap-row flex items-start gap-3 rounded-[0.9rem] bg-white/72 px-3 py-2.5">
                  <span class="checkout-page__recap-icon inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-[rgba(249,248,245,0.92)] text-[color:var(--color-accent-deep)]">
                    <NuxtIcon name="ph:user-circle" class="text-[15px]" />
                  </span>
                  <div class="min-w-0 flex-1">
                    <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-ink-soft)]">{{ config.contact.title }}</p>
                    <p class="mt-1 text-[13px] leading-5 text-[color:var(--color-ink)] break-words">
                      {{ contactSummary || config.flow.contactPendingLabel }}
                    </p>
                  </div>
                </div>

                <div class="checkout-page__recap-row flex items-start gap-3 rounded-[0.9rem] bg-white/72 px-3 py-2.5">
                  <span class="checkout-page__recap-icon inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-[rgba(249,248,245,0.92)] text-[color:var(--color-accent-deep)]">
                    <NuxtIcon name="ph:truck" class="text-[15px]" />
                  </span>
                  <div class="min-w-0 flex-1">
                    <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-ink-soft)]">{{ config.shipping.title }}</p>
                    <p class="mt-1 text-[13px] leading-5 text-[color:var(--color-ink)] break-words">
                      {{ deliverySummary || config.flow.deliveryPendingLabel }}
                    </p>
                  </div>
                </div>

                <div class="checkout-page__recap-row flex items-start gap-3 rounded-[0.9rem] bg-white/72 px-3 py-2.5">
                  <span class="checkout-page__recap-icon inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-[rgba(249,248,245,0.92)] text-[color:var(--color-accent-deep)]">
                    <NuxtIcon name="ph:credit-card" class="text-[15px]" />
                  </span>
                  <div class="min-w-0 flex-1">
                    <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-ink-soft)]">{{ config.payment.title }}</p>
                    <p class="mt-1 text-[13px] leading-5 text-[color:var(--color-ink)] break-words">
                      {{ paymentSummary || config.flow.paymentIncompleteLabel }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside class="checkout-page__summary border-t border-[rgba(95,107,87,0.08)] bg-[rgba(241,239,232,0.82)] px-4 py-4 lg:border-l lg:border-t-0 lg:px-5">
          <div class="lg:sticky lg:top-[6.35rem]">
            <div class="mb-3">
              <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">{{ config.summary.title }}</p>
              <p class="mt-1 text-[12px] leading-5 text-[color:var(--color-ink-soft)]">{{ config.summary.note }}</p>
            </div>

            <div class="space-y-2.5">
              <CheckoutSummaryItem
                v-for="item in summaryItems"
                :key="item.id"
                :item="item"
              />
            </div>

            <div class="mt-4 rounded-[1.1rem] border border-[rgba(95,107,87,0.08)] bg-white/72 p-3.5">
              <div class="space-y-2.5">
                <div
                  v-for="row in summaryRows"
                  :key="row.id"
                  class="flex items-start justify-between gap-3"
                  :class="row.emphasized ? 'pt-2 text-[15px] font-semibold text-[color:var(--color-ink)]' : 'text-[13px]'"
                >
                  <span :class="row.emphasized ? 'text-[color:var(--color-ink)]' : 'text-[color:var(--color-ink-soft)]'">{{ row.label }}</span>
                  <span class="max-w-[10rem] text-right leading-5 text-[color:var(--color-ink)]">{{ row.value }}</span>
                </div>
              </div>

              <div class="mt-4 flex flex-wrap gap-2">
                <UiPaymentIcon
                  v-for="brand in config.summary.paymentBrands"
                  :key="brand.brand"
                  :brand="brand.brand"
                />
              </div>
            </div>

            <UiButton
              type="button"
              variant="solid"
              size="lg"
              full-width
              class="mt-4"
              :disabled="!canSubmit || isSubmittingOrder || submitSuccess"
              @click="$emit('submit-order')"
            >
              <NuxtIcon v-if="isSubmittingOrder" name="ph:spinner-gap" class="animate-spin text-[15px]" />
              <template v-if="submitSuccess">{{ config.cta.successLabel }}</template>
              <template v-else-if="isSubmittingOrder">{{ config.cta.loadingLabel }}</template>
              <template v-else>{{ config.cta.label }}</template>
            </UiButton>
            <p
              v-if="submitError"
              class="mt-2.5 text-center text-[11px] leading-5 text-[color:var(--color-accent-deep)]"
            >
              {{ submitError }}
            </p>
            <p
              v-else-if="submitSuccess"
              class="mt-2.5 text-center text-[11px] leading-5 text-[color:var(--color-success,#1D9E75)]"
            >
              {{ config.cta.successNote }}
            </p>
            <p
              v-else
              class="mt-2.5 text-center text-[11px] leading-5 text-[color:var(--color-ink-soft)]"
            >
              {{ config.cta.note }}
            </p>
          </div>
        </aside>
      </div>

      <div v-else class="checkout-page__empty px-5 py-10 text-center lg:px-8 lg:py-14">
        <p class="eyebrow text-[color:var(--color-accent-deep)]">{{ config.empty.eyebrow }}</p>
        <h1 class="headline-serif mt-3 text-[32px] leading-[1.02] text-[color:var(--color-ink)]">
          {{ config.empty.title }}
        </h1>
        <p class="mx-auto mt-4 max-w-2xl text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
          {{ config.empty.description }}
        </p>
        <UiButton to="/collections" class="mt-6">
          {{ config.empty.actionLabel }}
        </UiButton>
      </div>
    </div>
  </section>
</template>
