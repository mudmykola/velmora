<script setup>
const { t } = useI18n()
const localePath = useLocalePath()
const navigation = useSiteNavigation()
</script>

<template>
  <footer class="px-5 pb-8 pt-20 lg:px-8">
    <div class="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-[color:var(--color-outline)] bg-[rgba(255,255,255,0.72)] px-6 py-8 shadow-[var(--shadow-soft)] lg:grid-cols-[1.3fr_0.7fr] lg:px-10">
      <div class="space-y-4">
        <p class="eyebrow">{{ t('footer.eyebrow') }}</p>
        <h2 class="headline-serif text-4xl leading-none text-[color:var(--color-ink)] sm:text-5xl">
          {{ t('footer.title') }}
        </h2>
        <p class="max-w-2xl text-sm leading-7 text-[color:var(--color-ink-soft)]">
          {{ t('footer.description') }}
        </p>
      </div>

      <div class="grid gap-6 sm:grid-cols-2">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-accent-deep)]">
            {{ t('footer.navigation') }}
          </p>
          <div class="mt-4 flex flex-col gap-3 text-sm text-[color:var(--color-ink-soft)]">
            <NuxtLink
              v-for="item in navigation"
              :key="item.key"
              :to="item.to"
            >
              {{ item.label }}
            </NuxtLink>
          </div>
        </div>

        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-accent-deep)]">
            {{ t('footer.contact') }}
          </p>
          <div class="mt-4 space-y-3 text-sm text-[color:var(--color-ink-soft)]">
            <p>hello@velmora.store</p>
            <p>Instagram / Pinterest</p>
            <NuxtLink :to="localePath('/')" class="inline-flex items-center gap-2 font-semibold text-[color:var(--color-accent-deep)]">
              {{ t('footer.backHome') }}
              <Icon name="lucide:arrow-up-right" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
