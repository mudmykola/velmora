import { beforeEach, describe, expect, it, vi } from 'vitest'

const shopifyFetchMock = vi.fn()

vi.mock('../../server/utils/shopify.js', () => ({
  shopifyFetch: shopifyFetchMock
}))

describe('shopify collection services', () => {
  beforeEach(() => {
    shopifyFetchMock.mockReset()
  })

  it('normalizes a Shopify collection card with its primary collection image', async () => {
    const { normalizeShopifyCollectionCard } = await import('../../server/services/shopify/collections.js')

    expect(
      normalizeShopifyCollectionCard({
        id: 'gid://shopify/Collection/1',
        handle: 'bedding',
        title: 'Bedding',
        description: 'Premium bedding for a quieter bedroom with soft cotton textures.',
        image: {
          url: 'https://cdn.example.com/collection.jpg',
          altText: null,
          width: 1600,
          height: 1200
        },
        products: {
          nodes: []
        }
      })
    ).toEqual({
      id: 'gid://shopify/Collection/1',
      handle: 'bedding',
      title: 'Bedding',
      description: 'Premium bedding for a quieter bedroom with soft cotton textures.',
      image: {
        url: 'https://cdn.example.com/collection.jpg',
        altText: 'Bedding',
        width: 1600,
        height: 1200
      },
      productsCount: 0
    })
  })

  it('falls back to the first product featured image when the collection image is missing', async () => {
    const { normalizeShopifyCollectionCard } = await import('../../server/services/shopify/collections.js')

    expect(
      normalizeShopifyCollectionCard({
        id: 'gid://shopify/Collection/2',
        handle: 'towels',
        title: 'Towels',
        description: 'Soft towel collections for bath rituals and everyday routines.',
        image: null,
        products: {
          nodes: [
            {
              id: 'gid://shopify/Product/11',
              featuredImage: {
                url: 'https://cdn.example.com/product-fallback.jpg',
                altText: 'Towel hero',
                width: 1400,
                height: 1400
              }
            }
          ]
        }
      })
    ).toEqual({
      id: 'gid://shopify/Collection/2',
      handle: 'towels',
      title: 'Towels',
      description: 'Soft towel collections for bath rituals and everyday routines.',
      image: {
        url: 'https://cdn.example.com/product-fallback.jpg',
        altText: 'Towel hero',
        width: 1400,
        height: 1400
      },
      productsCount: 1
    })
  })

  it('loads unique collection cards by handle for homepage category entries', async () => {
    shopifyFetchMock
      .mockResolvedValueOnce({
        collection: {
          id: 'gid://shopify/Collection/1',
          handle: 'bedding',
          title: 'Bedding',
          description: 'Premium bedding for a quieter bedroom with soft cotton textures.',
          image: {
            url: 'https://cdn.example.com/bedding.jpg',
            altText: null,
            width: 1600,
            height: 1200
          },
          products: {
            nodes: []
          }
        }
      })
      .mockResolvedValueOnce({
        collection: {
          id: 'gid://shopify/Collection/2',
          handle: 'towels',
          title: 'Towels',
          description: 'Soft towel collections for bath rituals and everyday routines.',
          image: null,
          products: {
            nodes: [
              {
                id: 'gid://shopify/Product/22',
                featuredImage: {
                  url: 'https://cdn.example.com/towels-fallback.jpg',
                  altText: null,
                  width: 1200,
                  height: 1200
                }
              }
            ]
          }
        }
      })

    const { getCategoryCollectionCardsByHandles } = await import('../../server/services/shopify/collections.js')

    await expect(getCategoryCollectionCardsByHandles(['bedding', 'towels', 'bedding'])).resolves.toEqual([
      {
        id: 'gid://shopify/Collection/1',
        handle: 'bedding',
        title: 'Bedding',
        description: 'Premium bedding for a quieter bedroom with soft cotton textures.',
        image: {
          url: 'https://cdn.example.com/bedding.jpg',
          altText: 'Bedding',
          width: 1600,
          height: 1200
        },
        productsCount: 0
      },
      {
        id: 'gid://shopify/Collection/2',
        handle: 'towels',
        title: 'Towels',
        description: 'Soft towel collections for bath rituals and everyday routines.',
        image: {
          url: 'https://cdn.example.com/towels-fallback.jpg',
          altText: 'Towels',
          width: 1200,
          height: 1200
        },
        productsCount: 1
      }
    ])

    expect(shopifyFetchMock).toHaveBeenCalledTimes(2)
    expect(shopifyFetchMock).toHaveBeenNthCalledWith(1, {
      query: expect.any(String),
      variables: {
        handle: 'bedding'
      }
    })
  })
})
