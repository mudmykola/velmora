<script setup>
defineProps({
  items: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="product-detail-page__breadcrumbs mb-3 flex flex-wrap items-center gap-1.5 text-[11px] text-[color:var(--color-ink-soft)] lg:mb-4">
    <template v-for="(item, index) in items" :key="`${item.label}-${index}`">
      <NuxtLink
        v-if="item.href"
        :to="item.href"
        class="transition hover:text-[color:var(--color-ink)]"
      >
        {{ item.label }}
      </NuxtLink>
      <span v-else class="text-[color:var(--color-ink)]">
        {{ item.label }}
      </span>
      <NuxtIcon
        v-if="index < items.length - 1"
        name="ph:caret-right"
        class="text-[11px] text-[color:var(--color-ink-soft)]"
      />
    </template>
  </div>
</template>
