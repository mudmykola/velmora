import { searchNovaPoshtaWarehouses } from '../../../services/delivery/nova-poshta'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)

  try {
    const options = await searchNovaPoshtaWarehouses({
      cityRef: typeof query.cityRef === 'string' ? query.cityRef : '',
      query: typeof query.query === 'string' ? query.query : '',
      limit: 15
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
