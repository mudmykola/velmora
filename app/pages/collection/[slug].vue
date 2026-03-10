<script setup>
const route = useRoute()
const { t } = useI18n()

const slug = computed(() => route.params.slug)

useSeoMeta({
  title: () => `${t('pages.collectionDetail.title')} ${slug.value}`,
  description: () => t('pages.collectionDetail.description')
})
</script>

<template>
  <section class="collection-detail-page px-5 py-16 lg:px-8">
    <div class="collection-detail-page__inner mx-auto max-w-5xl rounded-[2rem] border border-[color:var(--color-outline)] bg-white/70 px-6 py-10 shadow-[var(--shadow-soft)] lg:px-10">
      <p class="collection-detail-page__eyebrow eyebrow">{{ t('pages.collectionDetail.eyebrow') }}</p>
      <h1 class="collection-detail-page__title headline-serif mt-4 text-5xl leading-none">
        {{ slug }}
      </h1>
      <p class="collection-detail-page__description mt-6 max-w-3xl text-base leading-8 text-[color:var(--color-ink-soft)]">
        {{ t('pages.collectionDetail.description') }}
      </p>
    </div>
  </section>
</template>
