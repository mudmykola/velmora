import { computed } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const translations = {
  'navigation.home': 'Home',
  'navigation.collection': 'Collections',
  'navigation.story': 'Brand story',
  'navigation.journal': 'Journal'
}

describe('useSiteNavigation', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.stubGlobal('computed', computed)
    vi.stubGlobal('useI18n', () => ({
      t: (key) => translations[key] ?? key
    }))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns the expected localized navigation structure', async () => {
    const { useSiteNavigation } = await import('../../composables/useSiteNavigation.js')

    expect(useSiteNavigation().value).toEqual([
      { key: 'home', label: 'Home', to: '/' },
      { key: 'collection', label: 'Collections', to: '/collection' },
      { key: 'story', label: 'Brand story', to: '/about' },
      { key: 'journal', label: 'Journal', to: '/journal' }
    ])
  })
})
