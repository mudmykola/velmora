import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('shopifyFetch', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns null when storefront credentials are missing', async () => {
    vi.stubGlobal('useRuntimeConfig', () => ({
      public: {
        shopifyStoreDomain: ''
      },
      shopifyStorefrontToken: '',
      shopifyApiVersion: '2025-01'
    }))

    const fetchSpy = vi.fn()
    vi.stubGlobal('$fetch', fetchSpy)

    const { shopifyFetch } = await import('../../server/utils/shopify.js')

    await expect(shopifyFetch({ query: '{ shop { name } }' })).resolves.toBeNull()
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('sends a GraphQL request and returns response data', async () => {
    vi.stubGlobal('useRuntimeConfig', () => ({
      public: {
        shopifyStoreDomain: 'velmora.myshopify.com'
      },
      shopifyStorefrontToken: 'storefront-token',
      shopifyApiVersion: '2025-01'
    }))

    const fetchSpy = vi.fn().mockResolvedValue({
      data: {
        shop: {
          name: 'Velmora'
        }
      }
    })

    vi.stubGlobal('$fetch', fetchSpy)

    const { shopifyFetch } = await import('../../server/utils/shopify.js')

    await expect(
      shopifyFetch({
        query: 'query ShopName { shop { name } }',
        variables: { locale: 'uk' }
      })
    ).resolves.toEqual({
      shop: {
        name: 'Velmora'
      }
    })

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://velmora.myshopify.com/api/2025-01/graphql.json',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': 'storefront-token'
        },
        body: {
          query: 'query ShopName { shop { name } }',
          variables: { locale: 'uk' }
        }
      }
    )
  })

  it('throws a normalized error when Shopify responds with GraphQL errors', async () => {
    vi.stubGlobal('useRuntimeConfig', () => ({
      public: {
        shopifyStoreDomain: 'velmora.myshopify.com'
      },
      shopifyStorefrontToken: 'storefront-token',
      shopifyApiVersion: '2025-01'
    }))

    vi.stubGlobal('$fetch', vi.fn().mockResolvedValue({
      errors: [{ message: 'Something went wrong' }]
    }))

    const createErrorSpy = vi.fn((payload) => Object.assign(new Error(payload.statusMessage), payload))
    vi.stubGlobal('createError', createErrorSpy)

    const { shopifyFetch } = await import('../../server/utils/shopify.js')

    await expect(shopifyFetch({ query: '{ shop { name } }' })).rejects.toMatchObject({
      statusCode: 502,
      statusMessage: 'Shopify Storefront API request failed',
      data: [{ message: 'Something went wrong' }]
    })

    expect(createErrorSpy).toHaveBeenCalledWith({
      statusCode: 502,
      statusMessage: 'Shopify Storefront API request failed',
      data: [{ message: 'Something went wrong' }]
    })
  })
})
