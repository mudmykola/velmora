<script setup>
import HeaderNav from '../header-nav/HeaderNav.vue'

defineProps({
  brandTagline: {
    type: String,
    required: true
  },
  tabs: {
    type: Array,
    default: () => []
  },
  activeTabKey: {
    type: String,
    default: ''
  },
  utilityAccountLabel: {
    type: String,
    required: true
  },
  utilityStoryLabel: {
    type: String,
    required: true
  },
  utilityWishlistLabel: {
    type: String,
    required: true
  },
  cartLabel: {
    type: String,
    required: true
  },
  searchActionLabel: {
    type: String,
    required: true
  },
  mobileMenuLabel: {
    type: String,
    required: true
  },
  cartCount: {
    type: Number,
    default: 0
  },
  isMobileMenuOpen: {
    type: Boolean,
    default: false
  },
  isDesktopSearchOpen: {
    type: Boolean,
    default: false
  },
  isMobileSearchOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits([
  'toggle-mobile-menu',
  'toggle-desktop-search',
  'toggle-mobile-search',
  'select-tab',
  'open-cart',
  'open-story',
  'open-wishlist',
  'open-account'
])
</script>

<template>
  <div class="header-main border-b border-[rgba(95,107,87,0.1)] px-5 py-4 lg:px-8 lg:py-5">
    <div class="header-main__mobile flex items-center justify-between gap-4 lg:hidden">
      <div class="header-main__mobile-left flex items-center">
        <button
          type="button"
          class="header-main__toggle inline-flex h-10 w-10 items-center justify-center rounded-[0.75rem] border border-[rgba(95,107,87,0.14)] bg-white/86 text-[color:var(--color-ink)]"
          :aria-label="mobileMenuLabel"
          @click="emit('toggle-mobile-menu')"
        >
          <NuxtIcon :name="isMobileMenuOpen ? 'ph:x' : 'ph:list'" class="text-[18px]" />
        </button>
      </div>

      <NuxtLink to="/" class="header-main__brand flex min-w-0 flex-col items-center justify-center gap-0.5 text-center">
        <span class="header-main__brand-name headline-serif text-[30px] leading-none tracking-[0.06em] text-[color:var(--color-ink)]">
          Solmio
        </span>
        <span class="header-main__brand-tagline text-[10px] uppercase tracking-[0.2em] text-[color:var(--color-ink-soft)]">
          {{ brandTagline }}
        </span>
      </NuxtLink>

      <div class="header-main__actions flex items-center gap-2">
        <button
          type="button"
          class="header-main__action hidden h-10 w-10 items-center justify-center rounded-[0.75rem] border border-[rgba(95,107,87,0.14)] bg-white/86 text-[color:var(--color-ink)] lg:inline-flex"
          :aria-label="searchActionLabel"
          @click="emit('toggle-desktop-search')"
        >
          <NuxtIcon :name="isDesktopSearchOpen ? 'ph:x' : 'ph:magnifying-glass'" class="text-[17px]" />
        </button>

        <button
          type="button"
          class="header-main__action inline-flex h-10 w-10 items-center justify-center rounded-[0.75rem] border border-[rgba(95,107,87,0.14)] bg-white/86 text-[color:var(--color-ink)] lg:hidden"
          :aria-label="searchActionLabel"
          @click="emit('toggle-mobile-search')"
        >
          <NuxtIcon :name="isMobileSearchOpen ? 'ph:x' : 'ph:magnifying-glass'" class="text-[17px]" />
        </button>

        <button
          type="button"
          class="header-main__action hidden h-10 w-10 items-center justify-center rounded-[0.75rem] border border-[rgba(95,107,87,0.14)] bg-white/86 text-[color:var(--color-ink)] lg:inline-flex"
          :aria-label="utilityWishlistLabel"
          @click="emit('open-wishlist')"
        >
          <NuxtIcon name="ph:heart" class="text-[17px]" />
        </button>

        <button
          type="button"
          class="header-main__action hidden h-10 w-10 items-center justify-center rounded-[0.75rem] border border-[rgba(95,107,87,0.14)] bg-white/86 text-[color:var(--color-ink)] lg:inline-flex"
          :aria-label="utilityAccountLabel"
          @click="emit('open-account')"
        >
          <NuxtIcon name="ph:user" class="text-[17px]" />
        </button>

        <button
          type="button"
          class="header-main__cart relative inline-flex h-10 w-10 items-center justify-center rounded-[0.75rem] bg-[color:var(--color-ink)] text-white"
          :aria-label="cartLabel"
          @click="emit('open-cart')"
        >
          <NuxtIcon name="ph:shopping-bag" class="text-[17px]" />
          <span
            v-if="cartCount > 0"
            class="header-main__cart-count absolute -right-1.5 -top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[color:var(--color-accent)] px-1 text-[9px] font-semibold text-white"
          >
            {{ cartCount }}
          </span>
        </button>
      </div>
    </div>

    <div class="header-main__desktop mx-auto hidden max-w-9xl items-center gap-8 lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto]">
      <NuxtLink to="/" class="header-main__brand flex flex-col gap-0.5">
        <span class="header-main__brand-name headline-serif text-[34px] leading-none tracking-[0.05em] text-[color:var(--color-ink)]">
          Solmio
        </span>
        <span class="header-main__brand-tagline text-[10px] uppercase tracking-[0.2em] text-[color:var(--color-ink-soft)]">
          {{ brandTagline }}
        </span>
      </NuxtLink>

      <HeaderNav
        :tabs="tabs"
        :active-tab-key="activeTabKey"
        @select-tab="emit('select-tab', $event)"
      />

      <div class="header-main__actions flex items-center gap-2">
        <button
          type="button"
          class="header-main__action inline-flex h-10 w-10 items-center justify-center rounded-[0.75rem] border border-[rgba(95,107,87,0.14)] bg-white/86 text-[color:var(--color-ink)]"
          :aria-label="searchActionLabel"
          @click="emit('toggle-desktop-search')"
        >
          <NuxtIcon :name="isDesktopSearchOpen ? 'ph:x' : 'ph:magnifying-glass'" class="text-[17px]" />
        </button>

        <NuxtLink
          to="/about"
          class="header-main__action inline-flex h-10 w-10 items-center justify-center rounded-[0.75rem] border border-[rgba(95,107,87,0.14)] bg-white/86 text-[color:var(--color-ink)]"
          :aria-label="utilityStoryLabel"
          @click="emit('open-story')"
        >
          <NuxtIcon name="ph:book-open-text" class="text-[17px]" />
        </NuxtLink>

        <button
          type="button"
          class="header-main__action inline-flex h-10 w-10 items-center justify-center rounded-[0.75rem] border border-[rgba(95,107,87,0.14)] bg-white/86 text-[color:var(--color-ink)]"
          :aria-label="utilityWishlistLabel"
          @click="emit('open-wishlist')"
        >
          <NuxtIcon name="ph:heart" class="text-[17px]" />
        </button>

        <button
          type="button"
          class="header-main__action inline-flex h-10 w-10 items-center justify-center rounded-[0.75rem] border border-[rgba(95,107,87,0.14)] bg-white/86 text-[color:var(--color-ink)]"
          :aria-label="utilityAccountLabel"
          @click="emit('open-account')"
        >
          <NuxtIcon name="ph:user" class="text-[17px]" />
        </button>

        <button
          type="button"
          class="header-main__cart relative inline-flex h-10 w-10 items-center justify-center rounded-[0.75rem] bg-[color:var(--color-ink)] text-white"
          :aria-label="cartLabel"
          @click="emit('open-cart')"
        >
          <NuxtIcon name="ph:shopping-bag" class="text-[17px]" />
          <span
            v-if="cartCount > 0"
            class="header-main__cart-count absolute -right-1.5 -top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[color:var(--color-accent)] px-1 text-[9px] font-semibold text-white"
          >
            {{ cartCount }}
          </span>
        </button>
      </div>
    </div>
  </div>
</template>
