import { describe, expect, it } from 'vitest'
import { resolvePromoCodeFeedback } from '../../app/utils/promo-code.js'

describe('resolvePromoCodeFeedback', () => {
  it('translates minimum purchase messages into Ukrainian with the extracted amount', () => {
    expect(resolvePromoCodeFeedback('Minimum purchase amount of ₴800 is required to use this code.', 'uk'))
      .toBe('Щоб застосувати цей промокод, сума замовлення має бути не меншою за ₴800.')
  })

  it('humanizes the generic Shopify fallback message in Ukrainian', () => {
    expect(resolvePromoCodeFeedback('Discount code could not be applied', 'uk'))
      .toBe('Для цього промокоду не виконані умови. Перевірте мінімальну суму замовлення, перелік товарів або строк дії коду.')
  })

  it('passes through already localized messages unchanged', () => {
    expect(resolvePromoCodeFeedback('Потрібно додати товарів ще на 300 ₴.', 'uk'))
      .toBe('Потрібно додати товарів ще на 300 ₴.')
  })
})
