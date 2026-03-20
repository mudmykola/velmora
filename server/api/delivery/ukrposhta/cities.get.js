import { searchUkrposhtaCities } from '../../../services/delivery/ukrposhta'

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  const query = getQuery(event)

  try {
    const options = await searchUkrposhtaCities({
      bearerToken: runtimeConfig.ukrposhtaBearerToken,
      query: typeof query.query === 'string' ? query.query : '',
      limit: 10
    })

    return {
      options,
      isConfigured: Boolean(runtimeConfig.ukrposhtaBearerToken),
      error: ''
    }
  } catch (error) {
    return {
      options: [],
      isConfigured: Boolean(runtimeConfig.ukrposhtaBearerToken),
      error: error?.statusMessage || 'Ukrposhta request failed'
    }
  }
})
