<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="checkout-summary-item flex gap-3 rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-white/72 p-3">
    <NuxtLink
      :to="item.href"
      class="checkout-summary-item__media relative block h-20 w-16 shrink-0 overflow-hidden rounded-[0.95rem] bg-[rgba(241,239,232,0.82)]"
    >
      <img
        v-if="item.image?.url"
        :src="item.image.url"
        :alt="item.image.altText || item.title"
        class="h-full w-full object-cover"
        loading="lazy"
      >
      <div
        v-else
        class="h-full w-full"
        :style="{ background: item.mediaColor || 'rgba(241,239,232,0.82)' }"
      />
      <span class="checkout-summary-item__quantity absolute right-1.5 top-1.5 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[color:var(--color-ink)] px-1.5 text-[10px] font-semibold text-white">
        {{ item.quantity }}
      </span>
    </NuxtLink>

    <div class="checkout-summary-item__body min-w-0 flex-1">
      <NuxtLink :to="item.href" class="block text-[13px] font-medium leading-5 text-[color:var(--color-ink)] transition hover:text-[color:var(--color-accent-deep)]">
        {{ item.title }}
      </NuxtLink>
      <p v-if="item.meta" class="mt-1 text-[11px] leading-5 text-[color:var(--color-ink-soft)]">
        {{ item.meta }}
      </p>
      <div class="mt-3 flex items-end justify-between gap-3">
        <span class="text-[11px] text-[color:var(--color-ink-soft)]">× {{ item.quantity }}</span>
        <span class="text-[13px] font-semibold text-[color:var(--color-ink)]">{{ item.formattedLinePrice }}</span>
      </div>
    </div>
  </article>
</template>
