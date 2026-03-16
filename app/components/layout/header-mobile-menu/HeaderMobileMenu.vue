<script setup>
defineProps({
  tabs: {
    type: Array,
    default: () => []
  },
  quickLinks: {
    type: Array,
    default: () => []
  },
  utilityStoryLabel: {
    type: String,
    required: true
  },
  utilityAccountLabel: {
    type: String,
    required: true
  },
  cartLabel: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['close', 'open-cart'])
</script>

<template>
  <section class="header-mobile-menu border-t border-[rgba(95,107,87,0.08)] bg-[color:rgba(248,243,237,0.98)] px-5 py-5 lg:hidden">
    <div class="header-mobile-menu__inner space-y-5">
      <nav class="header-mobile-menu__nav space-y-2">
        <NuxtLink
          v-for="tab in tabs"
          :key="tab.key"
          :to="tab.to"
          class="header-mobile-menu__nav-link flex items-center justify-between rounded-[1rem] border border-[rgba(95,107,87,0.1)] bg-white/88 px-4 py-3"
          @click="emit('close')"
        >
          <span class="text-[15px] font-medium text-[color:var(--color-ink)]">{{ tab.label }}</span>
          <NuxtIcon name="ph:arrow-right" class="text-[16px] text-[color:var(--color-ink-soft)]" />
        </NuxtLink>
      </nav>

      <div class="header-mobile-menu__chips flex gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <NuxtLink
          v-for="item in quickLinks"
          :key="item.label"
          :to="item.href"
          class="header-mobile-menu__chip shrink-0 rounded-full border border-[rgba(95,107,87,0.12)] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-ink)]"
          @click="emit('close')"
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <div class="header-mobile-menu__utilities grid grid-cols-3 gap-3">
        <NuxtLink
          to="/about"
          class="header-mobile-menu__utility inline-flex items-center justify-center rounded-[0.9rem] border border-[rgba(95,107,87,0.1)] bg-white/88 px-3 py-3 text-[color:var(--color-ink)]"
          :aria-label="utilityStoryLabel"
          @click="emit('close')"
        >
          <NuxtIcon name="ph:book-open-text" class="text-[18px]" />
        </NuxtLink>

        <button
          type="button"
          class="header-mobile-menu__utility inline-flex items-center justify-center rounded-[0.9rem] border border-[rgba(95,107,87,0.1)] bg-white/88 px-3 py-3 text-[color:var(--color-ink)]"
          :aria-label="utilityAccountLabel"
        >
          <NuxtIcon name="ph:user" class="text-[18px]" />
        </button>

        <button
          type="button"
          class="header-mobile-menu__utility inline-flex items-center justify-center rounded-[0.9rem] bg-[color:var(--color-ink)] px-3 py-3 text-white"
          :aria-label="cartLabel"
          @click="emit('open-cart')"
        >
          <NuxtIcon name="ph:shopping-bag" class="text-[18px]" />
        </button>
      </div>
    </div>
  </section>
</template>
