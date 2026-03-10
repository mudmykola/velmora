<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="px-5 pb-20 lg:px-8">
    <div class="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
      <div class="rounded-[2rem] bg-[color:var(--color-accent-deep)] px-7 py-8 text-white">
        <p class="eyebrow !text-[rgba(255,255,255,0.72)]">{{ section.eyebrow }}</p>
        <h2 class="headline-serif mt-4 text-4xl leading-none sm:text-5xl">{{ section.title }}</h2>
        <p class="mt-5 max-w-lg text-sm leading-7 text-[rgba(255,255,255,0.8)]">
          {{ section.description }}
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-3">
        <article
          v-for="item in section.items"
          :key="item.title"
          class="surface-card rounded-[1.75rem] px-6 py-6"
        >
          <Icon :name="item.icon" class="text-2xl text-[color:var(--color-accent-deep)]" />
          <h3 class="mt-5 text-lg font-semibold">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-[color:var(--color-ink-soft)]">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
