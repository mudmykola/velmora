import { HOME_CATEGORY_COLLECTION_QUERY } from '../../graphql/shopify/queries/home-category-collection'
import { COLLECTION_BY_HANDLE_QUERY } from '../../graphql/shopify/queries/collection-by-handle'
import { normalizeShopifyProduct } from './products'
import { shopifyFetch } from '../../utils/shopify'

const normalizeCollectionImage = (image, fallbackAlt = '') => {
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

const normalizeCollectionDescription = (description = '') => {
  if (typeof description !== 'string') {
    return ''
  }

  const normalized = description.replace(/\s+/g, ' ').trim()

  if (normalized.length <= 132) {
    return normalized
  }

  return `${normalized.slice(0, 129).trim()}...`
}

export const normalizeShopifyCollectionCard = (collection) => {
  if (!collection?.id || !collection?.handle) {
    return null
  }

  const fallbackImage = collection.products?.nodes?.[0]?.featuredImage || null
  const image = normalizeCollectionImage(
    collection.image || fallbackImage,
    collection.title || collection.handle
  )

  return {
    id: collection.id,
    handle: collection.handle,
    title: collection.title || collection.handle,
    description: normalizeCollectionDescription(collection.description),
    image,
    productsCount: Array.isArray(collection.products?.nodes)
      ? collection.products.nodes.length
      : 0
  }
}

export const getCategoryCollectionCardByHandle = async (handle) => {
  if (!handle) {
    return null
  }

  const data = await shopifyFetch({
    query: HOME_CATEGORY_COLLECTION_QUERY,
    variables: {
      handle
    }
  })

  return normalizeShopifyCollectionCard(data?.collection)
}

export const getCategoryCollectionCardsByHandles = async (handles = []) => {
  const normalizedHandles = [...new Set(
    handles
      .filter(Boolean)
      .map((handle) => String(handle).trim())
      .filter(Boolean)
  )]

  if (!normalizedHandles.length) {
    return []
  }

  const cards = await Promise.all(
    normalizedHandles.map(async (handle) => {
      try {
        return await getCategoryCollectionCardByHandle(handle)
      } catch {
        return null
      }
    })
  )

  return cards.filter(Boolean)
}

export const getCollectionPageByHandle = async ({ handle, first = 24 } = {}) => {
  if (!handle) {
    return null
  }

  const data = await shopifyFetch({
    query: COLLECTION_BY_HANDLE_QUERY,
    variables: {
      handle,
      first
    }
  })

  const collection = data?.collection

  if (!collection?.id || !collection?.handle) {
    return null
  }

  const fallbackImage = collection.products?.nodes?.[0]?.featuredImage || null
  const image = normalizeCollectionImage(
    collection.image || fallbackImage,
    collection.title || collection.handle
  )

  const products = Array.isArray(collection.products?.nodes)
    ? collection.products.nodes.map(normalizeShopifyProduct).filter(Boolean)
    : []

  return {
    id: collection.id,
    handle: collection.handle,
    title: collection.title || collection.handle,
    description: collection.description || '',
    image,
    seo: {
      title: collection.seo?.title || '',
      description: collection.seo?.description || ''
    },
    productsCount: products.length,
    products
  }
}
