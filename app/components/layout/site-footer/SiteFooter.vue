<script setup>
import UiPaymentIcon from '~/components/ui/payment-icon/UiPaymentIcon.vue'

const { t, tm, rt } = useI18n()

const readText = (value) => {
  if (typeof value === 'string') {
    return value
  }

  if (value == null) {
    return ''
  }

  try {
    const resolved = rt(value)
    return typeof resolved === 'string' ? resolved : ''
  } catch {
    return ''
  }
}

const footerContent = computed(() => {
  const source = tm('footer') || {}

  const mapLinks = (items = []) => {
    return (Array.isArray(items) ? items : []).map((item) => ({
      label: readText(item.label),
      href: readText(item.href),
      icon: readText(item.icon)
    }))
  }

  return {
    eyebrow: readText(source.eyebrow),
    title: readText(source.title),
    description: readText(source.description),
    navigation: readText(source.navigation),
    contact: readText(source.contact),
    socialLabel: readText(source.socialLabel),
    note: readText(source.note),
    backHome: readText(source.backHome),
    copyright: readText(source.copyright),
    links: mapLinks(source.links),
    contactItems: mapLinks(source.contactItems),
    socials: mapLinks(source.socials),
    payments: (Array.isArray(source.payments) ? source.payments : []).map((item) => ({
      brand: readText(item.brand),
      label: readText(item.label)
    }))
  }
})
</script>

<template>
  <footer class="site-footer px-5 pb-8 pt-16 lg:px-8">
    <div class="site-footer__inner mx-auto max-w-9xl overflow-hidden rounded-[1.6rem] border border-[rgba(95,107,87,0.08)] bg-[linear-gradient(135deg,rgba(255,255,255,0.92),rgba(248,243,237,0.86))] px-6 py-8 shadow-[0_22px_44px_rgba(44,44,42,0.05)] lg:px-10">
      <div class="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
        <div class="site-footer__brand">
          <p class="site-footer__eyebrow text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
            {{ footerContent.eyebrow }}
          </p>
          <h2 class="site-footer__title mt-3 max-w-[14ch] text-[32px] leading-[0.98] text-[color:var(--color-ink)] sm:text-[40px]">
            {{ footerContent.title }}
          </h2>
          <p class="site-footer__description mt-4 max-w-[56ch] text-[14px] leading-7 text-[color:var(--color-ink-soft)]">
            {{ footerContent.description }}
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <NuxtLink
              to="/"
              class="inline-flex items-center gap-2 rounded-full border border-[rgba(95,107,87,0.1)] bg-white/88 px-4 py-2.5 text-[13px] font-semibold text-[color:var(--color-ink)] transition hover:border-[rgba(95,107,87,0.18)]"
            >
              {{ footerContent.backHome }}
              <NuxtIcon name="ph:arrow-up-right" class="text-[15px] text-[color:var(--color-accent-deep)]" />
            </NuxtLink>

            <span
              v-if="footerContent.note"
              class="text-[12px] text-[color:var(--color-ink-soft)]"
            >
              {{ footerContent.note }}
            </span>
          </div>
        </div>

        <div class="site-footer__columns grid gap-4 sm:grid-cols-2">
          <div class="site-footer__column rounded-[1.2rem] border border-[rgba(95,107,87,0.08)] bg-white/72 p-5">
            <p class="site-footer__column-title text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
              {{ footerContent.navigation }}
            </p>
            <div class="site-footer__links mt-4 flex flex-col gap-3">
              <NuxtLink
                v-for="item in footerContent.links"
                :key="item.href"
                :to="item.href"
                class="inline-flex items-center justify-between gap-3 text-[14px] text-[color:var(--color-ink-soft)] transition hover:text-[color:var(--color-ink)]"
              >
                <span>{{ item.label }}</span>
                <NuxtIcon name="ph:arrow-right" class="text-[14px] text-[color:var(--color-accent-deep)]" />
              </NuxtLink>
            </div>
          </div>

          <div class="site-footer__column rounded-[1.2rem] border border-[rgba(95,107,87,0.08)] bg-white/72 p-5">
            <p class="site-footer__column-title text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
              {{ footerContent.contact }}
            </p>

            <div class="site-footer__contact mt-4 space-y-3">
              <a
                v-for="item in footerContent.contactItems"
                :key="item.href || item.label"
                :href="item.href || undefined"
                class="flex items-start gap-3 text-[14px] text-[color:var(--color-ink-soft)] transition hover:text-[color:var(--color-ink)]"
              >
                <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.9rem] bg-[rgba(231,220,207,0.5)] text-[color:var(--color-accent-deep)]">
                  <NuxtIcon :name="item.icon || 'ph:dot-outline'" class="text-[16px]" />
                </span>
                <span class="pt-1">{{ item.label }}</span>
              </a>
            </div>

            <div
              v-if="footerContent.socials.length"
              class="mt-5 border-t border-[rgba(95,107,87,0.08)] pt-4"
            >
              <p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
                {{ footerContent.socialLabel }}
              </p>
              <div class="mt-3 flex flex-wrap gap-2">
                <a
                  v-for="item in footerContent.socials"
                  :key="item.href || item.label"
                  :href="item.href || undefined"
                  target="_blank"
                  rel="noreferrer noopener"
                  class="inline-flex items-center gap-2 rounded-full border border-[rgba(95,107,87,0.08)] bg-white px-3 py-2 text-[12px] font-medium text-[color:var(--color-ink)] transition hover:border-[rgba(95,107,87,0.16)]"
                >
                  <NuxtIcon :name="item.icon || 'ph:share-network'" class="text-[15px] text-[color:var(--color-accent-deep)]" />
                  <span>{{ item.label }}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-6 border-t border-[rgba(95,107,87,0.08)] pt-4">
        <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex flex-col gap-2 text-[12px] text-[color:var(--color-ink-soft)] sm:flex-row sm:items-center sm:gap-4">
            <p>
              {{ footerContent.copyright }}
            </p>
          </div>

          <div
            v-if="footerContent.payments.length"
            class="flex flex-wrap items-center gap-2"
          >
            <UiPaymentIcon
              v-for="item in footerContent.payments"
              :key="item.brand"
              :brand="item.brand"
              :title="item.label || item.brand"
            />
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
