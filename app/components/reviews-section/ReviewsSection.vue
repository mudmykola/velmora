<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'

const props = defineProps({
  section: {
    type: Object,
    required: true
  },
  embedded: {
    type: Boolean,
    default: false
  }
})

const isModalOpen = ref(false)

const visibleItems = computed(() => {
  return props.section.items.slice(0, 4)
})

const hasMoreItems = computed(() => {
  return props.section.items.length > 4
})

watch(
  isModalOpen,
  (value) => {
    if (!import.meta.client) {
      return
    }

    document.body.style.overflow = value ? 'hidden' : ''
  }
)

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <section class="home-reviews" :class="props.embedded ? '' : 'px-5 lg:px-8'">
    <div class="home-reviews__inner grid gap-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:items-start" :class="props.embedded ? '' : 'mx-auto max-w-9xl'">
      <div class="home-reviews__intro rounded-[1.35rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.72)] px-5 py-5 sm:px-6">
        <p class="home-reviews__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
          {{ section.eyebrow }}
        </p>

        <h2 class="home-reviews__title mt-3 text-[28px] leading-[1.04] text-[color:var(--color-ink)] lg:text-[34px]">
          {{ section.title }}
        </h2>

        <p
          v-if="section.description"
          class="mt-3 max-w-[30rem] text-[14px] leading-6 text-[color:var(--color-ink-soft)]"
        >
          {{ section.description }}
        </p>

        <div class="mt-5 rounded-[1.1rem] border border-[rgba(95,107,87,0.08)] bg-white px-4 py-4">
          <div class="flex items-end justify-between gap-4">
            <div>
              <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-accent-deep)]">
                {{ section.ratingLabel }}
              </p>
              <p class="mt-1 text-[34px] font-semibold leading-none text-[color:var(--color-ink)]">
                {{ section.ratingValue }}
              </p>
            </div>

            <div class="text-right">
              <p class="text-[14px] text-[color:var(--color-accent)]">{{ section.ratingStars }}</p>
              <p class="mt-1 text-[12px] leading-5 text-[color:var(--color-ink-soft)]">
                {{ section.ratingNote }}
              </p>
            </div>
          </div>
        </div>

        <UiButton
          v-if="hasMoreItems"
          class="mt-4 w-full rounded-[0.95rem]"
          variant="outline"
          size="md"
          trailing-icon="ph:arrow-right"
          @click="isModalOpen = true"
        >
          {{ section.viewAllLabel }}
        </UiButton>
      </div>

      <div class="home-reviews__grid grid gap-4 md:grid-cols-2">
        <article
          v-for="item in visibleItems"
          :key="item.name"
          class="home-reviews__card flex h-full flex-col rounded-[1.15rem] border border-[rgba(95,107,87,0.08)] bg-white px-4 py-4 shadow-[0_16px_30px_rgba(44,44,42,0.04)]"
        >
          <div class="mb-4 flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="inline-flex h-11 w-11 items-center justify-center rounded-[0.95rem] bg-[rgba(231,220,207,0.55)] text-[12px] font-semibold text-[color:var(--color-ink)]">
                {{ item.initials }}
              </div>
              <div>
                <p class="text-[14px] font-semibold text-[color:var(--color-ink)]">{{ item.name }}</p>
                <p class="mt-0.5 text-[11px] text-[color:var(--color-ink-soft)]">{{ item.location }}</p>
              </div>
            </div>

            <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(248,243,237,0.86)] text-[color:var(--color-accent-deep)]">
              <NuxtIcon name="ph:quotes" class="text-[16px]" />
            </span>
          </div>

          <p class="text-[13px] leading-6 text-[color:var(--color-ink-soft)]">{{ item.text }}</p>

          <div class="mt-auto pt-4">
            <div class="mb-3 flex items-center justify-between gap-3">
              <p class="text-[13px] text-[color:var(--color-accent)]">{{ item.rating }}</p>
              <p class="inline-flex items-center gap-1.5 text-[11px] font-medium text-[color:var(--color-success,#1D9E75)]">
                <NuxtIcon name="ph:seal-check-fill" class="text-[14px]" />
                {{ item.note }}
              </p>
            </div>

            <div class="h-px bg-[rgba(95,107,87,0.08)]" />
          </div>
        </article>
      </div>
    </div>
  </section>

  <Teleport to="body">
    <div v-if="isModalOpen" class="fixed inset-0 z-[75] flex items-center justify-center px-4 py-6">
      <button
        type="button"
        class="absolute inset-0 bg-[rgba(44,44,42,0.45)]"
        aria-label="Close reviews"
        @click="isModalOpen = false"
      />

      <div class="relative z-10 flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.35rem] border border-[rgba(95,107,87,0.08)] bg-[color:var(--color-surface)] shadow-[0_24px_64px_rgba(44,44,42,0.18)]">
        <div class="flex items-start justify-between gap-4 border-b border-[rgba(95,107,87,0.08)] px-5 py-4">
          <div>
            <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-accent-deep)]">
              {{ section.eyebrow }}
            </p>
            <h3 class="mt-2 text-[22px] leading-[1.08] text-[color:var(--color-ink)]">
              {{ section.modalTitle }}
            </h3>
          </div>

          <button
            type="button"
            class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.1)] bg-[rgba(255,255,255,0.8)] text-[color:var(--color-ink-soft)]"
            aria-label="Close reviews"
            @click="isModalOpen = false"
          >
            <NuxtIcon name="ph:x" class="text-[18px]" />
          </button>
        </div>

        <div class="grid gap-4 overflow-y-auto px-5 py-5 md:grid-cols-2">
          <article
            v-for="item in section.items"
            :key="`${item.name}-modal`"
            class="flex h-full flex-col rounded-[1.05rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.55)] px-4 py-4"
          >
            <div class="mb-4 flex items-start justify-between gap-3">
              <div class="flex items-center gap-3">
                <div class="inline-flex h-11 w-11 items-center justify-center rounded-[0.95rem] bg-white text-[12px] font-semibold text-[color:var(--color-ink)]">
                  {{ item.initials }}
                </div>
                <div>
                  <p class="text-[14px] font-semibold text-[color:var(--color-ink)]">{{ item.name }}</p>
                  <p class="mt-0.5 text-[11px] text-[color:var(--color-ink-soft)]">{{ item.location }}</p>
                </div>
              </div>
              <p class="text-[13px] text-[color:var(--color-accent)]">{{ item.rating }}</p>
            </div>

            <p class="text-[13px] leading-6 text-[color:var(--color-ink-soft)]">{{ item.text }}</p>

            <p class="mt-auto pt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-[color:var(--color-success,#1D9E75)]">
              <NuxtIcon name="ph:seal-check-fill" class="text-[14px]" />
              {{ item.note }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </Teleport>
</template>
