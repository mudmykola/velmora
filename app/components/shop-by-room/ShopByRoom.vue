<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-shop-by-room px-5 lg:px-8">
    <div class="home-shop-by-room__inner mx-auto max-w-9xl">
      <div class="home-shop-by-room__head flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div class="home-shop-by-room__copy">
          <p class="home-shop-by-room__eyebrow eyebrow">{{ section.eyebrow }}</p>
          <h2 class="home-shop-by-room__title headline-serif mt-3 text-3xl sm:text-4xl">{{ section.title }}</h2>
        </div>
        <p class="home-shop-by-room__description max-w-xl text-sm leading-7 text-[color:var(--color-ink-soft)]">
          {{ section.description }}
        </p>
      </div>

      <div class="home-shop-by-room__grid mt-8 grid gap-5 md:grid-cols-3">
        <NuxtLink
          v-for="item in section.items"
          :key="item.title"
          :to="item.href"
          class="home-shop-by-room__card group overflow-hidden rounded-[2rem] border border-[color:var(--color-outline)] bg-white/80 transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
        >
          <div class="home-shop-by-room__visual flex h-56 items-end p-6" :class="item.tone">
            <span class="home-shop-by-room__visual-label text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              Solmio room edit
            </span>
          </div>
          <div class="home-shop-by-room__body px-6 py-6">
            <h3 class="home-shop-by-room__card-title text-xl font-semibold">{{ item.title }}</h3>
            <p class="home-shop-by-room__card-description mt-3 text-sm leading-7 text-[color:var(--color-ink-soft)]">
              {{ item.description }}
            </p>
            <span class="home-shop-by-room__card-cta mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--color-accent-deep)]">
              {{ item.cta }}
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
