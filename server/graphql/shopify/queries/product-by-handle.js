export const PRODUCT_BY_HANDLE_QUERY = `query ProductByHandle($handle: String!) {
  product(handle: $handle) {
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
    images(first: 12) {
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
    variants(first: 50) {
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
    collections(first: 4) {
      nodes {
        id
        handle
        title
      }
    }
    characteristicsMetafield: metafield(namespace: "custom", key: "characteristics") {
      value
      references(first: 40) {
        nodes {
          ... on Metaobject {
            id
            fields {
              key
              value
            }
          }
        }
      }
    }
    specsMetafield: metafield(namespace: "custom", key: "specs") {
      value
      references(first: 40) {
        nodes {
          ... on Metaobject {
            id
            fields {
              key
              value
            }
          }
        }
      }
    }
    materialsCareMetafield: metafield(namespace: "custom", key: "materials_care") {
      value
    }
    setIncludesMetafield: metafield(namespace: "custom", key: "set_includes") {
      value
      references(first: 40) {
        nodes {
          ... on Metaobject {
            id
            fields {
              key
              value
            }
          }
        }
      }
    }
    deliveryInfoMetafield: metafield(namespace: "custom", key: "delivery_info") {
      value
    }
    returnsInfoMetafield: metafield(namespace: "custom", key: "returns_info") {
      value
    }
  }
}`
