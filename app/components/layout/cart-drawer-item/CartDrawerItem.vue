<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['remove', 'increase', 'decrease'])
</script>

<template>
  <article class="cart-drawer-item flex gap-3">
    <div class="cart-drawer-item__media relative h-[4.25rem] w-[4.25rem] shrink-0 overflow-hidden rounded-[0.8rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.55)]">
      <img
        v-if="props.item.image?.url"
        :src="props.item.image.url"
        :alt="props.item.image.altText || props.item.title"
        class="h-full w-full object-cover"
      >
      <div
        v-else
        class="h-full w-full"
        :style="{ background: props.item.mediaColor || 'rgba(231,220,207,0.9)' }"
      />
    </div>

    <div class="cart-drawer-item__body min-w-0 flex-1">
      <div class="cart-drawer-item__top mb-1 flex items-start justify-between gap-3">
        <div>
          <NuxtLink
            :to="props.item.href"
            class="cart-drawer-item__title block text-[13px] font-medium leading-5 text-[color:var(--color-ink)]"
          >
            {{ props.item.title }}
          </NuxtLink>
          <p class="cart-drawer-item__meta mt-0.5 text-[11px] leading-5 text-[color:var(--color-ink-soft)]">
            {{ props.item.meta }}
          </p>
          <p
            v-if="props.item.note"
            class="cart-drawer-item__note mt-1 text-[11px] font-medium leading-4 text-[color:var(--color-success,#1D9E75)]"
          >
            {{ props.item.note }}
          </p>
        </div>

        <button
          type="button"
          class="cart-drawer-item__remove inline-flex h-7 w-7 items-center justify-center rounded-[0.7rem] border border-[rgba(95,107,87,0.08)] text-[color:var(--color-ink-soft)]"
          :aria-label="props.item.removeLabel"
          @click="emit('remove')"
        >
          <NuxtIcon name="ph:trash" class="text-[15px]" />
        </button>
      </div>

      <div class="cart-drawer-item__bottom flex items-end justify-between gap-3">
        <div class="cart-drawer-item__quantity inline-flex items-center overflow-hidden rounded-[0.72rem] border border-[rgba(95,107,87,0.12)] bg-white">
          <button
            type="button"
            class="cart-drawer-item__quantity-button inline-flex h-8 w-8 items-center justify-center text-[color:var(--color-ink-soft)]"
            :aria-label="props.item.decreaseLabel"
            @click="emit('decrease')"
          >
            <NuxtIcon name="ph:minus" class="text-[14px]" />
          </button>
          <span class="cart-drawer-item__quantity-value inline-flex h-8 min-w-9 items-center justify-center border-x border-[rgba(95,107,87,0.12)] px-2 text-[12px] font-semibold text-[color:var(--color-ink)]">
            {{ props.item.quantity }}
          </span>
          <button
            type="button"
            class="cart-drawer-item__quantity-button inline-flex h-8 w-8 items-center justify-center text-[color:var(--color-ink-soft)]"
            :aria-label="props.item.increaseLabel"
            @click="emit('increase')"
          >
            <NuxtIcon name="ph:plus" class="text-[14px]" />
          </button>
        </div>

        <div class="cart-drawer-item__price text-right">
          <p
            v-if="props.item.compareAt"
            class="cart-drawer-item__compare text-[11px] leading-4 text-[color:var(--color-ink-soft)] line-through"
          >
            {{ props.item.compareAt }}
          </p>
          <p class="cart-drawer-item__current text-[15px] font-semibold leading-5 text-[color:var(--color-accent-deep)]">
            {{ props.item.price }}
          </p>
        </div>
      </div>
    </div>
  </article>
</template>
