<script setup>
import { computed } from 'vue'
import { NuxtLink } from '#components'

const props = defineProps({
  to: {
    type: [String, Object],
    default: ''
  },
  href: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'button'
  },
  variant: {
    type: String,
    default: 'solid'
  },
  size: {
    type: String,
    default: 'md'
  },
  leadingIcon: {
    type: String,
    default: ''
  },
  trailingIcon: {
    type: String,
    default: ''
  },
  iconOnly: {
    type: Boolean,
    default: false
  },
  fullWidth: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  uppercase: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['click'])

const componentTag = computed(() => {
  if (props.to) {
    return NuxtLink
  }

  if (props.href) {
    return 'a'
  }

  return 'button'
})

const baseClass = 'ui-button inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition disabled:cursor-not-allowed disabled:opacity-50'

const variantClassMap = {
  solid: 'bg-[color:var(--color-ink)] text-white hover:bg-[rgba(44,44,42,0.92)]',
  outline: 'border border-[rgba(95,107,87,0.14)] bg-white text-[color:var(--color-ink)] hover:border-[rgba(95,107,87,0.22)] hover:bg-[rgba(248,243,237,0.82)]',
  subtle: 'border border-[rgba(201,122,99,0.22)] bg-white/72 text-[color:var(--color-accent-deep)] hover:border-[color:var(--color-accent)] hover:bg-white',
  ghost: 'text-[color:var(--color-ink)] hover:text-[color:var(--color-accent-deep)]'
}

const sizeClassMap = {
  sm: 'min-h-9 rounded-[0.75rem] px-3.5 py-2 text-[12px]',
  md: 'min-h-11 rounded-[0.9rem] px-4.5 py-2.5 text-[13px]',
  lg: 'min-h-12 rounded-[0.95rem] px-5 py-3 text-[14px]',
  xl: 'min-h-14 rounded-[1.125rem] px-5 py-3.5 text-[13px]',
  iconLg: 'h-14 w-14 rounded-[1.125rem]',
  iconMd: 'h-11 w-11 rounded-full'
}

const classes = computed(() => {
  return [
    baseClass,
    variantClassMap[props.variant] || variantClassMap.solid,
    sizeClassMap[props.size] || sizeClassMap.md,
    props.fullWidth ? 'w-full' : '',
    props.uppercase ? 'uppercase tracking-[0.12em]' : '',
    props.iconOnly ? 'px-0 py-0' : ''
  ].filter(Boolean).join(' ')
})

const componentProps = computed(() => {
  if (componentTag.value === NuxtLink) {
    return { to: props.to }
  }

  if (componentTag.value === 'a') {
    return { href: props.href }
  }

  return {
    type: props.type,
    disabled: props.disabled
  }
})
</script>

<template>
  <component
    :is="componentTag"
    v-bind="componentProps"
    :class="classes"
    :aria-disabled="componentTag !== 'button' && disabled ? 'true' : undefined"
    @click="emit('click', $event)"
  >
    <NuxtIcon v-if="leadingIcon" :name="leadingIcon" class="text-[1.05em]" />
    <slot />
    <NuxtIcon v-if="trailingIcon" :name="trailingIcon" class="text-[1.05em]" />
  </component>
</template>
