<script setup>
import AnnouncementBar from '../components/announcement/AnnouncementBar.vue'
import CartDrawer from '../components/layout/cart-drawer/CartDrawer.vue'
import SiteFooter from '../components/layout/site-footer/SiteFooter.vue'
import SiteHeader from '../components/layout/site-header/SiteHeader.vue'
import { useCartDrawer } from '~/composables/useCartDrawer'
import { buildFallbackHomePageContent } from '~/utils/home-page-content'

const { tm, rt } = useI18n()
const { openDrawer } = useCartDrawer()

const fallbackContent = computed(() => {
  return buildFallbackHomePageContent({ tm, rt })
})

const pageContent = computed(() => fallbackContent.value)

const announcement = computed(() => pageContent.value.announcement)
</script>

<template>
  <div class="brand-shell">
    <AnnouncementBar :section="announcement" />
    <SiteHeader @open-cart="openDrawer" />
    <CartDrawer />
    <main>
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
