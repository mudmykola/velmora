export const PAGES_BY_HANDLES_QUERY = `query PagesByHandles($deliveryHandle: String, $returnsHandle: String) {
  deliveryPage: page(handle: $deliveryHandle) {
    id
    title
    body
  }
  returnsPage: page(handle: $returnsHandle) {
    id
    title
    body
  }
}`
