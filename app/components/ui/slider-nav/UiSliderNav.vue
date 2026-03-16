<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'

defineProps({
  previousLabel: {
    type: String,
    required: true
  },
  nextLabel: {
    type: String,
    required: true
  },
  prevDisabled: {
    type: Boolean,
    default: false
  },
  nextDisabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['previous', 'next'])
</script>

<template>
  <div class="ui-slider-nav flex items-center gap-2">
    <UiButton
      type="button"
      variant="outline"
      size="iconMd"
      :icon-only="true"
      class="ui-slider-nav__button"
      :aria-label="previousLabel"
      :disabled="prevDisabled"
      @click="emit('previous')"
    >
      <NuxtIcon name="ph:arrow-left" class="text-[16px]" />
    </UiButton>

    <UiButton
      type="button"
      variant="outline"
      size="iconMd"
      :icon-only="true"
      class="ui-slider-nav__button"
      :aria-label="nextLabel"
      :disabled="nextDisabled"
      @click="emit('next')"
    >
      <NuxtIcon name="ph:arrow-right" class="text-[16px]" />
    </UiButton>
  </div>
</template>
