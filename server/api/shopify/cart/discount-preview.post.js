import { CART_DISCOUNT_PREVIEW_MUTATION } from '../../../graphql/shopify/queries/cart-discount-preview'
import { shopifyFetch } from '../../../utils/shopify'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const discountCode = String(body?.discountCode || '').trim()
  const lines = Array.isArray(body?.lines)
    ? body.lines
        .filter((line) => line?.merchandiseId && Number(line?.quantity) > 0)
        .map((line) => ({
          merchandiseId: line.merchandiseId,
          quantity: Number(line.quantity)
        }))
    : []

  if (!discountCode) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Discount code is required'
    })
  }

  if (!lines.length) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Cart lines are required'
    })
  }

  const data = await shopifyFetch({
    query: CART_DISCOUNT_PREVIEW_MUTATION,
    variables: {
      lines,
      discountCodes: [discountCode]
    }
  })

  const payload = data?.cartCreate
  const cart = payload?.cart
  const userError = payload?.userErrors?.[0]
  const appliedCode = cart?.discountCodes?.[0]
  const subtotalAmount = Number(cart?.cost?.subtotalAmount?.amount || 0)
  const totalAmount = Number(cart?.cost?.totalAmount?.amount || subtotalAmount)
  const discountAmount = Math.max(subtotalAmount - totalAmount, 0)

  return {
    applicable: Boolean(appliedCode?.applicable),
    code: appliedCode?.code || discountCode,
    subtotalAmount: String(subtotalAmount),
    totalAmount: String(totalAmount),
    discountAmount: String(discountAmount),
    currencyCode: cart?.cost?.totalAmount?.currencyCode || cart?.cost?.subtotalAmount?.currencyCode || 'UAH',
    message: appliedCode?.applicable ? '' : userError?.message || 'Discount code could not be applied'
  }
})
