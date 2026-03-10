<script setup>
const { t } = useI18n()
const navigation = computed(() => [
  { key: 'home', label: t('navigation.home'), to: '/' },
  { key: 'collection', label: t('navigation.collection'), to: '/collection' },
  { key: 'story', label: t('navigation.story'), to: '/about' },
  { key: 'journal', label: t('navigation.journal'), to: '/journal' }
])
</script>

<template>
  <footer class="site-footer px-5 pb-8 pt-20 lg:px-8">
    <div class="site-footer__inner mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-[color:var(--color-outline)] bg-[rgba(255,255,255,0.72)] px-6 py-8 shadow-[var(--shadow-soft)] lg:grid-cols-[1.3fr_0.7fr] lg:px-10">
      <div class="site-footer__brand space-y-4">
        <p class="site-footer__eyebrow eyebrow">{{ t('footer.eyebrow') }}</p>
        <h2 class="site-footer__title headline-serif text-4xl leading-none text-[color:var(--color-ink)] sm:text-5xl">
          {{ t('footer.title') }}
        </h2>
        <p class="site-footer__description max-w-2xl text-sm leading-7 text-[color:var(--color-ink-soft)]">
          {{ t('footer.description') }}
        </p>
      </div>

      <div class="site-footer__columns grid gap-6 sm:grid-cols-2">
        <div class="site-footer__column site-footer__column--navigation">
          <p class="site-footer__column-title text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-accent-deep)]">
            {{ t('footer.navigation') }}
          </p>
          <div class="site-footer__links mt-4 flex flex-col gap-3 text-sm text-[color:var(--color-ink-soft)]">
            <NuxtLink
              v-for="item in navigation"
              :key="item.key"
              :to="item.to"
              class="site-footer__link"
            >
              {{ item.label }}
            </NuxtLink>
          </div>
        </div>

        <div class="site-footer__column site-footer__column--contact">
          <p class="site-footer__column-title text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-accent-deep)]">
            {{ t('footer.contact') }}
          </p>
          <div class="site-footer__contact mt-4 space-y-3 text-sm text-[color:var(--color-ink-soft)]">
            <p class="site-footer__contact-item">hello@velmora.store</p>
            <p class="site-footer__contact-item">Instagram / Pinterest</p>
            <NuxtLink to="/" class="site-footer__home-link inline-flex items-center gap-2 font-semibold text-[color:var(--color-accent-deep)]">
              {{ t('footer.backHome') }}
              <span class="site-footer__home-link-icon" aria-hidden="true">↗</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
