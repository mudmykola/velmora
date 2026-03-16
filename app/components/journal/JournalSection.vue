<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-journal px-5 lg:px-8">
    <div class="home-journal__inner mx-auto max-w-9xl">
      <div class="home-journal__head flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div class="home-journal__copy">
          <p class="home-journal__eyebrow eyebrow">{{ section.eyebrow }}</p>
          <h2 class="home-journal__title headline-serif mt-3 text-3xl sm:text-4xl">{{ section.title }}</h2>
        </div>
        <p class="home-journal__description max-w-xl text-sm leading-7 text-[color:var(--color-ink-soft)]">
          {{ section.description }}
        </p>
      </div>

      <div class="home-journal__grid mt-8 grid gap-5 lg:grid-cols-3">
        <NuxtLink
          v-for="item in section.items"
          :key="item.title"
          :to="item.href"
          class="home-journal__card rounded-[2rem] border border-[color:var(--color-outline)] bg-white/82 p-6 transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
        >
          <p class="home-journal__card-tag text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
            {{ item.tag }}
          </p>
          <h3 class="home-journal__card-title mt-4 headline-serif text-3xl leading-none">{{ item.title }}</h3>
          <p class="home-journal__card-description mt-4 text-sm leading-7 text-[color:var(--color-ink-soft)]">
            {{ item.description }}
          </p>
          <span class="home-journal__card-cta mt-6 inline-flex items-center gap-2 text-sm font-semibold">
            {{ item.cta }}
            <span aria-hidden="true">→</span>
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
