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

  it('prefers exact color match over variants without color option', () => {
    const productWithFallbackVariant = {
      colorOptions: ['Sand', 'Clay'],
      sizeOptions: ['Queen'],
      options: [
        { name: 'Color', values: ['Sand', 'Clay'] },
        { name: 'Size', values: ['Queen'] }
      ],
      variants: [
        {
          id: 'variant-no-color',
          selectedOptions: [
            { name: 'Size', value: 'Queen' }
          ]
        },
        {
          id: 'variant-clay',
          selectedOptions: [
            { name: 'Color', value: 'Clay' },
            { name: 'Size', value: 'Queen' }
          ]
        }
      ]
    }

    expect(resolveSelectedVariant(productWithFallbackVariant, { color: 'Clay', size: 'Queen' })?.id).toBe('variant-clay')
  })

  it('returns sizes from exact color variants first (for collections card color switching)', () => {
    const productWithFallbackSizes = {
      colorOptions: ['Sand', 'Clay'],
      sizeOptions: ['Queen', 'King'],
      options: [
        { name: 'Color', values: ['Sand', 'Clay'] },
        { name: 'Size', values: ['Queen', 'King'] }
      ],
      variants: [
        {
          id: 'variant-no-color-king',
          selectedOptions: [
            { name: 'Size', value: 'King' }
          ]
        },
        {
          id: 'variant-clay-queen',
          selectedOptions: [
            { name: 'Color', value: 'Clay' },
            { name: 'Size', value: 'Queen' }
          ]
        }
      ]
    }

    expect(getAvailableSizesForColor(productWithFallbackSizes, 'Clay')).toEqual(['Queen'])
  })

  it('matches color values case-insensitively', () => {
    const productWithCaseMismatch = {
      colorOptions: ['Синій'],
      sizeOptions: ['Півтораспальний'],
      options: [
        { name: 'Колір', values: ['Синій'] },
        { name: 'Розмір', values: ['Півтораспальний'] }
      ],
      variants: [
        {
          id: 'variant-blue-lowercase',
          image: { url: 'https://cdn.example.com/blue.jpg' },
          selectedOptions: [
            { name: 'Колір', value: 'синій' },
            { name: 'Розмір', value: 'Півтораспальний' }
          ]
        }
      ]
    }

    expect(resolveSelectedVariant(productWithCaseMismatch, { color: 'Синій', size: 'Півтораспальний' })?.id).toBe('variant-blue-lowercase')
    expect(getAvailableSizesForColor(productWithCaseMismatch, 'Синій')).toEqual(['Півтораспальний'])
  })
})
