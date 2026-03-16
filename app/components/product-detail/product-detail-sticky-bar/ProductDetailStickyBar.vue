<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'

defineProps({
  product: {
    type: Object,
    required: true
  },
  selectedImage: {
    type: Object,
    default: null
  },
  selectedOptions: {
    type: Object,
    required: true
  },
  formattedPrice: {
    type: String,
    required: true
  },
  formattedCompareAtPrice: {
    type: String,
    default: ''
  },
  buttonLabel: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['add-to-cart'])
</script>

<template>
  <div class="product-detail-page__sticky pointer-events-none fixed bottom-4 left-1/2 z-30 hidden w-[min(94vw,58rem)] -translate-x-1/2 rounded-[1.2rem] border border-[rgba(95,107,87,0.14)] bg-[rgba(255,255,255,0.94)] p-2.5 shadow-[0_20px_60px_rgba(44,44,42,0.14)] backdrop-blur-xl lg:block">
    <div class="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3">
      <div v-if="selectedImage" class="h-12 w-12 overflow-hidden rounded-[0.9rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.72)]">
        <img :src="selectedImage.url" :alt="selectedImage.altText || product.title" class="h-full w-full object-cover">
      </div>
      <div class="min-w-0 flex-1">
        <p class="truncate text-[13px] font-semibold text-[color:var(--color-ink)]">{{ product.title }}</p>
        <p class="mt-1 whitespace-nowrap text-[12px] text-[color:var(--color-ink-soft)]">
          {{ selectedOptions.color }}
          <span v-if="selectedOptions.size">· {{ selectedOptions.size }}</span>
        </p>
      </div>
      <div class="min-w-[4.75rem] text-right">
        <p class="text-[15px] font-semibold text-[color:var(--color-ink)]">{{ formattedPrice }}</p>
        <p v-if="formattedCompareAtPrice" class="text-[12px] text-[color:var(--color-ink-soft)] line-through">{{ formattedCompareAtPrice }}</p>
      </div>
      <UiButton class="pointer-events-auto min-w-[10.75rem] justify-center whitespace-nowrap rounded-[0.95rem] px-5" leading-icon="ph:shopping-bag" @click="emit('add-to-cart')">
        {{ buttonLabel }}
      </UiButton>
    </div>
  </div>
</template>
