<script setup>
import { buildFallbackHomePageContent } from '~/utils/home-page-content'
import { useHomePageStorefront } from '~/composables/useHomePageStorefront'
import ProductRail from "~/components/product/product-rail/ProductRail.vue";
import SocialProofBar from "~/components/social-proof/SocialProofBar.vue";
import UspGrid from "~/components/usp-grid/UspGrid.vue";
import GiftCta from "~/components/gift-cta/GiftCta.vue";
import BrandStory from "~/components/brand-story/BrandStory.vue";
import ShippingProgress from "~/components/shipping-progress/ShippingProgress.vue";
import ReviewsSection from "~/components/reviews-section/ReviewsSection.vue";
import UgcGrid from "~/components/ugc-grid/UgcGrid.vue";
import HeroBanner from "../components/hero/HeroBanner.vue";
import CategoryRail from "../components/category-rail/CategoryRail.vue";

const { tm, t, rt } = useI18n()

useSeoMeta({
  title: () => t('seo.home.title'),
  description: () => t('seo.home.description'),
  ogTitle: () => t('seo.home.title'),
  ogDescription: () => t('seo.home.description')
})

const fallbackContent = computed(() => {
  return buildFallbackHomePageContent({ tm, rt })
})

const pageContent = computed(() => fallbackContent.value)

const {
  categoryRails,
  featuredProductSectionsWithProducts,
  loadHomePageStorefront
} = useHomePageStorefront({
  pageContent,
  t
})

await loadHomePageStorefront()

const hero = computed(() => pageContent.value.hero)
const socialProof = computed(() => pageContent.value.socialProof)
const usp = computed(() => pageContent.value.usp)
const giftCta = computed(() => pageContent.value.giftCta)
const brandStory = computed(() => pageContent.value.brandStory)
const shippingProgress = computed(() => pageContent.value.shippingProgress)
const reviews = computed(() => pageContent.value.reviews)
const ugc = computed(() => pageContent.value.ugc)
const values = computed(() => pageContent.value.values)
const newsletter = computed(() => pageContent.value.newsletter)
</script>

<template>
  <div class="home-page flex flex-col gap-6 pb-6">
    <HeroBanner :hero="hero" />
    <SocialProofBar :section="socialProof" />
    <ProductRail
        v-if="featuredProductSectionsWithProducts[0]"
        :section="featuredProductSectionsWithProducts[0]"
        :products="featuredProductSectionsWithProducts[0].products"
        :empty-state="featuredProductSectionsWithProducts[0].emptyState"
    />
    <UspGrid :section="usp" />
    <CategoryRail
      v-for="section in categoryRails"
      :key="section.id"
      :section="section"
    />

    <GiftCta :section="giftCta" />
    <ProductRail
        v-if="featuredProductSectionsWithProducts[1]"
        :section="featuredProductSectionsWithProducts[1]"
        :products="featuredProductSectionsWithProducts[1].products"
        :empty-state="featuredProductSectionsWithProducts[1].emptyState"
    />
    <BrandStory :section="brandStory" />
    <ShippingProgress :section="shippingProgress" />
    <ReviewsSection :section="reviews" />
    <UgcGrid :section="ugc" />
    <NewsletterSection :section="newsletter" />
    <ValuesSection :section="values" />
  </div>
</template>
