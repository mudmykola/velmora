<script setup>
const { t } = useI18n()
const localePath = useLocalePath()
const uiStore = useUiStore()
const navigation = useSiteNavigation()

</script>

<template>
  <header class="sticky top-0 z-40 border-b border-[color:var(--color-outline)] bg-[rgba(251,246,240,0.82)] backdrop-blur-xl">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
      <NuxtLink :to="localePath('/')" class="flex items-center gap-3">
        <span class="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--color-outline)] bg-white/70">
          <span class="headline-serif text-2xl font-semibold text-[color:var(--color-accent-deep)]">V</span>
        </span>
        <span>
          <span class="block text-lg font-semibold tracking-[0.18em] text-[color:var(--color-ink)]">VELMORA</span>
          <span class="block text-xs text-[color:var(--color-ink-soft)]">{{ t('brand.tagline') }}</span>
        </span>
      </NuxtLink>

      <nav class="hidden items-center gap-8 text-sm font-medium lg:flex">
        <NuxtLink
          v-for="item in navigation"
          :key="item.key"
          :to="item.to"
          class="transition hover:text-[color:var(--color-accent-deep)]"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="hidden items-center gap-4 lg:flex">
        <button class="rounded-full border border-[color:var(--color-outline)] px-4 py-2 text-sm font-semibold transition hover:border-[color:var(--color-accent)] hover:text-[color:var(--color-accent-deep)]">
          {{ t('common.cart') }}
        </button>
      </div>

      <button
        type="button"
        class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--color-outline)] lg:hidden"
        :aria-label="t('common.menu')"
        @click="uiStore.toggleMobileMenu()"
      >
        <Icon :name="uiStore.isMobileMenuOpen ? 'lucide:x' : 'lucide:menu'" class="text-xl" />
      </button>
    </div>

    <div v-if="uiStore.isMobileMenuOpen" class="border-t border-[color:var(--color-outline)] bg-[color:var(--color-surface)] px-5 py-4 lg:hidden">
      <nav class="flex flex-col gap-4">
        <NuxtLink
          v-for="item in navigation"
          :key="item.key"
          :to="item.to"
          class="text-sm font-semibold"
          @click="uiStore.closeMobileMenu()"
        >
          {{ item.label }}
        </NuxtLink>
        <button
          type="button"
          class="mt-2 rounded-full bg-[color:var(--color-accent)] px-4 py-3 text-sm font-semibold text-white"
        >
          {{ t('common.cart') }}
        </button>
      </nav>
    </div>
  </header>
</template>
