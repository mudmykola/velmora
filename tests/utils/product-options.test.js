import { describe, expect, it } from 'vitest'

import { normalizeColorKey, resolveColorSwatch } from '../../app/utils/product-options.js'

describe('product option helpers', () => {
  it('normalizes color labels into stable lookup keys', () => {
    expect(normalizeColorKey('Бірюзовий')).toBe('бірюзовий')
    expect(normalizeColorKey('  Sea Green  ')).toBe('seagreen')
  })

  it('resolves known color labels to mapped swatches', () => {
    expect(resolveColorSwatch('Кремовий')).toBe('#e7d9c9')
    expect(resolveColorSwatch('Вишня')).toBe('#8f3348')
  })

  it('falls back to a deterministic hsl swatch for unknown colors', () => {
    expect(resolveColorSwatch('Ocean Mist')).toBe(resolveColorSwatch('Ocean Mist'))
    expect(resolveColorSwatch('Ocean Mist')).not.toBe(resolveColorSwatch('Forest Smoke'))
  })
})
