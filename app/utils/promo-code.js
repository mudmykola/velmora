const hasCyrillic = (value = '') => /[А-Яа-яІіЇїЄєҐґ]/.test(value)

const extractAmount = (message = '') => {
  const amountMatch = message.match(/([₴$€£]\s?\d[\d\s.,]*)|(\d[\d\s.,]*\s?[₴$€£])/)
  return amountMatch ? amountMatch[0].trim() : ''
}

export const resolvePromoCodeFeedback = (message = '', localeCode = 'uk') => {
  const normalizedMessage = String(message || '').trim()

  if (!normalizedMessage) {
    return localeCode === 'uk'
      ? 'Не вдалося застосувати промокод. Перевірте його умови або спробуйте інший код.'
      : 'The promo code could not be applied. Check its conditions or try another code.'
  }

  if (hasCyrillic(normalizedMessage)) {
    return normalizedMessage
  }

  const normalizedLower = normalizedMessage.toLowerCase()
  const extractedAmount = extractAmount(normalizedMessage)

  if (normalizedLower.includes('minimum purchase amount')) {
    if (localeCode === 'uk') {
      return extractedAmount
        ? `Щоб застосувати цей промокод, сума замовлення має бути не меншою за ${extractedAmount}.`
        : 'Щоб застосувати цей промокод, потрібно досягти мінімальної суми замовлення.'
    }

    return extractedAmount
      ? `To apply this promo code, your order subtotal must be at least ${extractedAmount}.`
      : 'To apply this promo code, your order must meet the minimum purchase amount.'
  }

  if (normalizedLower.includes('expired')) {
    return localeCode === 'uk'
      ? 'Термін дії цього промокоду вже завершився.'
      : 'This promo code has expired.'
  }

  if (normalizedLower.includes('not valid') || normalizedLower.includes('invalid')) {
    return localeCode === 'uk'
      ? 'Цей промокод недійсний. Перевірте написання або спробуйте інший код.'
      : 'This promo code is invalid. Check the spelling or try another code.'
  }

  if (normalizedLower.includes('not applicable') || normalizedLower.includes('could not be applied')) {
    return localeCode === 'uk'
      ? 'Для цього промокоду не виконані умови. Перевірте мінімальну суму замовлення, перелік товарів або строк дії коду.'
      : 'This promo code requirements are not currently met. Check the minimum order amount, eligible products, or the code validity period.'
  }

  return localeCode === 'uk'
    ? 'Не вдалося застосувати промокод. Перевірте його умови або спробуйте інший код.'
    : 'The promo code could not be applied. Check its conditions or try another code.'
}
