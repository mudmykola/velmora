export const formatProductMoney = (price, locale = 'uk-UA') => {
  if (!price?.amount || !price?.currencyCode) {
    return ''
  }

  const amount = Number(price.amount)

  if (price.currencyCode === 'UAH') {
    return `${new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0
    }).format(amount)}\u00A0₴`
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: price.currencyCode,
    maximumFractionDigits: 0
  }).format(amount)
}
