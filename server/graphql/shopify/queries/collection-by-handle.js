export const COLLECTION_BY_HANDLE_QUERY = `query CollectionByHandle($handle: String!, $first: Int!) {
  collection(handle: $handle) {
    id
    handle
    title
    description
    image {
      url
      altText
      width
      height
    }
    seo {
      title
      description
    }
    products(first: $first, sortKey: BEST_SELLING) {
      nodes {
        id
        handle
        title
        description
        descriptionHtml
        vendor
        productType
        tags
        availableForSale
        featuredImage {
          url
          altText
          width
          height
        }
        images(first: 4) {
          nodes {
            url
            altText
            width
            height
          }
        }
        options {
          name
          values
          optionValues {
            name
            swatch {
              color
            }
          }
        }
        seo {
          title
          description
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        compareAtPriceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        variants(first: 20) {
          nodes {
            id
            title
            sku
            availableForSale
            image {
              url
              altText
              width
              height
            }
            selectedOptions {
              name
              value
            }
            price {
              amount
              currencyCode
            }
            compareAtPrice {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
}`
