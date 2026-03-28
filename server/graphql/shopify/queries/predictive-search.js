export const PREDICTIVE_SEARCH_QUERY = `query PredictiveSearch(
  $query: String!,
  $limit: Int!,
  $types: [PredictiveSearchType!],
  $searchableFields: [SearchableField!]
) {
  predictiveSearch(
    query: $query,
    limit: $limit,
    types: $types,
    searchableFields: $searchableFields
  ) {
    queries {
      text
    }
    products {
      id
      title
      handle
      featuredImage {
        url
        altText
        width
        height
      }
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
    }
    collections {
      id
      title
      handle
      image {
        url
        altText
        width
        height
      }
    }
    pages {
      id
      title
      handle
    }
  }
}`
