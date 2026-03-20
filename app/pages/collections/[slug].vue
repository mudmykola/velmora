<script setup>
import CollectionDetailPage from '~/components/collection-detail/CollectionDetailPage.vue'
import { useCollectionDetailPage } from '~/composables/useCollectionDetailPage'

const {
  collection,
  collectionImage,
  collectionDescription,
  pending,
  error,
  activeFilter,
  activeSort,
  activeColors,
  activeSizes,
  activePackagings,
  filterOptions,
  colorFacetOptions,
  sizeFacetOptions,
  packagingFacetOptions,
  sortedProducts,
  breadcrumbs,
  getProductSelection,
  getSelectedVariant,
  getDisplayedImage,
  getSecondaryImage,
  getDisplayedPrice,
  getDisplayedCompareAtPrice,
  getAvailableSizes,
  getSecondaryOptionText,
  setColor,
  setSize,
  toggleFacetValue,
  clearFacetFilters,
  addProductToCart
} = useCollectionDetailPage()
</script>

<template>
  <section class="collection-detail-route">
    <CollectionDetailPage
      class="collection-detail-route__page"
      :collection="collection"
      :collection-image="collectionImage"
      :collection-description="collectionDescription"
      :pending="pending"
      :error="error"
      :active-filter="activeFilter"
      :active-sort="activeSort"
      :active-colors="activeColors"
      :active-sizes="activeSizes"
      :active-packagings="activePackagings"
      :filter-options="filterOptions"
      :color-facet-options="colorFacetOptions"
      :size-facet-options="sizeFacetOptions"
      :packaging-facet-options="packagingFacetOptions"
      :products="sortedProducts"
      :breadcrumbs="breadcrumbs"
      :get-product-selection="getProductSelection"
      :get-selected-variant="getSelectedVariant"
      :get-displayed-image="getDisplayedImage"
      :get-secondary-image="getSecondaryImage"
      :get-displayed-price="getDisplayedPrice"
      :get-displayed-compare-at-price="getDisplayedCompareAtPrice"
      :get-available-sizes="getAvailableSizes"
      :get-secondary-option-text="getSecondaryOptionText"
      @update:active-filter="activeFilter = $event"
      @update:active-sort="activeSort = $event"
      @toggle-facet="toggleFacetValue"
      @clear-facets="clearFacetFilters"
      @set-color="setColor"
      @set-size="setSize"
      @add-to-cart="addProductToCart"
    />
  </section>
</template>
