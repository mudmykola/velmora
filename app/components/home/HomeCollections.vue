<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="px-5 py-20 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="eyebrow">{{ section.eyebrow }}</p>
          <h2 class="headline-serif mt-3 text-4xl sm:text-5xl">{{ section.title }}</h2>
        </div>
        <p class="max-w-xl text-sm leading-7 text-[color:var(--color-ink-soft)]">
          {{ section.description }}
        </p>
      </div>

      <div class="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="item in section.items"
          :key="item.title"
          class="group rounded-[2rem] border border-[color:var(--color-outline)] bg-white/70 p-6 transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
        >
          <div class="flex h-44 items-end rounded-[1.5rem] p-5" :class="item.tone">
            <span class="headline-serif text-3xl text-white">{{ item.badge }}</span>
          </div>
          <h3 class="mt-6 text-xl font-semibold">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-[color:var(--color-ink-soft)]">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
