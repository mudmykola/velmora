import { searchNovaPoshtaCities } from '../../../services/delivery/nova-poshta'

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  const query = getQuery(event)

  try {
    const options = await searchNovaPoshtaCities({
      apiKey: runtimeConfig.novaPoshtaApiKey || process.env.NUXT_NOVA_POSHTA_API_KEY || process.env.NOVA_POSHTA_API_KEY || '',
      query: typeof query.query === 'string' ? query.query : '',
      limit: 10
    })

    return {
      options,
      isConfigured: true,
      error: ''
    }
  } catch (error) {
    return {
      options: [],
      isConfigured: true,
      error: error?.statusMessage || error?.message || 'Nova Poshta request failed'
    }
  }
})
