<script setup>
const props = defineProps({
  as: {
    type: String,
    default: 'div'
  }
})
</script>

<template>
  <component
    :is="props.as"
    class="ui-skeleton relative overflow-hidden rounded-[0.9rem] bg-[rgba(231,220,207,0.42)]"
  >
    <span class="ui-skeleton__shimmer absolute inset-0 block bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.48)_50%,transparent_100%)] animate-[ui-skeleton-shimmer_1.8s_ease-in-out_infinite]" />
  </component>
</template>

<style scoped>
@keyframes ui-skeleton-shimmer {
  0% {
    transform: translateX(-100%);
  }

  100% {
    transform: translateX(100%);
  }
}
</style>
