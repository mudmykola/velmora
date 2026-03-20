import { getCollectionPageByHandle } from '../../../services/shopify/collections'

export default defineEventHandler(async (event) => {
  const handle = getRouterParam(event, 'handle')

  try {
    const collection = await getCollectionPageByHandle({
      handle,
      first: 24
    })

    return {
      collection
    }
  } catch (error) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Failed to load Shopify collection page data',
      data: error?.data || null
    })
  }
})
