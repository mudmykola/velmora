<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-collections px-5 py-20 lg:px-8">
    <div class="home-collections__inner mx-auto max-w-7xl">
      <div class="home-collections__head flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="home-collections__copy">
          <p class="home-collections__eyebrow eyebrow">{{ section.eyebrow }}</p>
          <h2 class="home-collections__title headline-serif mt-3 text-4xl sm:text-5xl">{{ section.title }}</h2>
        </div>
        <p class="home-collections__description max-w-xl text-sm leading-7 text-[color:var(--color-ink-soft)]">
          {{ section.description }}
        </p>
      </div>

      <div class="home-collections__grid mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="item in section.items"
          :key="item.title"
          class="home-collections__card group rounded-[2rem] border border-[color:var(--color-outline)] bg-white/70 p-6 transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
        >
          <div class="home-collections__card-visual flex h-44 items-end rounded-[1.5rem] p-5" :class="item.tone">
            <span class="home-collections__card-badge headline-serif text-3xl text-white">{{ item.badge }}</span>
          </div>
          <h3 class="home-collections__card-title mt-6 text-xl font-semibold">{{ item.title }}</h3>
          <p class="home-collections__card-description mt-3 text-sm leading-7 text-[color:var(--color-ink-soft)]">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
