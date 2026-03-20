<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  size: {
    type: String,
    default: 'md'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  autocomplete: {
    type: String,
    default: ''
  },
  inputmode: {
    type: String,
    default: ''
  },
  maxlength: {
    type: [String, Number],
    default: null
  }
})

const emit = defineEmits(['update:modelValue', 'input'])

const sizeClassMap = {
  md: 'h-12 rounded-[0.95rem] px-4 text-[14px]',
  lg: 'h-14 rounded-[1.125rem] px-4.5 text-[15px]'
}

const classes = computed(() => {
  return [
    'ui-input w-full border border-[rgba(95,107,87,0.14)] bg-[rgba(248,243,237,0.56)] text-[color:var(--color-ink)] outline-none transition placeholder:text-[color:var(--color-ink-soft)] focus:border-[rgba(95,107,87,0.24)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60',
    sizeClassMap[props.size] || sizeClassMap.md
  ].join(' ')
})

const onInput = (event) => {
  emit('update:modelValue', event.target.value)
  emit('input', event)
}
</script>

<template>
  <input
    :value="modelValue"
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :autocomplete="autocomplete || undefined"
    :inputmode="inputmode || undefined"
    :maxlength="maxlength || undefined"
    :class="classes"
    @input="onInput"
  >
</template>
