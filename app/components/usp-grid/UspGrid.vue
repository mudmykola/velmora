<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-usp px-5 lg:px-8">
    <div class="home-usp__inner mx-auto max-w-9xl">
      <div class="home-usp__head mb-6 grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:items-end">
        <div>
          <p class="home-usp__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
            {{ section.eyebrow }}
          </p>
          <h2 class="home-usp__title mt-2 max-w-4xl text-[22px] font-medium leading-[1.1] text-[color:var(--color-ink)] lg:text-[30px]">
            {{ section.title }}
          </h2>
        </div>
        <p class="home-usp__description max-w-[62ch] text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
          {{ section.description }}
        </p>
      </div>

      <div class="home-usp__grid grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="item in section.items"
          :key="item.title"
          class="home-usp__item rounded-[1rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(255,255,255,0.88)] px-4 py-4 text-left"
        >
          <div class="home-usp__item-icon inline-flex h-11 w-11 items-center justify-center rounded-[0.9rem] bg-[rgba(231,220,207,0.45)] text-[color:var(--color-accent-deep)]">
            <NuxtIcon :name="item.icon" class="text-[20px]" />
          </div>
          <h3 class="home-usp__item-title mt-4 text-[15px] font-semibold leading-5 text-[color:var(--color-ink)]">
            {{ item.title }}
          </h3>
          <p class="home-usp__item-description mt-2 text-[13px] leading-6 text-[color:var(--color-ink-soft)]">
            {{ item.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
