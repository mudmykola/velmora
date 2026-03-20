<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'

defineProps({
  config: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="checkout-thank-you-page px-5 pb-12 pt-5 lg:px-8 lg:pb-16">
    <div class="checkout-thank-you-page__inner mx-auto max-w-5xl overflow-hidden rounded-[1.75rem] border border-[rgba(95,107,87,0.08)] bg-[color:var(--color-surface)] shadow-[0_20px_60px_rgba(44,44,42,0.06)]">
      <div class="checkout-thank-you-page__hero border-b border-[rgba(95,107,87,0.08)] bg-[linear-gradient(135deg,rgba(249,248,245,0.98),rgba(238,232,223,0.94))] px-6 py-8 lg:px-10 lg:py-10">
        <p class="checkout-thank-you-page__eyebrow text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-accent-deep)]">
          {{ config.eyebrow }}
        </p>
        <div class="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div class="checkout-thank-you-page__copy max-w-3xl">
            <h1 class="checkout-thank-you-page__title headline-serif text-[34px] leading-[0.96] text-[color:var(--color-ink)] lg:text-[46px]">
              {{ config.title }}
            </h1>
            <p class="checkout-thank-you-page__description mt-4 max-w-2xl text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
              {{ config.description }}
            </p>
          </div>

          <div class="checkout-thank-you-page__badge inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-white text-[color:var(--color-success,#1D9E75)] shadow-[0_16px_36px_rgba(44,44,42,0.08)]">
            <NuxtIcon name="ph:check-circle-fill" class="text-[28px]" />
          </div>
        </div>
      </div>

      <div class="checkout-thank-you-page__body grid gap-5 px-6 py-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:px-10 lg:py-8">
        <div class="checkout-thank-you-page__content">
          <div class="checkout-thank-you-page__note rounded-[1.25rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(249,248,245,0.72)] p-4 lg:p-5">
            <div class="flex items-start gap-3">
              <div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-white text-[color:var(--color-accent-deep)]">
                <NuxtIcon name="ph:telegram-logo" class="text-[18px]" />
              </div>
              <div class="min-w-0">
                <p class="text-[14px] font-semibold text-[color:var(--color-ink)]">
                  {{ config.telegramTitle }}
                </p>
                <p class="mt-1 text-[13px] leading-6 text-[color:var(--color-ink-soft)]">
                  {{ config.telegramDescription }}
                </p>
              </div>
            </div>
          </div>

          <div class="checkout-thank-you-page__steps mt-5 grid gap-3">
            <div
              v-for="item in config.items"
              :key="item.title"
              class="checkout-thank-you-page__step rounded-[1.1rem] border border-[rgba(95,107,87,0.08)] bg-white/72 p-4"
            >
              <div class="flex items-start gap-3">
                <div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.12)] bg-[rgba(249,248,245,0.9)] text-[color:var(--color-accent-deep)]">
                  <NuxtIcon :name="item.icon" class="text-[18px]" />
                </div>
                <div class="min-w-0">
                  <p class="text-[14px] font-semibold text-[color:var(--color-ink)]">
                    {{ item.title }}
                  </p>
                  <p class="mt-1 text-[13px] leading-6 text-[color:var(--color-ink-soft)]">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside class="checkout-thank-you-page__aside rounded-[1.25rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(249,248,245,0.72)] p-4 lg:p-5">
          <p class="text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-ink-soft)]">
            {{ config.actionsEyebrow }}
          </p>
          <div class="mt-4 grid gap-3">
            <UiButton to="/" size="lg" full-width>
              {{ config.primaryAction }}
            </UiButton>
            <UiButton to="/collections" variant="ghost" size="lg" full-width>
              {{ config.secondaryAction }}
            </UiButton>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
