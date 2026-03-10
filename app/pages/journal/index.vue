<script setup>
const { t } = useI18n()

useSeoMeta({
  title: () => t('pages.journal.title'),
  description: () => t('pages.journal.description')
})
</script>

<template>
  <section class="journal-page px-5 py-16 lg:px-8">
    <div class="journal-page__inner mx-auto max-w-5xl rounded-[2rem] border border-[color:var(--color-outline)] bg-[color:var(--color-surface-strong)] px-6 py-10 lg:px-10">
      <p class="journal-page__eyebrow eyebrow">{{ t('pages.journal.eyebrow') }}</p>
      <h1 class="journal-page__title headline-serif mt-4 text-5xl leading-none">{{ t('pages.journal.title') }}</h1>
      <p class="journal-page__description mt-6 max-w-3xl text-base leading-8 text-[color:var(--color-ink-soft)]">
        {{ t('pages.journal.description') }}
      </p>
    </div>
  </section>
</template>
