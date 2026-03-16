<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-promo-tiles px-5 lg:px-8">
    <div class="home-promo-tiles__inner mx-auto max-w-9xl">
      <div class="home-promo-tiles__head flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div class="home-promo-tiles__copy">
          <p class="home-promo-tiles__eyebrow eyebrow">{{ section.eyebrow }}</p>
          <h2 class="home-promo-tiles__title headline-serif mt-3 text-3xl sm:text-4xl">{{ section.title }}</h2>
        </div>
        <p class="home-promo-tiles__description max-w-xl text-sm leading-7 text-[color:var(--color-ink-soft)]">
          {{ section.description }}
        </p>
      </div>

      <div class="home-promo-tiles__grid mt-8 grid gap-5 lg:grid-cols-3">
        <NuxtLink
          v-for="item in section.items"
          :key="item.title"
          :to="item.href"
          class="home-promo-tiles__card group relative overflow-hidden rounded-[2rem] p-6 text-white transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
          :class="item.tone"
        >
          <div class="home-promo-tiles__overlay absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_45%)]" />
          <div class="home-promo-tiles__content relative flex min-h-[280px] flex-col justify-between">
            <div>
              <p class="home-promo-tiles__card-eyebrow text-xs uppercase tracking-[0.16em] text-white/72">{{ item.eyebrow }}</p>
              <h3 class="home-promo-tiles__card-title headline-serif mt-4 max-w-xs text-4xl leading-none">{{ item.title }}</h3>
              <p class="home-promo-tiles__card-description mt-4 max-w-sm text-sm leading-7 text-white/82">{{ item.description }}</p>
            </div>
            <span class="home-promo-tiles__card-cta inline-flex items-center gap-2 text-sm font-semibold">
              {{ item.cta }}
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
