<script setup>
const isMobileMenuOpen = ref(false)
const { t } = useI18n()
const navigation = computed(() => [
  { key: 'home', label: t('navigation.home'), to: '/' },
  { key: 'collection', label: t('navigation.collection'), to: '/collection' },
  { key: 'story', label: t('navigation.story'), to: '/about' },
  { key: 'journal', label: t('navigation.journal'), to: '/journal' }
])
</script>

<template>
  <header class="site-header sticky top-0 z-40 border-b border-[color:var(--color-outline)] bg-[rgba(251,246,240,0.82)] backdrop-blur-xl">
    <div class="site-header__inner mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
      <NuxtLink to="/" class="site-header__brand flex items-center gap-3">
        <span class="site-header__brand-mark flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--color-outline)] bg-white/70">
          <span class="site-header__brand-letter headline-serif text-2xl font-semibold text-[color:var(--color-accent-deep)]">V</span>
        </span>
        <span class="site-header__brand-copy">
          <span class="site-header__brand-name block text-lg font-semibold tracking-[0.18em] text-[color:var(--color-ink)]">VELMORA</span>
          <span class="site-header__brand-tagline block text-xs text-[color:var(--color-ink-soft)]">{{ t('brand.tagline') }}</span>
        </span>
      </NuxtLink>

      <nav class="site-header__nav hidden items-center gap-8 text-sm font-medium lg:flex">
        <NuxtLink
          v-for="item in navigation"
          :key="item.key"
          :to="item.to"
          class="site-header__nav-link transition hover:text-[color:var(--color-accent-deep)]"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="site-header__actions hidden items-center gap-4 lg:flex">
        <button class="site-header__cart rounded-full border border-[color:var(--color-outline)] px-4 py-2 text-sm font-semibold transition hover:border-[color:var(--color-accent)] hover:text-[color:var(--color-accent-deep)]">
          {{ t('common.cart') }}
        </button>
      </div>

      <button
        type="button"
        class="site-header__toggle inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--color-outline)] lg:hidden"
        :aria-label="t('common.menu')"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <span class="site-header__toggle-icon text-xl leading-none">{{ isMobileMenuOpen ? '×' : '≡' }}</span>
      </button>
    </div>

    <div v-if="isMobileMenuOpen" class="site-header__mobile border-t border-[color:var(--color-outline)] bg-[color:var(--color-surface)] px-5 py-4 lg:hidden">
      <nav class="site-header__mobile-nav flex flex-col gap-4">
        <NuxtLink
          v-for="item in navigation"
          :key="item.key"
          :to="item.to"
          class="site-header__mobile-link text-sm font-semibold"
          @click="isMobileMenuOpen = false"
        >
          {{ item.label }}
        </NuxtLink>
        <button
          type="button"
          class="site-header__mobile-cart mt-2 rounded-full bg-[color:var(--color-accent)] px-4 py-3 text-sm font-semibold text-white"
        >
          {{ t('common.cart') }}
        </button>
      </nav>
    </div>
  </header>
</template>
