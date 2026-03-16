<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'

defineProps({
  hero: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-hero px-5 pt-6 lg:px-8">
    <div class="home-hero__inner mx-auto grid max-w-9xl gap-8 overflow-hidden rounded-[2rem] bg-[rgba(241,239,232,0.92)] px-5 py-8 sm:px-7 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.58fr)] lg:px-8 lg:py-10">
      <div class="home-hero__content self-center">
        <p class="home-hero__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
          {{ hero.eyebrow }}
        </p>

        <h1 class="home-hero__title headline-serif mt-4 max-w-[16ch] text-[34px] leading-[0.98] text-[color:var(--color-ink)] sm:text-[40px] lg:text-[48px]">
          {{ hero.title }}
        </h1>

        <p class="home-hero__description mt-4 max-w-[34rem] text-[14px] leading-7 text-[color:var(--color-ink-soft)] lg:text-[16px]">
          {{ hero.description }}
        </p>

        <div class="home-hero__actions mt-6 flex flex-col gap-3 sm:flex-row">
          <UiButton to="/collections" variant="solid" size="lg" trailing-icon="ph:arrow-up-right">
            {{ hero.primaryCta }}
          </UiButton>

          <UiButton to="/collections" variant="outline" size="lg">
            {{ hero.secondaryCta }}
          </UiButton>
        </div>

        <div class="home-hero__benefits mt-6 flex flex-wrap gap-x-4 gap-y-2">
          <p
            v-for="item in hero.stats"
            :key="item.label"
            class="inline-flex items-center gap-2 text-[12px] font-medium text-[color:var(--color-ink-soft)]"
          >
            <NuxtIcon name="ph:check" class="text-[14px] text-[color:var(--color-accent-deep)]" />
            <span>{{ item.label }}</span>
          </p>
        </div>
      </div>

      <div class="home-hero__visual relative min-h-[280px] overflow-hidden rounded-[1.5rem] bg-[rgba(211,209,199,0.75)] lg:min-h-[420px]">
        <img
          src="/images/hero.webp"
          alt="Solmio hero"
          class="absolute inset-0 h-full w-full object-cover"
        >
        <div class="absolute inset-0 bg-[linear-gradient(180deg,rgba(24,30,26,0.06)_0%,rgba(24,30,26,0.24)_100%)]" />
      </div>
    </div>
  </section>
</template>
