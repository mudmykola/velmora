import { getSearchSuggestions } from '../../../services/shopify/search'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const search = typeof query.q === 'string' ? query.q : ''
  const limit = typeof query.limit === 'string' ? Number(query.limit) : 10

  try {
    const results = await getSearchSuggestions({ query: search, limit })

    return {
      results
    }
  } catch {
    return {
      results: []
    }
  }
})
