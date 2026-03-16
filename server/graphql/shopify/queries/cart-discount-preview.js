export const CART_DISCOUNT_PREVIEW_MUTATION = `mutation CartDiscountPreview($lines: [CartLineInput!], $discountCodes: [String!]) {
  cartCreate(input: { lines: $lines, discountCodes: $discountCodes }) {
    cart {
      id
      discountCodes {
        code
        applicable
      }
      cost {
        subtotalAmount {
          amount
          currencyCode
        }
        totalAmount {
          amount
          currencyCode
        }
      }
    }
    userErrors {
      field
      message
    }
  }
}`
