<script setup>
const { tm, t } = useI18n()

useSeoMeta({
  title: () => t('seo.home.title'),
  description: () => t('seo.home.description'),
  ogTitle: () => t('seo.home.title'),
  ogDescription: () => t('seo.home.description')
})

const hero = computed(() => tm('home.hero'))
const collections = computed(() => tm('home.collections'))
const values = computed(() => tm('home.values'))
</script>

<template>
  <div class="pb-6">
    <HomeHero :hero="hero" />
    <HomeCollections :section="collections" />
    <HomeValues :section="values" />
  </div>
</template>
