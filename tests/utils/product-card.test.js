import { describe, expect, it } from 'vitest'

import { formatProductMoney } from '../../app/utils/product-card.js'

describe('product card helpers', () => {
  it('formats product money in the provided locale', () => {
    expect(
      formatProductMoney(
        {
          amount: '4200.0',
          currencyCode: 'UAH'
        },
        'uk-UA'
      )
    ).toBe('4 200 ₴')
  })

  it('returns an empty string for incomplete price data', () => {
    expect(formatProductMoney(null)).toBe('')
    expect(formatProductMoney({ amount: null, currencyCode: 'UAH' })).toBe('')
  })
})
