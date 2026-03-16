export const HOME_CATEGORY_COLLECTION_QUERY = `query HomeCategoryCollection($handle: String!) {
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
    products(first: 100, sortKey: BEST_SELLING) {
      nodes {
        id
        featuredImage {
          url
          altText
          width
          height
        }
      }
    }
  }
}`
