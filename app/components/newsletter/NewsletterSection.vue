<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'
import UiInput from '~/components/ui/input/UiInput.vue'

defineProps({
  section: {
    type: Object,
    required: true
  }
})

const email = ref('')
</script>

<template>
  <section class="home-newsletter px-5 lg:px-8">
    <div class="home-newsletter__inner mx-auto grid max-w-9xl gap-5 rounded-[1.5rem] border border-[rgba(95,107,87,0.08)] bg-[linear-gradient(135deg,rgba(241,239,232,0.92),rgba(248,243,237,0.84))] px-5 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,30rem)] lg:items-center">
      <div class="home-newsletter__copy">
        <p class="home-newsletter__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
          {{ section.eyebrow }}
        </p>
        <h2 class="home-newsletter__title mt-3 max-w-[20ch] text-[28px] leading-[1.04] text-[color:var(--color-ink)] lg:text-[34px]">
          {{ section.title }}
        </h2>
        <p class="home-newsletter__description mt-3 max-w-[56ch] text-[14px] leading-6 text-[color:var(--color-ink-soft)]">
          {{ section.description }}
        </p>

        <div
          v-if="section.items?.length"
          class="mt-5 flex flex-wrap gap-2.5"
        >
          <div
            v-for="item in section.items"
            :key="item.title"
            class="inline-flex items-center gap-2 rounded-full border border-[rgba(95,107,87,0.08)] bg-white/78 px-3 py-2 text-[12px] text-[color:var(--color-ink)]"
          >
            <NuxtIcon :name="item.icon || 'ph:star-four'" class="text-[14px] text-[color:var(--color-accent-deep)]" />
            <span class="font-medium">{{ item.title }}</span>
          </div>
        </div>
      </div>

      <div class="home-newsletter__panel rounded-[1.2rem] border border-[rgba(95,107,87,0.08)] bg-white px-4 py-4 shadow-[0_18px_40px_rgba(44,44,42,0.05)] sm:px-5">
        <form class="home-newsletter__form flex flex-col gap-3" @submit.prevent>
          <label class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-accent-deep)]">
            Email
          </label>
          <UiInput
            v-model="email"
            type="email"
            :placeholder="section.placeholder"
            size="lg"
            autocomplete="email"
            class="home-newsletter__input pt-[0.7rem] pb-[0.7rem]  flex-1 !rounded-[.8rem] border-[rgba(95,107,87,0.16)] bg-white px-5 text-[15px] shadow-[0_12px_28px_rgba(44,44,42,0.05)]"
          />
          <UiButton type="submit" variant="solid" size="lg" class="home-newsletter__button w-full rounded-[0.95rem]">
            {{ section.buttonLabel }}
          </UiButton>
        </form>

        <p
          v-if="section.note"
          class="mt-3 text-[11px] leading-5 text-[color:var(--color-ink-soft)]"
        >
          {{ section.note }}
        </p>
      </div>
    </div>
  </section>
</template>
