<script setup>
defineProps({
  tab: {
    type: Object,
    default: null
  }
})
</script>

<template>
  <section
    v-if="tab?.panel"
    class="header-megamenu border-t border-[rgba(95,107,87,0.08)] bg-[color:rgba(248,243,237,0.98)] px-5 py-8 lg:px-8"
  >
    <div class="header-megamenu__inner mx-auto grid max-w-9xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_320px]">
      <article
        v-for="column in tab.panel.columns"
        :key="column.title"
        class="header-megamenu__column"
      >
        <p class="header-megamenu__column-title mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
          {{ column.title }}
        </p>

        <div class="header-megamenu__links space-y-2">
          <NuxtLink
            v-for="link in column.links"
            :key="`${column.title}-${link.label}`"
            :to="link.href"
            class="header-megamenu__link flex items-center justify-between rounded-[0.875rem] px-3 py-2.5 text-[14px] text-[color:var(--color-ink-soft)] transition hover:bg-white hover:text-[color:var(--color-ink)]"
          >
            <span class="header-megamenu__link-copy flex items-center gap-2">
              <NuxtIcon
                v-if="link.icon"
                :name="link.icon"
                class="header-megamenu__link-icon text-[15px] text-[color:var(--color-accent-deep)]"
              />
              <span>{{ link.label }}</span>
            </span>
            <span
              v-if="link.meta"
              class="header-megamenu__link-meta text-[12px] text-[color:var(--color-ink-soft)]"
            >
              {{ link.meta }}
            </span>
          </NuxtLink>
        </div>
      </article>

      <aside class="header-megamenu__featured rounded-[1.5rem] border border-[rgba(95,107,87,0.1)] bg-white/88 p-4">
        <div class="header-megamenu__featured-media mb-4 aspect-[4/3] overflow-hidden rounded-[1.125rem] bg-[linear-gradient(180deg,rgba(231,220,207,0.9),rgba(201,122,99,0.3))]">
          <div class="header-megamenu__featured-badge inline-flex rounded-[0.5rem] bg-[color:var(--color-ink)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
            {{ tab.panel.featured.eyebrow }}
          </div>
        </div>
        <p class="header-megamenu__featured-title mb-2 text-[20px] leading-[1.15] text-[color:var(--color-ink)]">
          {{ tab.panel.featured.title }}
        </p>
        <p class="header-megamenu__featured-description mb-4 text-[14px] leading-6 text-[color:var(--color-ink-soft)]">
          {{ tab.panel.featured.description }}
        </p>
        <NuxtLink
          :to="tab.panel.featured.href"
          class="header-megamenu__featured-cta inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-accent-deep)]"
        >
          <span>{{ tab.panel.featured.cta }}</span>
          <NuxtIcon name="ph:arrow-up-right" class="text-[15px]" />
        </NuxtLink>
      </aside>
    </div>
  </section>
</template>
