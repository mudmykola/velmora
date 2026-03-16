import { getProductByHandle } from '../../../services/shopify/products'

export default defineEventHandler(async (event) => {
  const handle = getRouterParam(event, 'handle')

  if (!handle) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Product handle is required'
    })
  }

  const product = await getProductByHandle(handle)

  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Product not found'
    })
  }

  return {
    product
  }
})
