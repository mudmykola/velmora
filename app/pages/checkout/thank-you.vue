<script setup>
import CheckoutThankYouPage from '~/components/checkout/CheckoutThankYouPage.vue'

const { tm, rt } = useI18n()
const runtimeConfig = useRuntimeConfig()

const resolveText = (value) => {
  if (typeof value === 'string') {
    return value
  }

  if (value === null || value === undefined) {
    return ''
  }

  return rt(value)
}

const config = computed(() => {
  const source = tm('pages.checkoutThankYou') || {}

  return {
    eyebrow: resolveText(source?.eyebrow),
    title: resolveText(source?.title),
    description: resolveText(source?.description),
    telegramTitle: resolveText(source?.telegramTitle),
    telegramDescription: resolveText(source?.telegramDescription),
    actionsEyebrow: resolveText(source?.actionsEyebrow),
    primaryAction: resolveText(source?.primaryAction),
    secondaryAction: resolveText(source?.secondaryAction),
    items: Array.isArray(source?.items)
      ? source.items.map((item) => ({
          icon: resolveText(item?.icon),
          title: resolveText(item?.title),
          description: resolveText(item?.description)
        })).filter((item) => item.title)
      : []
  }
})

const seoTitle = computed(() => `${config.value.title} · ${runtimeConfig.public.siteName}`)
const seoDescription = computed(() => config.value.description)

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value
})

useHead({
  link: [
    {
      rel: 'canonical',
      href: `${runtimeConfig.public.siteUrl}/checkout/thank-you`
    }
  ]
})
</script>

<template>
  <CheckoutThankYouPage :config="config" />
</template>
