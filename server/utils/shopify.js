export const shopifyFetch = async ({ query, variables = {} }) => {
  const config = useRuntimeConfig()
  const domain = config.public.shopifyStoreDomain
  const token = config.shopifyStorefrontToken
  const apiVersion = config.shopifyApiVersion

  if (!domain || !token) {
    return null
  }

  const response = await $fetch(`https://${domain}/api/${apiVersion}/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token
    },
    body: {
      query,
      variables
    }
  })

  if (response.errors?.length) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Shopify Storefront API request failed',
      data: response.errors
    })
  }

  return response.data
}
