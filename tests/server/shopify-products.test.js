import { beforeEach, describe, expect, it, vi } from 'vitest'

const shopifyFetchMock = vi.fn()

vi.mock('../../server/utils/shopify.js', () => ({
  shopifyFetch: shopifyFetchMock
}))

describe('shopify product services', () => {
  beforeEach(() => {
    shopifyFetchMock.mockReset()
  })

  it('normalizes Shopify products into homepage card data', async () => {
    const { mapShopifyProductsConnection } = await import('../../server/services/shopify/products.js')

    expect(
      mapShopifyProductsConnection([
        {
          id: 'gid://shopify/Product/1',
          handle: 'linen-bedding-set',
          title: 'Linen Bedding Set',
          tags: ['badge:new', 'badge:premium'],
          availableForSale: true,
          featuredImage: {
            url: 'https://cdn.example.com/product.jpg',
            altText: null,
            width: 1200,
            height: 1400
          },
          images: {
            nodes: [
              {
                url: 'https://cdn.example.com/product.jpg',
                altText: null,
                width: 1200,
                height: 1400
              },
              {
                url: 'https://cdn.example.com/product-2.jpg',
                altText: 'Alternate product image',
                width: 1200,
                height: 1400
              }
            ]
          },
          options: [
            {
              name: 'Color',
              values: ['Sand', 'Clay']
            },
            {
              name: 'Розмір',
              values: ['Queen', 'King']
            }
          ],
          priceRange: {
            minVariantPrice: {
              amount: '4200.0',
              currencyCode: 'UAH'
            }
          },
          compareAtPriceRange: {
            minVariantPrice: {
              amount: '4800.0',
              currencyCode: 'UAH'
            }
          },
          variants: {
            nodes: [
              {
                id: 'gid://shopify/ProductVariant/11',
                title: 'Sand / Queen',
                availableForSale: true,
                image: {
                  url: 'https://cdn.example.com/variant-sand-queen.jpg',
                  altText: 'Sand Queen',
                  width: 1200,
                  height: 1400
                },
            selectedOptions: [
                  { name: 'Color', value: 'Sand' },
                  { name: 'Розмір', value: 'Queen' }
                ],
                price: {
                  amount: '4200.0',
                  currencyCode: 'UAH'
                },
                compareAtPrice: {
                  amount: '4800.0',
                  currencyCode: 'UAH'
                }
              }
            ]
          }
        },
        {
          id: null,
          handle: 'broken',
          title: 'Broken'
        }
      ])
    ).toMatchObject([
      {
        id: 'gid://shopify/Product/1',
        handle: 'linen-bedding-set',
        title: 'Linen Bedding Set',
        description: '',
        descriptionHtml: '',
        vendor: '',
        productType: '',
        availableForSale: true,
        image: {
          url: 'https://cdn.example.com/product.jpg',
          altText: 'Linen Bedding Set',
          width: 1200,
          height: 1400
        },
        seo: {
          title: '',
          description: ''
        },
        collections: [],
        tags: ['badge:new', 'badge:premium'],
        images: [
          {
            url: 'https://cdn.example.com/product.jpg',
            altText: 'Linen Bedding Set',
            width: 1200,
            height: 1400
          },
          {
            url: 'https://cdn.example.com/product-2.jpg',
            altText: 'Alternate product image',
            width: 1200,
            height: 1400
          }
        ],
        options: [
          {
            name: 'Color',
            values: ['Sand', 'Clay']
          },
          {
            name: 'Розмір',
            values: ['Queen', 'King']
          }
        ],
        variants: [
          {
            id: 'gid://shopify/ProductVariant/11',
            title: 'Sand / Queen',
            sku: '',
            availableForSale: true,
            image: {
              url: 'https://cdn.example.com/variant-sand-queen.jpg',
              altText: 'Sand Queen',
              width: 1200,
              height: 1400
            },
            selectedOptions: [
              { name: 'Color', value: 'Sand' },
              { name: 'Розмір', value: 'Queen' }
            ],
            price: {
              amount: '4200.0',
              currencyCode: 'UAH'
            },
            compareAtPrice: {
              amount: '4800.0',
              currencyCode: 'UAH'
            }
          }
        ],
        colorOptions: ['Sand', 'Clay'],
        sizeOptions: ['Queen', 'King'],
        sizeOptionName: 'Розмір',
        price: {
          amount: '4200.0',
          currencyCode: 'UAH'
        },
        compareAtPrice: {
          amount: '4800.0',
          currencyCode: 'UAH'
        }
      }
    ])
  })

  it('falls back to the second non-color option when the product does not use a size label', async () => {
    const { mapShopifyProductsConnection } = await import('../../server/services/shopify/products.js')

    expect(
      mapShopifyProductsConnection([
        {
          id: 'gid://shopify/Product/2',
          handle: 'gift-set',
          title: 'Gift Set',
          tags: [],
          availableForSale: true,
          featuredImage: null,
          images: { nodes: [] },
          options: [
            {
              name: 'Color',
              values: ['Ivory']
            },
            {
              name: 'Volume',
              values: ['Small', 'Large']
            }
          ],
          priceRange: {
            minVariantPrice: {
              amount: '1200.0',
              currencyCode: 'UAH'
            }
          },
          compareAtPriceRange: {
            minVariantPrice: {
              amount: '1200.0',
              currencyCode: 'UAH'
            }
          },
          variants: {
            nodes: [
              {
                id: 'gid://shopify/ProductVariant/33',
                title: 'Ivory / Small',
                availableForSale: true,
                image: null,
                selectedOptions: [
                  { name: 'Color', value: 'Ivory' },
                  { name: 'Volume', value: 'Small' }
                ],
                price: {
                  amount: '1200.0',
                  currencyCode: 'UAH'
                },
                compareAtPrice: null
              }
            ]
          }
        }
      ])[0]
    ).toMatchObject({
      colorOptions: ['Ivory'],
      sizeOptions: ['Small', 'Large'],
      sizeOptionName: 'Volume'
    })
  })

  it('returns homepage products from the selected Shopify collection', async () => {
    shopifyFetchMock.mockResolvedValue({
      collection: {
        products: {
          nodes: [
            {
              id: 'gid://shopify/Product/1',
              handle: 'linen-bedding-set',
              title: 'Linen Bedding Set',
              tags: ['badge:bestseller'],
              availableForSale: true,
              featuredImage: null,
              images: {
                nodes: []
              },
              options: [
                {
                  name: 'Розмір',
                  values: ['One Size']
                }
              ],
              priceRange: {
                minVariantPrice: {
                  amount: '4200.0',
                  currencyCode: 'UAH'
                }
              },
              compareAtPriceRange: {
                minVariantPrice: {
                  amount: '4500.0',
                  currencyCode: 'UAH'
                }
              },
              variants: {
                nodes: [
                  {
                    id: 'gid://shopify/ProductVariant/22',
                    title: 'One Size',
                    availableForSale: true,
                    image: null,
                    selectedOptions: [
                      { name: 'Розмір', value: 'One Size' }
                    ],
                    price: {
                      amount: '4200.0',
                      currencyCode: 'UAH'
                    },
                    compareAtPrice: {
                      amount: '4500.0',
                      currencyCode: 'UAH'
                    }
                  }
                ]
              }
            }
          ]
        }
      }
    })

    const { getHomeProductsByCollection } = await import('../../server/services/shopify/products.js')

    await expect(getHomeProductsByCollection({ handle: 'bedding', first: 8 })).resolves.toMatchObject([
      {
        id: 'gid://shopify/Product/1',
        handle: 'linen-bedding-set',
        title: 'Linen Bedding Set',
        description: '',
        descriptionHtml: '',
        vendor: '',
        productType: '',
        availableForSale: true,
        image: null,
        seo: {
          title: '',
          description: ''
        },
        collections: [],
        tags: ['badge:bestseller'],
        images: [],
        options: [
          {
            name: 'Розмір',
            values: ['One Size']
          }
        ],
        variants: [
          {
            id: 'gid://shopify/ProductVariant/22',
            title: 'One Size',
            sku: '',
            availableForSale: true,
            image: null,
            selectedOptions: [
              { name: 'Розмір', value: 'One Size' }
            ],
            price: {
              amount: '4200.0',
              currencyCode: 'UAH'
            },
            compareAtPrice: {
              amount: '4500.0',
              currencyCode: 'UAH'
            }
          }
        ],
        colorOptions: [],
        sizeOptionName: 'Розмір',
        sizeOptions: ['One Size'],
        price: {
          amount: '4200.0',
          currencyCode: 'UAH'
        },
        compareAtPrice: {
          amount: '4500.0',
          currencyCode: 'UAH'
        }
      }
    ])

    expect(shopifyFetchMock).toHaveBeenCalledWith({
      query: expect.any(String),
      variables: {
        handle: 'bedding',
        first: 8
      }
    })
  })

  it('returns an empty array when no collection handle is provided', async () => {
    const { getHomeProductsByCollection } = await import('../../server/services/shopify/products.js')

    await expect(getHomeProductsByCollection()).resolves.toEqual([])
    expect(shopifyFetchMock).not.toHaveBeenCalled()
  })

  it('returns a full product detail model by handle', async () => {
    shopifyFetchMock.mockResolvedValue({
      product: {
        id: 'gid://shopify/Product/44',
        handle: 'cotton-towel',
        title: 'Cotton Towel',
        description: 'Soft cotton towel for everyday bathroom comfort.',
        descriptionHtml: '<p>Soft cotton towel for everyday bathroom comfort.</p>',
        vendor: 'Solmio',
        productType: 'Bathroom textile',
        tags: ['badge:premium'],
        availableForSale: true,
        seo: {
          title: 'Cotton Towel by Solmio',
          description: 'Premium cotton towel with calm neutral shades.'
        },
        featuredImage: {
          url: 'https://cdn.example.com/towel.jpg',
          altText: 'Cotton towel',
          width: 1400,
          height: 1600
        },
        images: {
          nodes: [
            {
              url: 'https://cdn.example.com/towel.jpg',
              altText: 'Cotton towel',
              width: 1400,
              height: 1600
            },
            {
              url: 'https://cdn.example.com/towel-2.jpg',
              altText: 'Cotton towel detail',
              width: 1400,
              height: 1600
            }
          ]
        },
        options: [
          {
            name: 'Color',
            values: ['Beige', 'White']
          },
          {
            name: 'Розмір',
            values: ['70x140', '90x160']
          }
        ],
        priceRange: {
          minVariantPrice: {
            amount: '890.0',
            currencyCode: 'UAH'
          }
        },
        compareAtPriceRange: {
          minVariantPrice: {
            amount: '1090.0',
            currencyCode: 'UAH'
          }
        },
        variants: {
          nodes: [
            {
              id: 'gid://shopify/ProductVariant/77',
              title: 'Beige / 70x140',
              sku: 'SLM-TWL-BE-70140',
              availableForSale: true,
              image: {
                url: 'https://cdn.example.com/towel-beige.jpg',
                altText: 'Beige towel',
                width: 1400,
                height: 1600
              },
              selectedOptions: [
                { name: 'Color', value: 'Beige' },
                { name: 'Розмір', value: '70x140' }
              ],
              price: {
                amount: '890.0',
                currencyCode: 'UAH'
              },
              compareAtPrice: {
                amount: '1090.0',
                currencyCode: 'UAH'
              }
            }
          ]
        },
        collections: {
          nodes: [
            {
              id: 'gid://shopify/Collection/9',
              handle: 'towels',
              title: 'Towels'
            }
          ]
        },
        characteristicsMetafield: {
          value: null,
          references: {
            nodes: [
              {
                id: 'gid://shopify/Metaobject/1',
                fields: [
                  { key: 'label', value: 'Матеріал' },
                  { key: 'value', value: '100% бавовна' },
                  { key: 'order', value: '2' }
                ]
              },
              {
                id: 'gid://shopify/Metaobject/2',
                fields: [
                  { key: 'label', value: 'Щільність' },
                  { key: 'value', value: '400 г/м²' },
                  { key: 'order', value: '1' }
                ]
              },
              {
                id: 'gid://shopify/Metaobject/3',
                fields: [
                  { key: 'label', value: 'Порожній приклад' },
                  { key: 'value', value: '' }
                ]
              }
            ]
          }
        },
        materialsCareMetafield: {
          value: 'Матеріал: бязь\nСклад: 92% бавовна, 8% поліестер'
        },
        setIncludesMetafield: {
          value: null,
          references: {
            nodes: [
              {
                id: 'gid://shopify/Metaobject/11',
                fields: [
                  { key: 'label', value: 'Простирадло' },
                  { key: 'value', value: '220см х 220 см' },
                  { key: 'order', value: '1' }
                ]
              },
              {
                id: 'gid://shopify/Metaobject/12',
                fields: [
                  { key: 'label', value: 'Підковдра' },
                  { key: 'value', value: '215 см х 180 см' },
                  { key: 'order', value: '2' }
                ]
              },
              {
                id: 'gid://shopify/Metaobject/13',
                fields: [
                  { key: 'label', value: 'Наволочки (2шт)' },
                  { key: 'value', value: '70 см х 70 см' },
                  { key: 'order', value: '3' }
                ]
              }
            ]
          }
        },
        deliveryInfoMetafield: {
          value: 'Нова Пошта 1-3 дні по Україні.'
        },
        returnsInfoMetafield: {
          value: 'Обмін або повернення протягом 14 днів.'
        }
      }
    })

    const { getProductByHandle } = await import('../../server/services/shopify/products.js')

    await expect(getProductByHandle('cotton-towel')).resolves.toMatchObject({
      handle: 'cotton-towel',
      title: 'Cotton Towel',
      description: 'Soft cotton towel for everyday bathroom comfort.',
      vendor: 'Solmio',
      productType: 'Bathroom textile',
      seo: {
        title: 'Cotton Towel by Solmio',
        description: 'Premium cotton towel with calm neutral shades.'
      },
      colorOptions: ['Beige', 'White'],
      sizeOptions: ['70x140', '90x160'],
      sizeOptionName: 'Розмір',
      collections: [
        {
          id: 'gid://shopify/Collection/9',
          handle: 'towels',
          title: 'Towels'
        }
      ],
      characteristics: [
        {
          label: 'Щільність',
          value: '400 г/м²',
          order: 1
        },
        {
          label: 'Матеріал',
          value: '100% бавовна',
          order: 2
        }
      ],
      detailContent: {
        materialsCare: 'Матеріал: бязь\nСклад: 92% бавовна, 8% поліестер\n\nПростирадло: 220см х 220 см\nПідковдра: 215 см х 180 см\nНаволочки (2шт): 70 см х 70 см',
        deliveryInfo: 'Нова Пошта 1-3 дні по Україні.',
        returnsInfo: 'Обмін або повернення протягом 14 днів.'
      },
      variants: [
        expect.objectContaining({
          id: 'gid://shopify/ProductVariant/77',
          sku: 'SLM-TWL-BE-70140'
        })
      ]
    })

    expect(shopifyFetchMock).toHaveBeenCalledWith({
      query: expect.stringContaining('characteristicsMetafield'),
      variables: {
        handle: 'cotton-towel'
      }
    })
  })
})
