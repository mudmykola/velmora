<script setup>
const props = defineProps({
  section: {
    type: Object,
    required: true
  }
})

const openIds = ref(props.section.items.slice(0, 2).map((item) => item.id))

const toggleItem = (itemId) => {
  openIds.value = openIds.value.includes(itemId)
    ? openIds.value.filter((id) => id !== itemId)
    : [...openIds.value, itemId]
}
</script>

<template>
  <section class="product-detail-faq">
    <div class="grid gap-5 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:items-start">
      <div class="rounded-[1.2rem] border border-[rgba(95,107,87,0.08)] bg-[rgba(248,243,237,0.72)] px-5 py-5 sm:px-6">
        <p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
          {{ section.eyebrow }}
        </p>
        <h2 class="mt-3 text-[28px] leading-[1.04] text-[color:var(--color-ink)] lg:text-[34px]">
          {{ section.title }}
        </h2>
        <p
          v-if="section.description"
          class="mt-3 max-w-[30rem] text-[14px] leading-6 text-[color:var(--color-ink-soft)]"
        >
          {{ section.description }}
        </p>
      </div>

      <div class="rounded-[1.2rem] border border-[rgba(95,107,87,0.08)] bg-white px-4 py-2 shadow-[0_18px_34px_rgba(44,44,42,0.05)] sm:px-5">
        <div
          v-for="item in section.items"
          :key="item.id"
          class="border-b border-[rgba(95,107,87,0.08)] last:border-b-0"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between gap-4 py-4 text-left"
            @click="toggleItem(item.id)"
          >
            <span class="flex items-center gap-3">
              <span class="flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(248,243,237,0.82)] text-[color:var(--color-accent-deep)]">
                <NuxtIcon :name="item.icon" class="text-[16px]" />
              </span>
              <span class="text-[14px] font-semibold text-[color:var(--color-ink)]">{{ item.title }}</span>
            </span>

            <NuxtIcon
              :name="openIds.includes(item.id) ? 'ph:minus' : 'ph:plus'"
              class="text-[16px] text-[color:var(--color-ink-soft)]"
            />
          </button>

          <div
            v-if="openIds.includes(item.id)"
            class="pb-4 pl-12 pr-2 text-[13px] leading-6 text-[color:var(--color-ink-soft)]"
          >
            {{ item.text }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
