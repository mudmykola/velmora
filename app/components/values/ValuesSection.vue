<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="home-values px-5 lg:px-8">
    <div class="home-values__inner mx-auto max-w-9xl">
      <div class="home-values__head mb-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] lg:items-end">
        <div class="home-values__copy max-w-[52rem]">
          <p class="home-values__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
            {{ section.eyebrow }}
          </p>
          <h2 class="home-values__title mt-3 max-w-[18ch] text-[28px] leading-[1.05] text-[color:var(--color-ink)] lg:text-[34px]">
            {{ section.title }}
          </h2>
          <p class="home-values__description mt-3 max-w-[64ch] text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
            {{ section.description }}
          </p>
        </div>

        <div class="home-values__summary rounded-[1.25rem] border border-[rgba(95,107,87,0.08)] bg-[linear-gradient(135deg,rgba(248,243,237,0.88),rgba(255,255,255,0.92))] px-5 py-4 shadow-[0_16px_34px_rgba(44,44,42,0.04)]">
          <p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
            Solmio trust
          </p>
          <p class="mt-2 text-[15px] leading-6 text-[color:var(--color-ink)]">
            Сертифікований домашній текстиль, безпечна оплата та підтримка замовлення від вибору до доставки.
          </p>
        </div>
      </div>

      <div class="home-values__grid grid gap-3 md:grid-cols-3">
        <article
          v-for="item in section.items"
          :key="item.title"
          class="home-values__card rounded-[1.1rem] border border-[rgba(95,107,87,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,243,237,0.86))] px-4 py-4 shadow-[0_14px_28px_rgba(44,44,42,0.03)]"
        >
          <div class="flex items-start justify-between gap-3">
            <span class="home-values__card-symbol inline-flex h-11 w-11 items-center justify-center rounded-[0.95rem] bg-[rgba(231,220,207,0.5)] text-[color:var(--color-accent-deep)]" aria-hidden="true">
              <NuxtIcon :name="item.icon || 'ph:seal-check'" class="text-[19px]" />
            </span>

            <span
              v-if="item.meta"
              class="inline-flex rounded-full border border-[rgba(95,107,87,0.08)] bg-white/86 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-ink-soft)]"
            >
              {{ item.meta }}
            </span>
          </div>

          <div class="mt-4">
            <h3 class="home-values__card-title text-[15px] font-semibold text-[color:var(--color-ink)]">{{ item.title }}</h3>
            <p class="home-values__card-description mt-2 text-[13px] leading-6 text-[color:var(--color-ink-soft)]">{{ item.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
