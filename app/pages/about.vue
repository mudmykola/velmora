<script setup>
const { t } = useI18n()

useSeoMeta({
  title: () => t('pages.about.title'),
  description: () => t('pages.about.description')
})
</script>

<template>
  <section class="px-5 py-16 lg:px-8">
    <div class="mx-auto max-w-5xl rounded-[2rem] bg-[color:var(--color-accent-deep)] px-6 py-10 text-white lg:px-10">
      <p class="eyebrow !text-[rgba(255,255,255,0.72)]">{{ t('pages.about.eyebrow') }}</p>
      <h1 class="headline-serif mt-4 text-5xl leading-none">{{ t('pages.about.title') }}</h1>
      <p class="mt-6 max-w-3xl text-base leading-8 text-[rgba(255,255,255,0.84)]">
        {{ t('pages.about.description') }}
      </p>
    </div>
  </section>
</template>
