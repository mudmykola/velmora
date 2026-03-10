<script setup>
const { tm, t, rt } = useI18n()

useSeoMeta({
  title: () => t('seo.home.title'),
  description: () => t('seo.home.description'),
  ogTitle: () => t('seo.home.title'),
  ogDescription: () => t('seo.home.description')
})

const hero = computed(() => {
  const source = tm('home.hero')

  return {
    eyebrow: rt(source.eyebrow),
    title: rt(source.title),
    description: rt(source.description),
    primaryCta: rt(source.primaryCta),
    secondaryCta: rt(source.secondaryCta),
    stats: source.stats.map((item) => ({
      label: rt(item.label),
      value: rt(item.value)
    })),
    featureCard: {
      eyebrow: rt(source.featureCard.eyebrow),
      title: rt(source.featureCard.title),
      description: rt(source.featureCard.description)
    },
    materialCards: source.materialCards.map((item) => ({
      eyebrow: rt(item.eyebrow),
      title: rt(item.title),
      description: rt(item.description)
    }))
  }
})

const collections = computed(() => {
  const source = tm('home.collections')

  return {
    eyebrow: rt(source.eyebrow),
    title: rt(source.title),
    description: rt(source.description),
    items: source.items.map((item) => ({
      badge: rt(item.badge),
      title: rt(item.title),
      description: rt(item.description),
      tone: rt(item.tone)
    }))
  }
})

const values = computed(() => {
  const source = tm('home.values')

  return {
    eyebrow: rt(source.eyebrow),
    title: rt(source.title),
    description: rt(source.description),
    items: source.items.map((item) => ({
      symbol: rt(item.symbol),
      title: rt(item.title),
      description: rt(item.description)
    }))
  }
})
</script>

<template>
  <div class="home-page pb-6">
    <HomeHero :hero="hero" />
    <HomeCollections :section="collections" />
    <HomeValues :section="values" />
  </div>
</template>
