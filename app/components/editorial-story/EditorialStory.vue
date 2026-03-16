<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-editorial-story px-5 lg:px-8">
    <div class="home-editorial-story__inner mx-auto grid max-w-9xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <article class="home-editorial-story__lead relative overflow-hidden rounded-[2.5rem] bg-[color:var(--color-surface-strong)] px-6 py-8 sm:px-8 sm:py-10">
        <div class="home-editorial-story__glow absolute right-0 top-0 h-36 w-36 rounded-full bg-[rgba(201,122,99,0.18)] blur-3xl" />
        <div class="home-editorial-story__content relative">
          <p class="home-editorial-story__eyebrow eyebrow">{{ section.eyebrow }}</p>
          <h2 class="home-editorial-story__title headline-serif mt-4 max-w-3xl text-4xl leading-[0.95] sm:text-5xl">
            {{ section.title }}
          </h2>
          <p class="home-editorial-story__description mt-5 max-w-2xl text-sm leading-8 text-[color:var(--color-ink-soft)] sm:text-base">
            {{ section.description }}
          </p>
          <blockquote class="home-editorial-story__quote mt-8 max-w-2xl border-l-2 border-[color:var(--color-accent)] pl-5 text-lg leading-8 text-[color:var(--color-ink)]">
            {{ section.quote }}
          </blockquote>
          <div class="home-editorial-story__actions mt-8 flex flex-col gap-3 sm:flex-row">
            <NuxtLink
              to="/about"
              class="home-editorial-story__action inline-flex items-center justify-center rounded-full bg-[color:var(--color-accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--color-accent-deep)]"
            >
              {{ section.primaryCta }}
            </NuxtLink>
            <NuxtLink
              to="/journal"
              class="home-editorial-story__action inline-flex items-center justify-center rounded-full border border-[color:var(--color-outline)] px-6 py-3 text-sm font-semibold"
            >
              {{ section.secondaryCta }}
            </NuxtLink>
          </div>
        </div>
      </article>

      <aside class="home-editorial-story__aside grid gap-5">
        <article
          v-for="item in section.cards"
          :key="item.title"
          class="home-editorial-story__card rounded-[1.75rem] border border-[color:var(--color-outline)] bg-white/80 px-6 py-6"
        >
          <h3 class="home-editorial-story__card-title text-lg font-semibold">{{ item.title }}</h3>
          <p class="home-editorial-story__card-description mt-3 text-sm leading-7 text-[color:var(--color-ink-soft)]">
            {{ item.description }}
          </p>
        </article>
        <p class="home-editorial-story__note rounded-[1.75rem] bg-[color:var(--color-ink)] px-6 py-6 text-sm leading-7 text-white/82">
          {{ section.note }}
        </p>
      </aside>
    </div>
  </section>
</template>
