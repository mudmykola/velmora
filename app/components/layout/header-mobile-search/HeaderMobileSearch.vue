<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'
import { formatProductMoney } from '~/utils/product-card'

const props = defineProps({
  query: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    required: true
  },
  actionLabel: {
    type: String,
    required: true
  },
  panel: {
    type: Object,
    default: () => ({})
  },
  results: {
    type: Array,
    default: () => []
  },
  searchState: {
    type: String,
    default: 'idle'
  },
  activeResultIndex: {
    type: Number,
    default: -1
  },
  statusMessages: {
    type: Object,
    default: () => ({})
  },
  hasMoreResults: {
    type: Boolean,
    default: false
  },
  viewAllLabel: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:query', 'submit', 'close', 'input-keydown', 'select-result', 'view-all'])

const onInput = (event) => {
  emit('update:query', event.target.value)
}

const onInputKeydown = (event) => {
  emit('input-keydown', event)
}

const { locale, t } = useI18n()

const formatResultPrice = (result) => {
  if (result?.type !== 'product' || !result?.price?.amount) {
    return ''
  }

  return formatProductMoney(
    {
      amount: result.price.amount,
      currencyCode: result.price.currencyCode || 'UAH'
    },
    locale.value === 'uk' ? 'uk-UA' : 'en-US'
  )
}

const getResultTypeLabel = (type) => {
  if (type === 'product') {
    return t('header.searchPanel.resultTypes.product')
  }

  if (type === 'collection') {
    return t('header.searchPanel.resultTypes.collection')
  }

  if (type === 'page') {
    return t('header.searchPanel.resultTypes.page')
  }

  return t('header.searchPanel.resultTypes.query')
}
</script>

<template>
  <section class="header-mobile-search border-t border-[rgba(95,107,87,0.08)] bg-[color:rgba(248,243,237,0.98)] px-5 py-5 lg:hidden">
    <form class="header-mobile-search__form mb-4 flex items-center gap-3" @submit.prevent="emit('submit')">
      <label class="header-mobile-search__field flex h-12 flex-1 items-center gap-3 rounded-[1rem] border border-[rgba(95,107,87,0.12)] bg-white px-4 transition focus-within:border-[color:var(--color-accent-deep)] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(201,122,99,0.18)]">
        <NuxtIcon name="ph:magnifying-glass" class="text-[17px] text-[color:var(--color-ink-soft)]" />
        <input
          :value="props.query"
          type="search"
          :placeholder="placeholder"
          class="header-mobile-search__input h-full w-full appearance-none border-0 bg-transparent px-0 text-[14px] text-[color:var(--color-ink)] outline-none ring-0 shadow-none focus:border-0 focus:outline-none focus:ring-0 focus:shadow-none focus-visible:outline-none placeholder:text-[color:var(--color-ink-soft)] [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
          @input="onInput"
          @keydown="onInputKeydown"
        />
        <button
          v-if="props.query"
          type="button"
          class="header-mobile-search__clear inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[rgba(95,107,87,0.14)] text-[color:var(--color-ink-soft)]"
          :aria-label="panel.clearQueryLabel || panel.closeLabel"
          @click="emit('update:query', '')"
        >
          <NuxtIcon name="ph:x" class="text-[13px]" />
        </button>
      </label>

      <UiButton
        type="submit"
        variant="solid"
        size="md"
        uppercase
        class="min-h-12 rounded-[1rem] px-4"
      >
        {{ actionLabel }}
      </UiButton>
    </form>

    <div class="header-mobile-search__panel rounded-[1rem] border border-[rgba(95,107,87,0.1)] bg-white/88 p-4">
      <div class="mb-4 flex items-start justify-between gap-3">
        <div>
          <p class="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
            {{ panel.eyebrow }}
          </p>
          <p class="text-[14px] leading-6 text-[color:var(--color-ink-soft)]">
            {{ panel.description }}
          </p>
        </div>

        <UiButton
          type="button"
          variant="outline"
          size="sm"
          :icon-only="true"
          class="h-9 w-9 rounded-[0.85rem] px-0 py-0"
          :aria-label="panel.closeLabel"
          @click="emit('close')"
        >
          <NuxtIcon name="ph:x" class="text-[16px]" />
        </UiButton>
      </div>

      <div class="space-y-2">
        <p
          v-if="searchState === 'loading'"
          class="text-[13px] text-[color:var(--color-ink-soft)]"
        >
          {{ statusMessages.loading }}
        </p>
        <p
          v-else-if="searchState === 'error'"
          class="text-[13px] text-[color:var(--color-accent-deep)]"
        >
          {{ statusMessages.error }}
        </p>
        <p
          v-else-if="searchState === 'empty'"
          class="text-[13px] text-[color:var(--color-ink-soft)]"
        >
          {{ statusMessages.empty }}
        </p>

        <template v-else>
          <button
            v-for="(result, index) in results"
            :id="`header-mobile-search-result-${result.id}`"
            :key="result.id"
            type="button"
            class="flex w-full items-center gap-2.5 rounded-[0.8rem] px-2.5 py-2 text-left text-[14px] transition"
            :class="activeResultIndex === index ? 'bg-[rgba(248,243,237,0.9)] text-[color:var(--color-accent-deep)]' : 'text-[color:var(--color-ink)]'"
            @click="emit('select-result', result)"
          >
            <img
              v-if="result.image?.url"
              :src="result.image.url"
              :alt="result.image.altText || result.label"
              class="h-10 w-10 shrink-0 rounded-[0.6rem] border border-[rgba(95,107,87,0.12)] object-cover"
              loading="lazy"
            >
            <span
              v-else
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.6rem] border border-[rgba(95,107,87,0.12)] bg-[rgba(248,243,237,0.62)]"
            >
              <NuxtIcon :name="result.type === 'product' ? 'ph:shopping-bag' : result.type === 'collection' ? 'ph:grid-four' : result.type === 'page' ? 'ph:file-text' : 'ph:magnifying-glass'" class="text-[14px] text-[color:var(--color-ink-soft)]" />
            </span>

            <span class="min-w-0 flex-1">
              <span class="mb-1 inline-flex rounded-full bg-[rgba(95,107,87,0.08)] px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-ink-soft)]">
                {{ getResultTypeLabel(result.type) }}
              </span>
              <span class="block truncate text-[13px] font-medium">{{ result.label }}</span>
              <span v-if="result.type === 'product'" class="mt-0.5 flex items-center gap-1.5">
                <span class="text-[12px] font-semibold text-[color:var(--color-accent-deep)]">{{ formatResultPrice(result) }}</span>
                <span class="rounded-full bg-[rgba(201,122,99,0.12)] px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-accent-deep)]">{{ t('header.searchPanel.resultBadge') }}</span>
              </span>
            </span>

            <NuxtIcon :name="result.type === 'link' ? 'ph:arrow-up-right' : 'ph:arrow-return-right'" class="shrink-0 text-[14px]" />
          </button>
        </template>

        <button
          v-if="hasMoreResults"
          type="button"
          class="mt-2 inline-flex items-center gap-2 rounded-full border border-[rgba(95,107,87,0.14)] bg-[rgba(248,243,237,0.72)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[color:var(--color-ink)]"
          @click="emit('view-all')"
        >
          <span>{{ viewAllLabel }}</span>
          <NuxtIcon name="ph:arrow-right" class="text-[12px]" />
        </button>
      </div>
    </div>
  </section>
</template>
