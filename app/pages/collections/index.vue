<script setup>
import UiSkeleton from '~/components/ui/skeleton/UiSkeleton.vue'

const { t } = useI18n()
const {
  collections,
  pending,
  error
} = useCollectionsIndexPage()

useSeoMeta({
  title: () => t('pages.collections.title'),
  description: () => t('pages.collections.description')
})
</script>

<template>
  <section class="collections-page px-5 py-10 lg:px-8 lg:py-12">
    <div class="collections-page__inner mx-auto flex max-w-9xl flex-col gap-8">
      <header class="collections-page__hero overflow-hidden rounded-[1.65rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(241,239,232,0.72)] lg:h-[12.5rem]">
        <div class="collections-page__hero-copy px-4 py-4 sm:px-5 sm:py-4 lg:flex lg:h-full lg:flex-col lg:justify-center lg:px-6 lg:py-3.5">
          <p class="collections-page__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
            {{ t('pages.collections.eyebrow') }}
          </p>
          <h1 class="collections-page__title mt-1.5 max-w-[22ch] text-[22px] leading-[0.96] text-[color:var(--color-ink)] sm:max-w-[24ch] sm:text-[26px] lg:max-w-[30ch] lg:text-[1.85rem]">
            {{ t('pages.collections.title') }}
          </h1>
          <p class="collections-page__description mt-1.5 max-w-[56rem] text-[12px] leading-5 text-[color:var(--color-ink-soft)] line-clamp-2">
            {{ t('pages.collections.description') }}
          </p>

          <div class="collections-page__hero-meta mt-1.5 flex flex-wrap gap-1.5">
            <span class="collections-page__hero-meta-pill rounded-full bg-[color:var(--color-ink)] px-2.5 py-1 text-[10px] font-semibold text-white">
              {{ t('pages.collections.productCountSummary', { count: collections.length }) }}
            </span>
            <span class="collections-page__hero-meta-pill rounded-full bg-[rgba(95,107,87,0.08)] px-2.5 py-1 text-[10px] font-semibold text-[color:var(--color-ink-soft)]">
              {{ t('pages.collections.curatedLabel') }}
            </span>
          </div>
        </div>
      </header>

      <div
        v-if="pending"
        class="collections-page__grid grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        <article
          v-for="index in 6"
          :key="`collection-skeleton-${index}`"
          class="overflow-hidden rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(255,255,255,0.92)]"
        >
          <div class="relative aspect-[1/1] min-h-[19rem] overflow-hidden">
            <UiSkeleton class="absolute inset-0 h-full w-full rounded-none" />
            <div class="absolute inset-0 z-10 flex flex-col p-4 lg:p-5">
              <div class="absolute right-4 top-4 lg:right-5 lg:top-5">
                <UiSkeleton class="h-10 w-24 rounded-[0.7rem]" />
              </div>

              <div class="mt-auto -mx-4 -mb-4 flex flex-col gap-4 bg-[linear-gradient(180deg,rgba(16,18,17,0.02)_0%,rgba(16,18,17,0.52)_100%)] px-4 pb-4 pt-10 lg:-mx-5 lg:-mb-5 lg:px-5 lg:pb-5 lg:pt-12">
                <UiSkeleton class="h-10 w-2/3 max-w-[16rem]" />
                <UiSkeleton class="h-4 w-36" />
              </div>
            </div>
          </div>
        </article>
      </div>

      <div
        v-else-if="collections.length"
        class="collections-page__grid grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        <NuxtLink
          v-for="collection in collections"
          :key="collection.id"
          :to="`/collections/${collection.handle}`"
          class="collections-page__card group relative overflow-hidden rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(255,255,255,0.92)]"
        >
          <div class="collections-page__card-media relative aspect-[1/1] min-h-[19rem] overflow-hidden">
            <img
              v-if="collection.image?.url"
              :src="collection.image.url"
              :alt="collection.image.altText || collection.title"
              class="collections-page__card-image absolute inset-0 h-full w-full object-cover object-top"
            >
            <div class="collections-page__card-overlay absolute inset-0 bg-[linear-gradient(180deg,rgba(16,18,17,0.06)_0%,rgba(16,18,17,0.58)_100%)]" />

            <div class="collections-page__card-body absolute inset-0 z-10 flex flex-col p-4 lg:p-5">
              <div class="collections-page__card-top absolute right-4 top-4 flex items-start justify-end lg:right-5 lg:top-5">
                <span
                  v-if="collection.productsCount > 0"
                  class="collections-page__card-count rounded-[0.7rem] bg-[rgba(30,35,31,0.76)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
                >
                  {{ t('pages.collections.productCount', { count: collection.productsCount }) }}
                </span>
              </div>

              <div class="collections-page__card-content mt-auto -mx-4 -mb-4 flex flex-col gap-4 bg-[linear-gradient(180deg,rgba(16,18,17,0.02)_0%,rgba(16,18,17,0.7)_100%)] px-4 pb-4 pt-10 lg:-mx-5 lg:-mb-5 lg:px-5 lg:pb-5 lg:pt-12">
                <h2 class="collections-page__card-title max-w-[16ch] text-[1.5rem] leading-[1.02] text-white">
                  {{ collection.title }}
                </h2>
                <div class="collections-page__card-action inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                  <span>{{ t('pages.collections.action') }}</span>
                  <NuxtIcon name="ph:arrow-up-right" class="text-[15px]" />
                </div>
              </div>
            </div>
          </div>
        </NuxtLink>
      </div>

      <div
        v-else
        class="collections-page__empty rounded-[1.25rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(255,255,255,0.82)] px-5 py-8 shadow-[var(--shadow-soft)] lg:px-8"
      >
        <p class="collections-page__empty-eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
          {{ t('pages.collections.empty.eyebrow') }}
        </p>
        <h2 class="collections-page__empty-title mt-3 text-[1.75rem] leading-[1.02] text-[color:var(--color-ink)] lg:text-[2.2rem]">
          {{ t('pages.collections.empty.title') }}
        </h2>
        <p class="collections-page__empty-description mt-4 max-w-[60ch] text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
          {{ error ? t('pages.collections.error') : t('pages.collections.empty.description') }}
        </p>
      </div>
    </div>
  </section>
</template>
