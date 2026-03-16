import { describe, expect, it } from 'vitest'

import {
  buildInitialVariantSelection,
  getAvailableSizesForColor,
  resolveSelectedVariant
} from '../../app/utils/product-variants.js'

describe('product variant helpers', () => {
  const product = {
    colorOptions: ['Sand', 'Clay'],
    sizeOptions: ['Queen', 'King'],
    variants: [
      {
        id: 'variant-1',
        availableForSale: true,
        selectedOptions: [
          { name: 'Color', value: 'Sand' },
          { name: 'Size', value: 'Queen' }
        ],
        price: { amount: '4200', currencyCode: 'UAH' },
        compareAtPrice: { amount: '4800', currencyCode: 'UAH' }
      },
      {
        id: 'variant-2',
        availableForSale: true,
        selectedOptions: [
          { name: 'Color', value: 'Sand' },
          { name: 'Size', value: 'King' }
        ],
        price: { amount: '4500', currencyCode: 'UAH' },
        compareAtPrice: null
      },
      {
        id: 'variant-3',
        availableForSale: true,
        selectedOptions: [
          { name: 'Color', value: 'Clay' },
          { name: 'Size', value: 'Queen' }
        ],
        price: { amount: '4300', currencyCode: 'UAH' },
        compareAtPrice: null
      }
    ]
  }

  it('builds initial selection from first available variant', () => {
    expect(buildInitialVariantSelection(product)).toEqual({
      color: 'Sand',
      size: 'Queen'
    })
  })

  it('filters sizes by selected color', () => {
    expect(getAvailableSizesForColor(product, 'Sand')).toEqual(['Queen', 'King'])
    expect(getAvailableSizesForColor(product, 'Clay')).toEqual(['Queen'])
  })

  it('resolves a variant from selected options', () => {
    expect(resolveSelectedVariant(product, { color: 'Sand', size: 'King' })?.id).toBe('variant-2')
    expect(resolveSelectedVariant(product, { color: 'Clay', size: 'King' })?.id).toBe('variant-3')
  })
})
