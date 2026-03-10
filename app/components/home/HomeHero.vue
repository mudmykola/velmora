<script setup>
defineProps({
  hero: {
    type: Object,
    required: true
  }
})

const localePath = useLocalePath()
</script>

<template>
  <section class="px-5 pt-10 lg:px-8 lg:pt-16">
    <div class="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div class="space-y-8">
        <div class="space-y-4">
          <p class="eyebrow">{{ hero.eyebrow }}</p>
          <h1 class="headline-serif max-w-4xl text-5xl leading-[0.92] text-[color:var(--color-ink)] sm:text-6xl lg:text-7xl">
            {{ hero.title }}
          </h1>
          <p class="max-w-2xl text-base leading-8 text-[color:var(--color-ink-soft)] sm:text-lg">
            {{ hero.description }}
          </p>
        </div>

        <div class="flex flex-col gap-4 sm:flex-row">
          <NuxtLink
            :to="localePath('/collections')"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-accent)] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[color:var(--color-accent-deep)]"
          >
            {{ hero.primaryCta }}
            <Icon name="lucide:arrow-right" />
          </NuxtLink>
          <NuxtLink
            :to="localePath('/about')"
            class="inline-flex items-center justify-center rounded-full border border-[color:var(--color-outline)] px-6 py-4 text-sm font-semibold"
          >
            {{ hero.secondaryCta }}
          </NuxtLink>
        </div>

        <dl class="grid gap-4 sm:grid-cols-3">
          <div
            v-for="stat in hero.stats"
            :key="stat.value"
            class="surface-card rounded-[1.5rem] px-5 py-5"
          >
            <dt class="text-xs uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">{{ stat.label }}</dt>
            <dd class="mt-3 headline-serif text-4xl text-[color:var(--color-accent-deep)]">{{ stat.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        <article class="surface-card relative overflow-hidden rounded-[2rem] px-6 py-8">
          <div class="absolute right-0 top-0 h-28 w-28 rounded-full bg-[rgba(188,122,86,0.18)] blur-2xl" />
          <p class="eyebrow">{{ hero.featureCard.eyebrow }}</p>
          <h2 class="headline-serif mt-4 text-4xl leading-none">{{ hero.featureCard.title }}</h2>
          <p class="mt-4 max-w-md text-sm leading-7 text-[color:var(--color-ink-soft)]">
            {{ hero.featureCard.description }}
          </p>
        </article>

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          <article
            v-for="item in hero.materialCards"
            :key="item.title"
            class="rounded-[1.75rem] border border-[color:var(--color-outline)] bg-[color:var(--color-surface-strong)] px-5 py-6"
          >
            <p class="text-xs uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">{{ item.eyebrow }}</p>
            <h3 class="headline-serif mt-3 text-3xl">{{ item.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-[color:var(--color-ink-soft)]">{{ item.description }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
