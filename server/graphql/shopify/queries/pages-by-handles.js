export const PAGES_BY_HANDLES_QUERY = `query PagesByHandles {
  pages(first: 50) {
    nodes {
      id
      title
      handle
      body
    }
  }
}`
