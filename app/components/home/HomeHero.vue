<script setup>
defineProps({
  hero: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-hero px-5 pt-10 lg:px-8 lg:pt-16">
    <div class="home-hero__inner mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div class="home-hero__content space-y-8">
        <div class="home-hero__copy space-y-4">
          <p class="home-hero__eyebrow eyebrow">{{ hero.eyebrow }}</p>
          <h1 class="home-hero__title headline-serif max-w-4xl text-5xl leading-[0.92] text-[color:var(--color-ink)] sm:text-6xl lg:text-7xl">
            {{ hero.title }}
          </h1>
          <p class="home-hero__description max-w-2xl text-base leading-8 text-[color:var(--color-ink-soft)] sm:text-lg">
            {{ hero.description }}
          </p>
        </div>

        <div class="home-hero__actions flex flex-col gap-4 sm:flex-row">
          <NuxtLink
            to="/collection"
            class="home-hero__action home-hero__action--primary inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-accent)] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[color:var(--color-accent-deep)]"
          >
            {{ hero.primaryCta }}
            <span class="home-hero__action-icon" aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="home-hero__action home-hero__action--secondary inline-flex items-center justify-center rounded-full border border-[color:var(--color-outline)] px-6 py-4 text-sm font-semibold"
          >
            {{ hero.secondaryCta }}
          </NuxtLink>
        </div>

        <dl class="home-hero__stats grid gap-4 sm:grid-cols-3">
          <div
            v-for="stat in hero.stats"
            :key="stat.value"
            class="home-hero__stat surface-card rounded-[1.5rem] px-5 py-5"
          >
            <dt class="home-hero__stat-label text-xs uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">{{ stat.label }}</dt>
            <dd class="home-hero__stat-value mt-3 headline-serif text-4xl text-[color:var(--color-accent-deep)]">{{ stat.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="home-hero__aside grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        <article class="home-hero__feature surface-card relative overflow-hidden rounded-[2rem] px-6 py-8">
          <div class="home-hero__feature-glow absolute right-0 top-0 h-28 w-28 rounded-full bg-[rgba(188,122,86,0.18)] blur-2xl" />
          <p class="home-hero__feature-eyebrow eyebrow">{{ hero.featureCard.eyebrow }}</p>
          <h2 class="home-hero__feature-title headline-serif mt-4 text-4xl leading-none">{{ hero.featureCard.title }}</h2>
          <p class="home-hero__feature-description mt-4 max-w-md text-sm leading-7 text-[color:var(--color-ink-soft)]">
            {{ hero.featureCard.description }}
          </p>
        </article>

        <div class="home-hero__materials grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          <article
            v-for="item in hero.materialCards"
            :key="item.title"
            class="home-hero__material rounded-[1.75rem] border border-[color:var(--color-outline)] bg-[color:var(--color-surface-strong)] px-5 py-6"
          >
            <p class="home-hero__material-eyebrow text-xs uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">{{ item.eyebrow }}</p>
            <h3 class="home-hero__material-title headline-serif mt-3 text-3xl">{{ item.title }}</h3>
            <p class="home-hero__material-description mt-3 text-sm leading-7 text-[color:var(--color-ink-soft)]">{{ item.description }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
