<script setup>
import UiButton from '~/components/ui/button/UiButton.vue'
import UiInput from '~/components/ui/input/UiInput.vue'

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
  }
})

const emit = defineEmits(['update:query', 'submit', 'close'])

const onInput = (event) => {
  emit('update:query', event.target.value)
}
</script>

<template>
  <section class="header-mobile-search border-t border-[rgba(95,107,87,0.08)] bg-[color:rgba(248,243,237,0.98)] px-5 py-5 lg:hidden">
    <form class="header-mobile-search__form mb-4 flex items-center gap-3" @submit.prevent="emit('submit')">
      <label class="header-mobile-search__field flex h-12 flex-1 items-center gap-3 rounded-[1rem] border border-[rgba(95,107,87,0.12)] bg-white px-4">
        <NuxtIcon name="ph:magnifying-glass" class="text-[17px] text-[color:var(--color-ink-soft)]" />
        <UiInput
          :model-value="props.query"
          type="search"
          :placeholder="placeholder"
          class="h-full w-full border-0 bg-transparent px-0"
          @input="onInput"
        />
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
        <button
          v-for="suggestion in panel.suggestions"
          :key="suggestion"
          type="button"
          class="block text-left text-[14px] text-[color:var(--color-ink)]"
          @click="emit('update:query', suggestion)"
        >
          {{ suggestion }}
        </button>
      </div>
    </div>
  </section>
</template>
