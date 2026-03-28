import { PREDICTIVE_SEARCH_QUERY } from '../../graphql/shopify/queries/predictive-search'
import { shopifyFetch } from '../../utils/shopify'

const normalizeString = (value) => String(value || '').trim()

const SEARCH_HINT_MAP = [
  ['руш', ['рушник', 'рушники', 'bath towel']],
  ['пост', ['постіль', 'постільна білизна', 'bedding']],
  ['ковдр', ['підковдра', 'ковдра', 'duvet cover']],
  ['наволоч', ['наволочка', 'pillowcase']]
]

const resolveSearchVariants = (query) => {
  const normalizedQuery = normalizeString(query).toLowerCase()

  if (!normalizedQuery) {
    return []
  }

  const variants = [normalizedQuery]
  const matchedHints = SEARCH_HINT_MAP.find(([token]) => normalizedQuery.includes(token))

  if (matchedHints) {
    variants.push(...matchedHints[1])
  }

  return [...new Set(variants)]
}

const normalizeSearchResultImage = (image, fallbackAlt = '') => {
  if (!image?.url) {
    return null
  }

  return {
    url: image.url,
    altText: image.altText || fallbackAlt,
    width: image.width || null,
    height: image.height || null
  }
}

const mergeSearchResults = (chunks = [], maxResults = 10) => {
  const seen = new Set()
  const merged = []

  for (const chunk of chunks) {
    if (!Array.isArray(chunk)) {
      continue
    }

    for (const item of chunk) {
      const id = normalizeString(item?.id)
      if (!id || seen.has(id)) {
        continue
      }

      seen.add(id)
      merged.push(item)

      if (merged.length >= maxResults) {
        return merged
      }
    }
  }

  return merged
}

const mapPredictiveSearchData = (predictiveSearch, { maxResults = 10 } = {}) => {
  const products = Array.isArray(predictiveSearch?.products)
    ? predictiveSearch.products
        .filter((item) => item?.id && item?.handle)
        .map((item) => ({
          id: `product-${item.id}`,
          type: 'product',
          label: item.title || item.handle,
          href: `/product/${item.handle}`,
          handle: item.handle,
          price: {
            amount: item.priceRange?.minVariantPrice?.amount || null,
            currencyCode: item.priceRange?.minVariantPrice?.currencyCode || null
          },
          image: normalizeSearchResultImage(item.featuredImage, item.title || item.handle)
        }))
    : []

  const collections = Array.isArray(predictiveSearch?.collections)
    ? predictiveSearch.collections
        .filter((item) => item?.id && item?.handle)
        .map((item) => ({
          id: `collection-${item.id}`,
          type: 'collection',
          label: item.title || item.handle,
          href: `/collections/${item.handle}`,
          handle: item.handle,
          image: normalizeSearchResultImage(item.image, item.title || item.handle)
        }))
    : []

  const pages = Array.isArray(predictiveSearch?.pages)
    ? predictiveSearch.pages
        .filter((item) => item?.id && item?.handle)
        .map((item) => ({
          id: `page-${item.id}`,
          type: 'page',
          label: item.title || item.handle,
          href: `/pages/${item.handle}`,
          handle: item.handle
        }))
    : []

  const queries = Array.isArray(predictiveSearch?.queries)
    ? predictiveSearch.queries
        .map((item, index) => ({
          id: `query-${index + 1}-${normalizeString(item?.text)}`,
          type: 'query',
          label: normalizeString(item?.text),
          query: normalizeString(item?.text)
        }))
        .filter((item) => item.query)
    : []

  return mergeSearchResults([products, collections, pages, queries], maxResults)
}

const runPredictiveSearch = async ({ query, limit = 10 } = {}) => {
  const data = await shopifyFetch({
    query: PREDICTIVE_SEARCH_QUERY,
    variables: {
      query,
      limit,
      types: ['PRODUCT', 'COLLECTION', 'PAGE', 'QUERY'],
      searchableFields: ['TITLE', 'PRODUCT_TYPE', 'VARIANTS_TITLE', 'VENDOR']
    }
  })

  return mapPredictiveSearchData(data?.predictiveSearch, { maxResults: limit })
}

export const getSearchSuggestions = async ({ query, limit = 10 } = {}) => {
  const normalizedLimit = Math.max(1, Math.min(Number(limit) || 10, 20))
  const variants = resolveSearchVariants(query)

  if (!variants.length) {
    return []
  }

  const chunks = []

  for (const variant of variants) {
    try {
      const results = await runPredictiveSearch({ query: variant, limit: normalizedLimit })
      chunks.push(results)

      if (results.length >= normalizedLimit) {
        break
      }
    } catch {
      continue
    }
  }

  return mergeSearchResults(chunks, normalizedLimit)
}
