<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'

defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-brand-story px-5 lg:px-8">
    <div class="home-brand-story__inner mx-auto max-w-9xl overflow-hidden rounded-[1.5rem] border border-[rgba(95,107,87,0.1)] bg-[rgba(244,238,229,0.88)]">
      <div class="home-brand-story__grid grid gap-0 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div class="home-brand-story__copy px-5 py-6 sm:px-6 lg:px-8 lg:py-8">
          <p class="home-brand-story__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
            {{ section.eyebrow }}
          </p>
          <h2 class="home-brand-story__title mt-3 max-w-[16ch] text-[30px] leading-[1.02] text-[color:var(--color-ink)] sm:text-[36px] lg:text-[42px]">
            {{ section.title }}
          </h2>
          <p class="home-brand-story__description mt-4 max-w-[42ch] text-[14px] leading-7 text-[color:var(--color-ink-soft)] sm:text-[15px]">
            {{ section.description }}
          </p>

          <div class="home-brand-story__detail mt-6 inline-flex max-w-[24rem] items-start gap-3 rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-white/72 px-4 py-3">
            <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.85rem] bg-[rgba(44,44,42,0.06)] text-[color:var(--color-ink)]">
              <NuxtIcon name="ph:flower-lotus" class="text-[20px]" />
            </span>
            <div class="min-w-0">
              <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-accent-deep)]">
                {{ section.eyebrow }}
              </p>
              <p class="mt-1 text-[13px] leading-6 text-[color:var(--color-ink-soft)]">
                {{ section.description }}
              </p>
            </div>
          </div>

          <UiButton :to="section.href" variant="solid" size="lg" trailing-icon="ph:arrow-right" class="home-brand-story__cta mt-6 w-fit">
            {{ section.cta }}
          </UiButton>
        </div>

        <div class="home-brand-story__media relative min-h-[300px] overflow-hidden border-t border-[rgba(95,107,87,0.08)] bg-[rgba(222,214,201,0.72)] lg:min-h-[100%] lg:border-l lg:border-t-0">
          <img
            v-if="section.imageSrc"
            :src="section.imageSrc"
            :alt="section.imageAlt || section.title"
            class="absolute inset-0 h-full w-full object-cover"
          >
          <div
            v-else
            class="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.55),transparent_32%),linear-gradient(135deg,rgba(226,214,201,0.98),rgba(197,183,166,0.92))]"
          />

          <div class="absolute inset-0 bg-[linear-gradient(180deg,rgba(44,44,42,0.04)_0%,rgba(44,44,42,0.18)_100%)]" />

          <div class="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
            <div class="inline-flex max-w-[18rem] items-start gap-3 rounded-[1rem] border border-white/20 bg-[rgba(255,255,255,0.82)] px-4 py-3 backdrop-blur-sm">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.85rem] bg-[rgba(44,44,42,0.08)] text-[color:var(--color-ink)]">
                <NuxtIcon name="ph:sparkle" class="text-[20px]" />
              </span>
              <div class="min-w-0">
                <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-accent-deep)]">
                  {{ section.eyebrow }}
                </p>
                <p class="mt-1 text-[13px] leading-5 text-[color:var(--color-ink)]">
                  {{ section.title }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
