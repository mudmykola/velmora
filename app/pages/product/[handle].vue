<script setup>
import ProductDetailPage from '~/components/product-detail/product-detail-page/ProductDetailPage.vue'

const route = useRoute()

const handle = computed(() => String(route.params.handle || ''))
</script>

<template>
  <ProductDetailPage :handle="handle" />
</template>
