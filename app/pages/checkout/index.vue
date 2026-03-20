<script setup>
import CheckoutPage from '~/components/checkout/CheckoutPage.vue'
import { useCheckoutPage } from '~/composables/useCheckoutPage'

const { t, tm, rt, locale } = useI18n()

const {
  config,
  isHydrated,
  itemCount,
  summaryItems,
  summaryRows,
  shippingProgress,
  shippingSummary,
  form,
  delivery,
  activeTab,
  selectedShippingMethod,
  selectedPaymentMethod,
  promoCodeValue,
  appliedDiscount,
  discountError,
  isApplyingDiscount,
  contactStepComplete,
  deliveryStepComplete,
  paymentStepComplete,
  contactSummary,
  deliverySummary,
  paymentSummary,
  canSubmit,
  isSubmittingOrder,
  submitError,
  submitSuccess,
  setActiveTab,
  continueToDelivery,
  continueToPayment,
  applyPromoCode,
  removePromoCode,
  submitCheckout
} = useCheckoutPage({
  t,
  tm,
  rt,
  locale
})
</script>

<template>
  <CheckoutPage
    :config="config"
    :is-hydrated="isHydrated"
    :item-count="itemCount"
    :summary-items="summaryItems"
    :summary-rows="summaryRows"
    :shipping-progress="shippingProgress"
    :shipping-summary="shippingSummary"
    :form="form"
    :delivery="delivery"
    :active-tab="activeTab"
    :selected-shipping-method="selectedShippingMethod"
    :selected-payment-method="selectedPaymentMethod"
    :promo-code-value="promoCodeValue"
    :applied-discount="appliedDiscount"
    :discount-error="discountError"
    :is-applying-discount="isApplyingDiscount"
    :contact-step-complete="contactStepComplete"
    :delivery-step-complete="deliveryStepComplete"
    :payment-step-complete="paymentStepComplete"
    :contact-summary="contactSummary"
    :delivery-summary="deliverySummary"
    :payment-summary="paymentSummary"
    :can-submit="canSubmit"
    :is-submitting-order="isSubmittingOrder"
    :submit-error="submitError"
    :submit-success="submitSuccess"
    @set-active-tab="setActiveTab"
    @continue-to-delivery="continueToDelivery"
    @continue-to-payment="continueToPayment"
    @update:promo-code-value="promoCodeValue = $event"
    @apply-promo-code="applyPromoCode"
    @remove-promo-code="removePromoCode"
    @submit-order="submitCheckout"
  />
</template>
