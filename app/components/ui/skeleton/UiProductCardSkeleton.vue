<script setup>
import UiSkeleton from '~/components/ui/skeleton/UiSkeleton.vue'

const props = defineProps({
  mode: {
    type: String,
    default: 'grid'
  }
})

const cardWidthClass = computed(() => {
  return props.mode === 'rail'
    ? 'w-[min(82vw,20rem)] min-w-[min(82vw,20rem)] sm:w-[19rem] sm:min-w-[19rem]'
    : 'w-full'
})
</script>

<template>
  <article
    class="ui-product-card-skeleton flex flex-col overflow-hidden rounded-[1.15rem] border border-[rgba(95,107,87,0.08)] bg-white/92"
    :class="cardWidthClass"
  >
    <UiSkeleton class="aspect-[4/5] w-full rounded-none" />

    <div class="space-y-3 px-4 py-4">
      <div class="flex items-center justify-between gap-3">
        <UiSkeleton class="h-5 w-20 rounded-full" />
        <UiSkeleton class="h-5 w-16 rounded-full" />
      </div>

      <UiSkeleton class="h-7 w-3/4" />

      <div class="space-y-2">
        <UiSkeleton class="h-4 w-full" />
        <UiSkeleton class="h-4 w-2/3" />
      </div>

      <div class="flex gap-2">
        <UiSkeleton class="h-10 w-10 rounded-full" />
        <UiSkeleton class="h-10 w-10 rounded-full" />
        <UiSkeleton class="h-10 w-10 rounded-full" />
      </div>

      <UiSkeleton class="h-11 w-full rounded-[0.95rem]" />
    </div>
  </article>
</template>
