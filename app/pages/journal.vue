<script setup>
const { t } = useI18n()

useSeoMeta({
  title: () => t('pages.journal.title'),
  description: () => t('pages.journal.description')
})
</script>

<template>
  <section class="px-5 py-16 lg:px-8">
    <div class="mx-auto max-w-5xl rounded-[2rem] border border-[color:var(--color-outline)] bg-[color:var(--color-surface-strong)] px-6 py-10 lg:px-10">
      <p class="eyebrow">{{ t('pages.journal.eyebrow') }}</p>
      <h1 class="headline-serif mt-4 text-5xl leading-none">{{ t('pages.journal.title') }}</h1>
      <p class="mt-6 max-w-3xl text-base leading-8 text-[color:var(--color-ink-soft)]">
        {{ t('pages.journal.description') }}
      </p>
    </div>
  </section>
</template>
