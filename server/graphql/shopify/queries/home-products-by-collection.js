export const HOME_PRODUCTS_BY_COLLECTION_QUERY = `query HomeProductsByCollection($handle: String!, $first: Int!) {
  collection(handle: $handle) {
    id
    handle
    title
    products(first: $first, sortKey: BEST_SELLING) {
      nodes {
        id
        handle
        title
        tags
        availableForSale
        featuredImage {
          url
          altText
          width
          height
        }
        images(first: 2) {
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
