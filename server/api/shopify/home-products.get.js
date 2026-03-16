import { getHomeProductsByCollection } from '../../services/shopify/products'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const collectionHandle = typeof query.collectionHandle === 'string' ? query.collectionHandle : ''

  try {
    const products = await getHomeProductsByCollection({
      handle: collectionHandle,
      first: 8
    })

    return {
      products
    }
  } catch {
    return {
      products: []
    }
  }
})
