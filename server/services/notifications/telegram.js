const escapeHtml = (value) => String(value || '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')

const formatLine = (label, value) => {
  if (!value) {
    return ''
  }

  return `• <b>${escapeHtml(label)}:</b> ${escapeHtml(value)}`
}

const formatMoney = (value, currency = 'UAH') => {
  if (value === null || value === undefined || value === '') {
    return ''
  }

  const normalized = Number(value)

  if (Number.isNaN(normalized)) {
    return String(value)
  }

  try {
    return new Intl.NumberFormat('uk-UA', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0
    }).format(normalized)
  } catch {
    return `${normalized} ${currency}`
  }
}

export const formatCheckoutTelegramMessage = ({
  storeName,
  siteUrl,
  submittedAt,
  customer,
  delivery,
  payment,
  summary,
  items,
  promoCode
}) => {
  const parts = [
    `🛒 <b>Нова заявка з магазину ${escapeHtml(storeName || 'Storefront')}</b>`,
    formatLine('Джерело', `${storeName || 'Storefront'}${siteUrl ? ` · ${siteUrl}` : ''}`),
    formatLine('Час', submittedAt),
    '',
    '👤 <b>Контактні дані</b>',
    formatLine("Ім'я", customer?.fullName),
    formatLine('Телефон', customer?.phone),
    formatLine('Email', customer?.email),
    '',
    '🚚 <b>Доставка</b>',
    formatLine('Спосіб', delivery?.method),
    formatLine('Місто', delivery?.city),
    formatLine('Куди', delivery?.destination),
    delivery?.giftWrap ? formatLine('Подарункове оформлення', 'Так') : '',
    delivery?.giftMessage ? formatLine('Повідомлення', delivery?.giftMessage) : '',
    '',
    '💳 <b>Оплата</b>',
    formatLine('Спосіб', payment?.method),
    payment?.details ? formatLine('Деталі', payment.details) : '',
    promoCode ? formatLine('Промокод', promoCode) : '',
    '',
    '📦 <b>Товари</b>',
    ...Array.isArray(items)
      ? items.map((item, index) => {
          const lines = [
            `${index + 1}. <b>${escapeHtml(item.title)}</b> × ${escapeHtml(item.quantity)}`,
            item.meta ? `   ${escapeHtml(item.meta)}` : '',
            item.lineTotal ? `   ${escapeHtml(item.lineTotal)}` : ''
          ].filter(Boolean)

          return lines.join('\n')
        })
      : [],
    '',
    '🧾 <b>Підсумок</b>',
    formatLine('Товари', summary?.subtotal),
    formatLine('Доставка', summary?.shipping),
    summary?.discount ? formatLine('Знижка', summary.discount) : '',
    formatLine('Разом', summary?.total)
  ].filter(Boolean)

  return parts.join('\n')
}

export const sendTelegramMessage = async ({ botToken, chatId, text }) => {
  if (!botToken || !chatId) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Telegram checkout notifications are not configured'
    })
  }

  await $fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    body: {
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: true
    }
  })
}
