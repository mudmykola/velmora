<script setup>
const { t } = useI18n()

useSeoMeta({
  title: () => t('pages.collections.title'),
  description: () => t('pages.collections.description')
})
</script>

<template>
  <section class="px-5 py-16 lg:px-8">
    <div class="mx-auto max-w-5xl rounded-[2rem] border border-[color:var(--color-outline)] bg-white/70 px-6 py-10 shadow-[var(--shadow-soft)] lg:px-10">
      <p class="eyebrow">{{ t('pages.collections.eyebrow') }}</p>
      <h1 class="headline-serif mt-4 text-5xl leading-none">{{ t('pages.collections.title') }}</h1>
      <p class="mt-6 max-w-3xl text-base leading-8 text-[color:var(--color-ink-soft)]">
        {{ t('pages.collections.description') }}
      </p>
    </div>
  </section>
</template>
