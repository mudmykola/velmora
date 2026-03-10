<script setup>
const { t } = useI18n()

useSeoMeta({
  title: () => t('pages.collection.title'),
  description: () => t('pages.collection.description')
})
</script>

<template>
  <section class="collection-page px-5 py-16 lg:px-8">
    <div class="collection-page__inner mx-auto max-w-5xl rounded-[2rem] border border-[color:var(--color-outline)] bg-white/70 px-6 py-10 shadow-[var(--shadow-soft)] lg:px-10">
      <p class="collection-page__eyebrow eyebrow">{{ t('pages.collection.eyebrow') }}</p>
      <h1 class="collection-page__title headline-serif mt-4 text-5xl leading-none">{{ t('pages.collection.title') }}</h1>
      <p class="collection-page__description mt-6 max-w-3xl text-base leading-8 text-[color:var(--color-ink-soft)]">
        {{ t('pages.collection.description') }}
      </p>
    </div>
  </section>
</template>
