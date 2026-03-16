<script setup>
import UiSliderNav from '~/components/ui/slider-nav/UiSliderNav.vue'

const props = defineProps({
  section: {
    type: Object,
    required: true
  }
})

const railRef = ref(null)

const displayItems = computed(() => {
  return [
    ...props.section.items,
    {
      id: 'ugc-cta-card',
      isCta: true,
      href: props.section.href,
      label: props.section.ctaLabel,
      note: `@${props.section.handle}`
    }
  ]
})

const scrollRail = (direction = 1) => {
  const rail = railRef.value

  if (!rail) {
    return
  }

  const cardWidth = rail.firstElementChild?.clientWidth || 280
  rail.scrollBy({
    left: direction * (cardWidth + 12),
    behavior: 'smooth'
  })
}
</script>

<template>
  <section class="home-ugc px-5 lg:px-8">
    <div class="home-ugc__inner mx-auto max-w-9xl">
      <div class="home-ugc__head mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-[42rem]">
          <p class="home-ugc__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
            {{ section.eyebrow }}
          </p>
          <h2 class="home-ugc__title mt-3 text-[28px] leading-[1.04] text-[color:var(--color-ink)] lg:text-[34px]">
            {{ section.title }}
          </h2>

          <p
            v-if="section.description"
            class="mt-3 max-w-[42rem] text-[14px] leading-6 text-[color:var(--color-ink-soft)]"
          >
            {{ section.description }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <div class="inline-flex items-center gap-2 rounded-full border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.62)] px-3 py-2 text-[12px] text-[color:var(--color-ink)]">
            <NuxtIcon name="ph:instagram-logo" class="text-[16px] text-[color:var(--color-accent-deep)]" />
            <span class="font-medium">@{{ section.handle }}</span>
          </div>

          <UiSliderNav
            :previous-label="`${section.title} previous`"
            :next-label="`${section.title} next`"
            @previous="scrollRail(-1)"
            @next="scrollRail(1)"
          />
        </div>
      </div>

      <div
        ref="railRef"
        class="home-ugc__rail flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <component
          v-for="(item, index) in displayItems"
          :key="item.id || `${section.title}-${index}`"
          :is="item.href ? 'a' : 'article'"
          class="home-ugc__item group relative min-h-[17rem] w-[16.25rem] shrink-0 snap-start overflow-hidden rounded-[1.1rem] border border-[rgba(95,107,87,0.08)] bg-white shadow-[0_16px_30px_rgba(44,44,42,0.04)] sm:w-[18rem] lg:w-[19rem]"
          :class="item.isCta ? 'flex flex-col justify-between bg-[rgba(248,243,237,0.74)] p-5' : ''"
          :style="item.isCta ? undefined : { background: item.tone }"
          :href="item.href || undefined"
          :target="item.href ? '_blank' : undefined"
          :rel="item.href ? 'noreferrer noopener' : undefined"
        >
          <template v-if="item.isCta">
            <div>
              <span class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(44,44,42,0.06)] text-[color:var(--color-ink)]">
                <NuxtIcon name="ph:instagram-logo" class="text-[20px]" />
              </span>
              <p class="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
                Instagram
              </p>
              <p class="mt-2 text-[22px] leading-[1.1] text-[color:var(--color-ink)]">
                {{ item.label }}
              </p>
              <p class="mt-3 text-[13px] leading-6 text-[color:var(--color-ink-soft)]">
                {{ section.note }}
              </p>
            </div>

            <div class="flex items-center justify-between gap-3 border-t border-[rgba(95,107,87,0.08)] pt-4">
              <p class="text-[13px] font-medium text-[color:var(--color-ink)]">{{ item.note }}</p>
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--color-ink)] text-white">
                <NuxtIcon name="ph:arrow-up-right" class="text-[17px]" />
              </span>
            </div>
          </template>

          <template v-else>
            <img
              v-if="item.imageSrc"
              :src="item.imageSrc"
              :alt="item.imageAlt || section.title"
              class="h-full w-full object-cover"
            >

            <div
              v-else
              class="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.32),transparent_55%)]"
            >
              <NuxtIcon name="ph:image-square" class="text-[26px] text-[rgba(44,44,42,0.24)]" />
            </div>

            <div class="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(44,44,42,0),rgba(44,44,42,0.64))] p-4">
              <div class="flex items-end justify-between gap-3">
                <div>
                  <p class="text-[14px] font-medium text-white">
                    {{ item.label || `#solmio` }}
                  </p>
                </div>

                <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/14 text-white backdrop-blur-sm">
                  <NuxtIcon name="ph:instagram-logo" class="text-[16px]" />
                </span>
              </div>
            </div>
          </template>
        </component>
      </div>
    </div>
  </section>
</template>
