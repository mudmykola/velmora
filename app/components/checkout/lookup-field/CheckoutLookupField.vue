<script setup>
import UiInput from '~/components/ui/input/UiInput.vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  emptyLabel: {
    type: String,
    default: ''
  },
  loadingLabel: {
    type: String,
    default: ''
  },
  errorLabel: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  minQueryLength: {
    type: Number,
    default: 2
  }
})

const emit = defineEmits([
  'update:modelValue',
  'search',
  'select'
])

const isOpen = ref(false)
let closeTimer = null

const showDropdown = computed(() => {
  const normalizedValue = props.modelValue.trim()

  if (!isOpen.value || props.disabled) {
    return false
  }

  return Boolean(
    props.loading ||
    props.options.length ||
    normalizedValue.length >= props.minQueryLength
  )
})

const onInput = (value) => {
  emit('update:modelValue', value)
  emit('search', value)
  isOpen.value = true
}

const onFocus = () => {
  clearTimeout(closeTimer)
  isOpen.value = true
  emit('search', props.modelValue)
}

const onBlur = () => {
  closeTimer = window.setTimeout(() => {
    isOpen.value = false
  }, 160)
}

const selectOption = (option) => {
  clearTimeout(closeTimer)
  emit('update:modelValue', option.label)
  emit('select', option)
  isOpen.value = false
}

const onEnter = () => {
  if (props.options.length) {
    selectOption(props.options[0])
    return
  }

  emit('search', props.modelValue)
  isOpen.value = true
}
</script>

<template>
  <label class="checkout-lookup-field block">
    <span class="checkout-lookup-field__label mb-1.5 block text-[11px] font-medium text-[color:var(--color-ink-soft)]">
      {{ label }}
    </span>

    <div class="checkout-lookup-field__control relative">
      <UiInput
        :model-value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        size="md"
        class="w-full"
        @update:model-value="onInput"
        @focus="onFocus"
        @blur="onBlur"
        @keydown.enter.prevent="onEnter"
      />

      <div
        v-if="showDropdown"
        class="checkout-lookup-field__dropdown absolute left-0 right-0 top-[calc(100%+0.45rem)] z-60 overflow-hidden rounded-[1rem] border border-[rgba(95,107,87,0.12)] bg-[color:var(--color-surface)] shadow-[0_18px_34px_rgba(44,44,42,0.12)]"
      >
        <div v-if="loading" class="checkout-lookup-field__state px-3.5 py-3 text-[12px] text-[color:var(--color-ink-soft)]">
          {{ loadingLabel || emptyLabel }}
        </div>

        <div
          v-else-if="options.length"
          class="checkout-lookup-field__options max-h-64 overflow-y-auto py-1.5"
        >
          <button
            v-for="option in options"
            :key="option.id"
            type="button"
            class="checkout-lookup-field__option flex w-full items-start justify-between gap-3 px-3.5 py-2.5 text-left transition hover:bg-[rgba(249,248,245,0.92)]"
            @mousedown.prevent="selectOption(option)"
          >
            <span class="min-w-0">
              <span class="block truncate text-[12px] font-medium text-[color:var(--color-ink)]">
                {{ option.label }}
              </span>
              <span v-if="option.subtitle" class="mt-0.5 block text-[11px] leading-4 text-[color:var(--color-ink-soft)]">
                {{ option.subtitle }}
              </span>
            </span>
          </button>
        </div>

        <div
          v-else-if="errorLabel || modelValue.trim().length >= minQueryLength"
          class="checkout-lookup-field__state px-3.5 py-3 text-[12px] text-[color:var(--color-ink-soft)]"
        >
          {{ errorLabel || emptyLabel }}
        </div>
      </div>
    </div>

  </label>
</template>
