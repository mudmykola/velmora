import { formatCheckoutTelegramMessage, sendTelegramMessage } from '../../services/notifications/telegram'

const required = (value) => String(value || '').trim()

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  const body = await readBody(event)
  const telegramBotToken =
    runtimeConfig.telegramBotToken ||
    process.env.NUXT_TELEGRAM_BOT_TOKEN ||
    process.env.NUXT_PUBLIC_TELEGRAM_BOT_TOKEN ||
    ''
  const telegramChatId =
    runtimeConfig.telegramChatId ||
    process.env.NUXT_TELEGRAM_CHAT_ID ||
    process.env.NUXT_PUBLIC_TELEGRAM_CHAT_ID ||
    ''

  if (!Array.isArray(body?.items) || !body.items.length) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Checkout items are required'
    })
  }

  if (!required(body?.customer?.fullName) || !required(body?.customer?.phone)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Contact details are incomplete'
    })
  }

  if (!required(body?.delivery?.method) || !required(body?.delivery?.destination)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Delivery details are incomplete'
    })
  }

  if (!required(body?.payment?.method)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Payment method is required'
    })
  }

  const siteUrl = runtimeConfig.public?.siteUrl || ''
  const storeName = runtimeConfig.public?.siteName || 'Solmio'
  const submittedAt = new Intl.DateTimeFormat('uk-UA', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Europe/Kiev'
  }).format(new Date())

  const message = formatCheckoutTelegramMessage({
    ...body,
    siteUrl,
    storeName,
    submittedAt
  })

  await sendTelegramMessage({
    botToken: telegramBotToken,
    chatId: telegramChatId,
    text: message
  })

  return {
    ok: true
  }
})
