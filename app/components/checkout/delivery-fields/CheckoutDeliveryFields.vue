<script setup>
import CheckoutLookupField from '~/components/checkout/lookup-field/CheckoutLookupField.vue'
import UiInput from '~/components/ui/input/UiInput.vue'

const props = defineProps({
  config: {
    type: Object,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  selectedShippingMethod: {
    type: Object,
    default: null
  },
  delivery: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="checkout-delivery-fields">
    <div class="space-y-2.5">
      <button
        v-for="method in config.methods"
        :key="method.id"
        type="button"
        class="checkout-delivery-fields__choice w-full rounded-[0.95rem] border px-3.5 py-2.5 text-left transition"
        :class="method.id === selectedShippingMethod?.id ? 'border-[color:var(--color-ink)] bg-[rgba(249,248,245,0.92)]' : 'border-[rgba(95,107,87,0.12)] bg-white/72 hover:border-[rgba(95,107,87,0.24)]'"
        @click="form.shippingMethod = method.id"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-3">
            <span
              class="mt-0.5 inline-flex h-4 w-4 shrink-0 rounded-full border"
              :class="method.id === selectedShippingMethod?.id ? 'border-[color:var(--color-ink)] bg-[color:var(--color-ink)] shadow-[inset_0_0_0_3px_white]' : 'border-[rgba(95,107,87,0.18)] bg-white'"
            />
            <div class="min-w-0">
              <p class="text-[12px] font-medium text-[color:var(--color-ink)]">{{ method.title }}</p>
              <p class="mt-0.5 text-[11px] leading-4 text-[color:var(--color-ink-soft)]">{{ method.meta }}</p>
            </div>
          </div>
          <span class="shrink-0 text-[12px] font-semibold text-[color:var(--color-ink)]">{{ method.priceLabel }}</span>
        </div>
      </button>
    </div>

    <div class="mt-4">
      <p class="mb-2 text-[12px] font-medium text-[color:var(--color-ink)]">{{ config.addressTitle }}</p>

      <div
        v-if="selectedShippingMethod?.id === 'nova-poshta-branch'"
        class="grid gap-3 sm:grid-cols-2"
      >
        <CheckoutLookupField
          :label="config.fields.city"
          :model-value="delivery.novaBranch.cityQuery"
          :placeholder="config.lookup.cityPlaceholder"
          :options="delivery.novaBranch.cityOptions"
          :loading="delivery.novaBranch.cityLoading"
          :loading-label="config.lookup.novaCityHelper"
          :empty-label="config.lookup.noCities"
          :error-label="delivery.novaBranch.cityError"
          @update:model-value="delivery.novaBranch.cityQuery = $event"
          @search="delivery.searchNovaBranchCities"
          @select="delivery.selectNovaBranchCity"
        />

        <CheckoutLookupField
          :label="config.fields.branch"
          :model-value="delivery.novaBranch.branchQuery"
          :placeholder="delivery.novaBranch.selectedCity ? config.lookup.branchPlaceholder : config.lookup.selectCityFirst"
          :options="delivery.novaBranch.branchOptions"
          :loading="delivery.novaBranch.branchLoading"
          :loading-label="config.lookup.novaBranchHelper"
          :empty-label="config.lookup.noBranches"
          :error-label="delivery.novaBranch.branchError"
          :disabled="!delivery.novaBranch.selectedCity"
          @update:model-value="delivery.novaBranch.branchQuery = $event"
          @search="delivery.searchNovaBranchWarehouses"
          @select="delivery.selectNovaBranchWarehouse"
        />
      </div>

      <div
        v-else-if="selectedShippingMethod?.id === 'nova-poshta-courier'"
        class="grid gap-3 sm:grid-cols-2"
      >
        <CheckoutLookupField
          :label="config.fields.city"
          :model-value="delivery.novaCourier.cityQuery"
          :placeholder="config.lookup.cityPlaceholder"
          :options="delivery.novaCourier.cityOptions"
          :loading="delivery.novaCourier.cityLoading"
          :loading-label="config.lookup.courierCityHelper"
          :empty-label="config.lookup.noCities"
          :error-label="delivery.novaCourier.cityError"
          @update:model-value="delivery.novaCourier.cityQuery = $event"
          @search="delivery.searchNovaCourierCities"
          @select="delivery.selectNovaCourierCity"
        />

        <label class="block">
          <span class="mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">{{ config.lookup.addressLabel }}</span>
          <UiInput
            v-model="form.novaCourierAddress"
            :placeholder="config.lookup.addressPlaceholder"
            size="md"
          />
        </label>
      </div>

      <div
        v-else-if="selectedShippingMethod?.id === 'ukrposhta'"
        class="grid gap-3 sm:grid-cols-2"
      >
        <CheckoutLookupField
          :label="config.fields.city"
          :model-value="delivery.ukrposhta.cityQuery"
          :placeholder="config.lookup.cityPlaceholder"
          :options="delivery.ukrposhta.cityOptions"
          :loading="delivery.ukrposhta.cityLoading"
          :loading-label="config.lookup.ukrposhtaCityHelper"
          :empty-label="config.lookup.noCities"
          :error-label="delivery.ukrposhta.cityError"
          @update:model-value="delivery.ukrposhta.cityQuery = $event"
          @search="delivery.searchUkrposhtaCities"
          @select="delivery.selectUkrposhtaCity"
        />

        <label class="block">
          <span class="mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">{{ config.lookup.ukrposhtaPostcodeLabel }}</span>
          <UiInput
            :model-value="form.ukrposhtaPostcode"
            :placeholder="config.lookup.ukrposhtaPostcodePlaceholder"
            size="md"
            inputmode="numeric"
            @update:model-value="delivery.setUkrposhtaPostcode"
          />
        </label>

        <CheckoutLookupField
          :label="config.lookup.ukrposhtaOfficeLabel"
          :model-value="delivery.ukrposhta.officeQuery"
          :placeholder="delivery.ukrposhta.selectedCity || form.ukrposhtaPostcode ? config.lookup.officePlaceholder : config.lookup.selectCityFirst"
          :options="delivery.ukrposhta.officeOptions"
          :loading="delivery.ukrposhta.officeLoading"
          :loading-label="config.lookup.ukrposhtaOfficeHelper"
          :empty-label="config.lookup.noOffices"
          :error-label="delivery.ukrposhta.officeError"
          :disabled="!delivery.ukrposhta.selectedCity && !form.ukrposhtaPostcode"
          class="sm:col-span-2"
          @update:model-value="delivery.ukrposhta.officeQuery = $event"
          @search="delivery.searchUkrposhtaOffices"
          @select="delivery.selectUkrposhtaOffice"
        />
      </div>
    </div>
  </div>
</template>
