<script setup>
defineProps({
  tabs: {
    type: Array,
    default: () => []
  },
  activeTabKey: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['select-tab'])
</script>

<template>
  <nav class="header-nav hidden min-w-0 items-center justify-center lg:flex">
    <div class="header-nav__list flex min-w-0 items-center justify-center gap-1">
      <template v-for="tab in tabs" :key="tab.key">
        <button
          v-if="tab.hasPanel"
          type="button"
          class="header-nav__item inline-flex items-center gap-2 rounded-[0.875rem] px-4 py-2 text-[14px] font-medium text-[color:var(--color-ink-soft)] transition hover:text-[color:var(--color-ink)]"
          :class="{
            'header-nav__item--active bg-[rgba(95,107,87,0.08)] text-[color:var(--color-ink)]': activeTabKey === tab.key
          }"
          :aria-expanded="activeTabKey === tab.key ? 'true' : 'false'"
          @click="emit('select-tab', tab.key)"
        >
          <span class="header-nav__item-label whitespace-nowrap">{{ tab.label }}</span>
          <span
            v-if="tab.badge"
            class="header-nav__item-badge rounded-[0.4rem] bg-[color:var(--color-accent-deep)] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white"
          >
            {{ tab.badge }}
          </span>
          <NuxtIcon
            :name="activeTabKey === tab.key ? 'ph:caret-up' : 'ph:caret-down'"
            class="header-nav__item-icon text-[14px]"
          />
        </button>

        <NuxtLink
          v-else
          :to="tab.to"
          class="header-nav__item inline-flex items-center gap-2 rounded-[0.875rem] px-4 py-2 text-[14px] font-medium text-[color:var(--color-ink-soft)] transition hover:text-[color:var(--color-ink)]"
        >
          <span class="header-nav__item-label whitespace-nowrap">{{ tab.label }}</span>
          <span
            v-if="tab.badge"
            class="header-nav__item-badge rounded-[0.4rem] bg-[color:var(--color-accent-deep)] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white"
          >
            {{ tab.badge }}
          </span>
        </NuxtLink>
      </template>
    </div>
  </nav>
</template>
