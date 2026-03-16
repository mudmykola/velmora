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
  <section class="header-search border-t border-[rgba(95,107,87,0.08)] bg-[color:rgba(248,243,237,0.98)] px-5 py-6 lg:px-8">
    <div class="header-search__inner mx-auto max-w-9xl">
      <form class="header-search__form mb-6 flex items-center gap-3" @submit.prevent="emit('submit')">
        <label class="header-search__field flex h-14 flex-1 items-center gap-3 rounded-[1.125rem] border border-[rgba(95,107,87,0.12)] bg-white px-4">
          <NuxtIcon name="ph:magnifying-glass" class="text-[18px] text-[color:var(--color-ink-soft)]" />
          <UiInput
            :model-value="props.query"
            type="search"
            :placeholder="placeholder"
            size="lg"
            class="header-search__input h-full w-full border-0 bg-transparent px-0 focus:border-transparent"
            @input="onInput"
          />
        </label>

        <UiButton type="submit" variant="solid" size="xl" uppercase class="header-search__submit">
          {{ actionLabel }}
        </UiButton>

        <UiButton
          type="button"
          variant="outline"
          size="iconLg"
          :icon-only="true"
          class="header-search__close"
          :aria-label="panel.closeLabel"
          @click="emit('close')"
        >
          <NuxtIcon name="ph:x" class="text-[18px]" />
        </UiButton>
      </form>

      <div class="header-search__content grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <article class="header-search__lead rounded-[1.25rem] border border-[rgba(95,107,87,0.1)] bg-white/88 p-5">
          <p class="header-search__eyebrow mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-accent-deep)]">
            {{ panel.eyebrow }}
          </p>
          <h2 class="header-search__title mb-3 text-[28px] leading-[1.1] text-[color:var(--color-ink)]">
            {{ panel.title }}
          </h2>
          <p class="header-search__description max-w-[52ch] text-[14px] leading-6 text-[color:var(--color-ink-soft)]">
            {{ panel.description }}
          </p>
        </article>

        <div class="header-search__suggestions grid gap-4 md:grid-cols-2">
          <article class="header-search__suggestion-group rounded-[1.25rem] border border-[rgba(95,107,87,0.1)] bg-white/88 p-5">
            <p class="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
              {{ panel.suggestionsTitle }}
            </p>
            <div class="space-y-2">
              <button
                v-for="suggestion in panel.suggestions"
                :key="suggestion"
                type="button"
                class="block text-left text-[14px] text-[color:var(--color-ink)] transition hover:text-[color:var(--color-accent-deep)]"
                @click="emit('update:query', suggestion)"
              >
                {{ suggestion }}
              </button>
            </div>
          </article>

          <article class="header-search__suggestion-group rounded-[1.25rem] border border-[rgba(95,107,87,0.1)] bg-white/88 p-5">
            <p class="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-ink-soft)]">
              {{ panel.linksTitle }}
            </p>
            <div class="space-y-2">
              <NuxtLink
                v-for="link in panel.links"
                :key="link.label"
                :to="link.href"
                class="flex items-center justify-between text-[14px] text-[color:var(--color-ink)] transition hover:text-[color:var(--color-accent-deep)]"
              >
                <span>{{ link.label }}</span>
                <NuxtIcon name="ph:arrow-up-right" class="text-[15px]" />
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
