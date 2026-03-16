<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-social-proof px-5 lg:px-8">
    <div class="home-social-proof__inner mx-auto max-w-9xl rounded-[1.5rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.82)] px-4 py-4 sm:px-5">
      <div class="home-social-proof__grid grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="item in section.items"
          :key="item.label"
          class="home-social-proof__item flex items-center gap-4 rounded-[1rem] bg-white/88 px-4 py-3"
        >
          <div class="home-social-proof__icon inline-flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(231,220,207,0.55)] text-[color:var(--color-accent-deep)]">
            <NuxtIcon :name="item.icon" class="text-[18px]" />
          </div>
          <div class="home-social-proof__copy">
            <p class="home-social-proof__value text-[22px] font-semibold leading-none text-[color:var(--color-ink)]">
              {{ item.value }}
            </p>
            <p class="home-social-proof__label mt-1 text-[12px] leading-5 text-[color:var(--color-ink-soft)]">
              {{ item.label }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
