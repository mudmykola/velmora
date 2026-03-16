<script setup>
const props = defineProps({
  section: {
    type: Object,
    required: true
  }
})

const { t } = useI18n()

const gridPattern = [
  'xl:col-span-5 xl:row-span-2',
  'xl:col-span-3',
  'xl:col-span-4',
  'xl:col-span-4',
  'xl:col-span-3'
]

function resolveItemHref(item) {
  if (item.href) {
    return item.href
  }

  if (item.collectionHandle) {
    return `/collections/${item.collectionHandle}`
  }

  return '/collections'
}

function resolveIconName(icon) {
  return typeof icon === 'string' && icon.length ? icon : 'ph:grid-four'
}

function resolveToneClass(tone) {
  return typeof tone === 'string' ? tone : ''
}

function resolveHandleLabel(item) {
  if (typeof item.collectionTitle === 'string' && item.collectionTitle.length) {
    return item.collectionTitle
  }

  if (typeof item.collectionHandle === 'string' && item.collectionHandle.length) {
    return item.collectionHandle
  }

  if (typeof item.handleLabel === 'string' && item.handleLabel.length) {
    return item.handleLabel
  }

  return 'Collection'
}

function resolveCardTitle(item) {
  return resolveHandleLabel(item)
}

function resolveProductCountLabel(item) {
  if (Number.isFinite(item.collectionProductsCount) && item.collectionProductsCount > 0) {
    return t('home.categoryRailMeta.productCount', {
      count: item.collectionProductsCount
    })
  }

  return ''
}

function resolveCardClass(index) {
  return gridPattern[index] || 'xl:col-span-4'
}

function isLargeCard(index) {
  return index === 0
}

const visibleItems = computed(() => {
  return (props.section.items || []).slice(0, 5)
})
</script>

<template>
  <section class="home-category-rail px-5 lg:px-8">
    <div class="home-category-rail__inner mx-auto max-w-9xl">
      <div class="home-category-rail__head mb-6 grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(15rem,0.75fr)] lg:items-end">
        <div class="home-category-rail__copy max-w-5xl">
          <p class="home-category-rail__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
            {{ props.section.eyebrow }}
          </p>
          <h2 class="home-category-rail__title mt-2 max-w-5xl text-[26px] leading-[1.08] text-[color:var(--color-ink)] lg:text-[34px]">
            {{ props.section.title }}
          </h2>
          <p class="home-category-rail__description mt-3 max-w-[72ch] text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
            {{ props.section.description }}
          </p>
        </div>

        <div class="home-category-rail__summary flex flex-col gap-3 rounded-[1rem] border border-[rgba(95,107,87,0.1)] bg-[rgba(255,255,255,0.76)] p-4 backdrop-blur-sm">
          <p class="text-[13px] leading-6 text-[color:var(--color-ink-soft)]">
            {{ props.section.summary || t('home.categoryRailMeta.summary') }}
          </p>
          <NuxtLink
            v-if="props.section.primaryCta"
            :to="props.section.primaryHref || '/collections'"
            class="inline-flex items-center gap-2 text-[13px] font-semibold text-[color:var(--color-ink)]"
          >
            <span>{{ props.section.primaryCta }}</span>
            <NuxtIcon name="ph:arrow-right" class="text-[15px]" />
          </NuxtLink>
        </div>
      </div>

      <div class="home-category-rail__grid grid gap-4 md:grid-cols-2 xl:auto-rows-[minmax(14rem,1fr)] xl:grid-cols-12">
        <NuxtLink
          v-for="(item, index) in visibleItems"
          :key="`${props.section.id}-${item.collectionHandle || item.title || index}`"
          :to="resolveItemHref(item)"
          class="home-category-rail__card group relative overflow-hidden rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(255,255,255,0.9)]"
          :class="resolveCardClass(index)"
        >
          <div class="home-category-rail__media relative h-full min-h-[16rem] overflow-hidden" :class="resolveToneClass(item.tone)">
            <img
              v-if="item.collectionImage?.url"
              :src="item.collectionImage.url"
              :alt="item.collectionImage.altText || resolveCardTitle(item)"
              class="absolute inset-0 h-full w-full object-cover object-top"
            >
            <div
              class="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,18,17,0.04)_0%,rgba(16,18,17,0.52)_100%)]"
              :class="{
                'bg-[linear-gradient(180deg,rgba(16,18,17,0.03)_0%,rgba(16,18,17,0.18)_100%)]': !item.collectionImage?.url,
                'bg-[linear-gradient(180deg,rgba(16,18,17,0.03)_0%,rgba(16,18,17,0.42)_100%)]': !isLargeCard(index)
              }"
            />

            <div class="relative z-10 flex h-full flex-col justify-between p-4 lg:p-5">
              <div class="flex items-start justify-end gap-3">
                <span
                  v-if="resolveProductCountLabel(item)"
                  class="rounded-[0.7rem] bg-[rgba(30,35,31,0.76)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
                >
                  {{ resolveProductCountLabel(item) }}
                </span>
              </div>

              <div
                class="max-w-[34rem] rounded-[0.9rem] backdrop-blur-[2px]"
                :class="isLargeCard(index)
                  ? 'bg-[rgba(18,22,20,0.22)] p-4'
                  : 'bg-[rgba(18,22,20,0.14)] p-3'"
              >
                <h3
                  class="max-w-[18ch] leading-[1.02] text-white"
                  :class="isLargeCard(index) ? 'text-[22px] lg:text-[30px]' : 'text-[18px] lg:text-[22px]'"
                >
                  {{ resolveCardTitle(item) }}
                </h3>

                <div
                  class="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.12em] text-white"
                  :class="isLargeCard(index) ? 'mt-4 text-[12px]' : 'mt-3 text-[11px]'"
                >
                  <NuxtIcon :name="resolveIconName(item.icon)" class="text-[14px]" />
                  <span>{{ item.cta || t('home.categoryRailMeta.openCollection') }}</span>
                  <NuxtIcon name="ph:arrow-up-right" class="text-[15px]" />
                </div>
              </div>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
