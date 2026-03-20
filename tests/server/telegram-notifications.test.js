import { beforeEach, describe, expect, it, vi } from 'vitest'

describe('telegram checkout notifications', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it('formats a structured checkout message with store source and sections', async () => {
    const { formatCheckoutTelegramMessage } = await import('../../server/services/notifications/telegram.js')

    const message = formatCheckoutTelegramMessage({
      storeName: 'Solmio',
      siteUrl: 'https://solmio.freelance-mud.workers.dev',
      submittedAt: '20 бер. 2026, 13:50',
      customer: {
        fullName: 'Микола Мудь',
        phone: '+380 97 802 70 62',
        email: 'mykola.mud@gmail.com'
      },
      delivery: {
        method: 'Нова Пошта — відділення',
        city: 'Хмельницький',
        destination: 'Поштомат №45801',
        giftWrap: true,
        giftMessage: 'Тестове повідомлення'
      },
      payment: {
        method: 'Післяплата'
      },
      summary: {
        subtotal: '1 000 ₴',
        shipping: 'Безкоштовно',
        total: '1 000 ₴'
      },
      items: [
        {
          title: 'Комплект постільної білизни',
          quantity: '1',
          meta: 'Чорний · Євро',
          lineTotal: '1 000 ₴'
        }
      ],
      promoCode: 'SPRING10'
    })

    expect(message).toContain('Нова заявка з магазину Solmio')
    expect(message).toContain('Джерело')
    expect(message).toContain('Контактні дані')
    expect(message).toContain('Доставка')
    expect(message).toContain('Післяплата')
    expect(message).toContain('Комплект постільної білизни')
  })

  it('sends the checkout message through Telegram Bot API', async () => {
    const fetchSpy = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('$fetch', fetchSpy)

    const { sendTelegramMessage } = await import('../../server/services/notifications/telegram.js')

    await sendTelegramMessage({
      botToken: 'bot-token',
      chatId: 'chat-id',
      text: 'hello'
    })

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://api.telegram.org/botbot-token/sendMessage',
      expect.objectContaining({
        method: 'POST',
        body: expect.objectContaining({
          chat_id: 'chat-id',
          text: 'hello',
          parse_mode: 'HTML'
        })
      })
    )
  })
})
