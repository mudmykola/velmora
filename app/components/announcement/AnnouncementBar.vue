<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'
import { getCountdownParts } from '~/utils/countdown'

const props = defineProps({
  section: {
    type: Object,
    required: true
  }
})

const isMounted = ref(false)
const now = ref(null)
let countdownIntervalId = null

const countdownState = computed(() => {
  return getCountdownParts(props.section.countdown?.targetAt, now.value || undefined)
})

const countdownSegments = computed(() => {
  const labels = props.section.countdown?.units || {}

  return [
    {
      key: 'days',
      label: labels.days,
      value: countdownState.value.days
    },
    {
      key: 'hours',
      label: labels.hours,
      value: countdownState.value.hours
    },
    {
      key: 'minutes',
      label: labels.minutes,
      value: countdownState.value.minutes
    },
    {
      key: 'seconds',
      label: labels.seconds,
      value: countdownState.value.seconds
    }
  ]
})

const supportingItem = computed(() => {
  return Array.isArray(props.section.items) && props.section.items.length ? props.section.items[0] : null
})

onMounted(() => {
  isMounted.value = true
  now.value = new Date()
  countdownIntervalId = window.setInterval(() => {
    now.value = new Date()
  }, 1000)
})

onBeforeUnmount(() => {
  isMounted.value = false

  if (countdownIntervalId) {
    window.clearInterval(countdownIntervalId)
  }
})
</script>

<template>
  <section class="announcement-bar border-b border-[rgba(95,107,87,0.08)] bg-[linear-gradient(180deg,rgba(250,246,241,0.98),rgba(247,241,234,0.98))] px-5 py-2 lg:px-8 lg:py-2">
    <div class="announcement-bar__inner mx-auto flex max-w-9xl flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between lg:gap-5">
      <div class="announcement-bar__content flex min-w-0 flex-col gap-2 lg:flex-row lg:items-center lg:gap-3.5">
        <div class="announcement-bar__lead flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <span class="announcement-bar__eyebrow inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[rgba(201,122,99,0.12)] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-accent-deep)]">
            <NuxtIcon name="ph:sparkle" class="announcement-bar__eyebrow-icon text-[12px]" />
            {{ section.eyebrow }}
          </span>

          <div class="announcement-bar__copy flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <p class="announcement-bar__title text-[13px] font-semibold leading-4 text-[color:var(--color-ink)] sm:text-[14px]">
              {{ section.title }}
            </p>
            <span class="hidden h-1 w-1 rounded-full bg-[rgba(95,107,87,0.28)] lg:inline-block" />
            <p class="announcement-bar__description text-[11px] leading-4 text-[color:var(--color-ink-soft)] sm:text-[12px]">
              {{ section.description }}
            </p>
            <template v-if="supportingItem?.label">
              <span class="hidden h-1 w-1 rounded-full bg-[rgba(95,107,87,0.28)] lg:inline-block" />
              <p class="announcement-bar__supporting hidden items-center gap-1.5 text-[11px] leading-4 text-[color:var(--color-ink-soft)] lg:inline-flex">
                <NuxtIcon
                  v-if="supportingItem.icon"
                  :name="supportingItem.icon"
                  class="text-[12px] text-[color:var(--color-accent-deep)]"
                />
                <span>{{ supportingItem.label }}</span>
              </p>
            </template>
          </div>
        </div>
      </div>

      <div class="announcement-bar__actions flex flex-wrap items-center gap-2 lg:shrink-0 lg:justify-end">
        <aside
          v-if="section.countdown?.targetAt"
          class="announcement-bar__countdown flex items-center gap-2 rounded-full border border-[rgba(95,107,87,0.1)] bg-white/72 px-2.5 py-1.5"
        >
          <div class="announcement-bar__countdown-head flex items-center gap-1.5 pr-0.5">
            <span class="announcement-bar__countdown-icon-wrap inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgba(95,107,87,0.08)] text-[color:var(--color-ink)]">
              <NuxtIcon name="ph:timer" class="announcement-bar__countdown-icon text-[11px]" />
            </span>
            <p class="announcement-bar__countdown-title text-[9px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
              {{ section.countdown.title }}
            </p>
          </div>

          <div
            v-if="isMounted && !countdownState.isExpired"
            class="announcement-bar__countdown-grid flex items-center gap-1"
          >
            <div
              v-for="item in countdownSegments"
              :key="item.key"
              class="announcement-bar__countdown-segment min-w-[34px] rounded-[0.7rem] bg-[rgba(95,107,87,0.06)] px-1.5 py-1 text-center"
            >
              <p class="announcement-bar__countdown-value text-[10px] font-semibold leading-none text-[color:var(--color-ink)]">
                {{ item.value }}
              </p>
              <p class="announcement-bar__countdown-label mt-0.5 text-[7px] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-ink-soft)]">
                {{ item.label }}
              </p>
            </div>
          </div>

          <p
            v-else-if="isMounted"
            class="announcement-bar__countdown-expired text-[11px] font-semibold text-[color:var(--color-ink-soft)]"
          >
            {{ section.countdown.expiredLabel }}
          </p>
        </aside>

        <UiButton
          :to="section.primaryHref"
          variant="subtle"
          size="sm"
          uppercase
          trailing-icon="ph:arrow-right"
          class="announcement-bar__cta shrink-0 rounded-full"
        >
          {{ section.primaryCta }}
        </UiButton>
      </div>
    </div>
  </section>
</template>
