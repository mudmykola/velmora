<script setup>
const props = defineProps({
  brand: {
    type: String,
    required: true
  }
})

const normalizedBrand = computed(() => String(props.brand || '').toLowerCase())
</script>

<template>
  <span
    class="ui-payment-icon inline-flex h-6 min-w-[2.6rem] items-center justify-center rounded-[0.65rem] border border-[rgba(95,107,87,0.08)] bg-white px-2 text-[10px] font-semibold text-[color:var(--color-ink)]"
    :aria-label="normalizedBrand"
  >
    <template v-if="normalizedBrand === 'visa'">
      <span class="text-[10px] font-black uppercase tracking-[0.06em] text-[#1A1F71]">VISA</span>
    </template>

    <template v-else-if="normalizedBrand === 'mastercard'">
      <span class="relative inline-flex h-3.5 w-7 items-center justify-center">
        <span class="absolute left-0 h-3.5 w-3.5 rounded-full bg-[#EB001B]" />
        <span class="absolute right-0 h-3.5 w-3.5 rounded-full bg-[#F79E1B]" />
      </span>
    </template>

    <template v-else-if="normalizedBrand === 'apple-pay'">
      <span class="inline-flex items-center gap-0.5 text-[10px] font-semibold">
        <NuxtIcon name="ph:apple-logo" class="text-[11px]" />
        <span>Pay</span>
      </span>
    </template>

    <template v-else-if="normalizedBrand === 'google-pay'">
      <span class="inline-flex items-center gap-0.5 text-[10px] font-semibold">
        <span class="font-black text-[#4285F4]">G</span>
        <span>Pay</span>
      </span>
    </template>

    <template v-else>
      <span class="uppercase tracking-[0.06em]">{{ brand }}</span>
    </template>
  </span>
</template>
