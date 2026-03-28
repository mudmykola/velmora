import { beforeEach, describe, expect, it, vi } from 'vitest'

const shopifyFetchMock = vi.fn()

vi.mock('../../server/utils/shopify.js', () => ({
  shopifyFetch: shopifyFetchMock
}))

describe('shopify search service', () => {
  beforeEach(() => {
    shopifyFetchMock.mockReset()
  })

  it('returns merged predictive search results for products, collections, pages, and queries', async () => {
    shopifyFetchMock.mockResolvedValue({
      predictiveSearch: {
        products: [
          {
            id: 'gid://shopify/Product/1',
            title: 'Банний рушник преміум',
            handle: 'bannyy-rushnyk-premium',
            featuredImage: null,
            priceRange: {
              minVariantPrice: {
                amount: '490.0',
                currencyCode: 'UAH'
              }
            }
          }
        ],
        collections: [
          {
            id: 'gid://shopify/Collection/11',
            title: 'Рушники',
            handle: 'rushnyky',
            image: null
          }
        ],
        pages: [
          {
            id: 'gid://shopify/Page/12',
            title: 'Доставка та оплата',
            handle: 'delivery-and-payment'
          }
        ],
        queries: [
          { text: 'рушники для ванної' }
        ]
      }
    })

    const { getSearchSuggestions } = await import('../../server/services/shopify/search.js')

    await expect(getSearchSuggestions({ query: 'рушник', limit: 8 })).resolves.toMatchObject([
      {
        id: 'product-gid://shopify/Product/1',
        type: 'product',
        label: 'Банний рушник преміум',
        href: '/product/bannyy-rushnyk-premium'
      },
      {
        id: 'collection-gid://shopify/Collection/11',
        type: 'collection',
        label: 'Рушники',
        href: '/collections/rushnyky'
      },
      {
        id: 'page-gid://shopify/Page/12',
        type: 'page',
        label: 'Доставка та оплата',
        href: '/pages/delivery-and-payment'
      },
      {
        type: 'query',
        label: 'рушники для ванної',
        query: 'рушники для ванної'
      }
    ])
  })

  it('falls back to expanded ukrainian hints when the first query result is empty', async () => {
    shopifyFetchMock
      .mockResolvedValueOnce({
        predictiveSearch: {
          products: [],
          collections: [],
          pages: [],
          queries: []
        }
      })
      .mockResolvedValueOnce({
        predictiveSearch: {
          products: [
            {
              id: 'gid://shopify/Product/2',
              title: 'Рушники для ванної',
              handle: 'rushnyky-dlya-vannoyi',
              featuredImage: null,
              priceRange: {
                minVariantPrice: {
                  amount: '420.0',
                  currencyCode: 'UAH'
                }
              }
            }
          ],
          collections: [],
          pages: [],
          queries: []
        }
      })

    const { getSearchSuggestions } = await import('../../server/services/shopify/search.js')

    const results = await getSearchSuggestions({ query: 'рушник', limit: 6 })

    expect(results).toMatchObject([
      {
        id: 'product-gid://shopify/Product/2',
        type: 'product',
        label: 'Рушники для ванної',
        href: '/product/rushnyky-dlya-vannoyi'
      }
    ])

    expect(shopifyFetchMock.mock.calls.length).toBeGreaterThanOrEqual(2)
    expect(shopifyFetchMock).toHaveBeenNthCalledWith(1, expect.objectContaining({
      variables: expect.objectContaining({ query: 'рушник' })
    }))
    expect(shopifyFetchMock.mock.calls.some((call) => {
      return call?.[0]?.variables?.query === 'рушники'
    })).toBe(true)
  })
})
