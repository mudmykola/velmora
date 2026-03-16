import { getCategoryCollectionCardsByHandles } from '../../services/shopify/collections'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const handlesQuery = query.handles

  const handles = Array.isArray(handlesQuery)
    ? handlesQuery
    : typeof handlesQuery === 'string'
      ? handlesQuery.split(',')
      : []

  try {
    const collections = await getCategoryCollectionCardsByHandles(handles)

    return {
      collections
    }
  } catch {
    return {
      collections: []
    }
  }
})
