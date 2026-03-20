import { searchUkrposhtaOffices } from '../../../services/delivery/ukrposhta'

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  const query = getQuery(event)

  try {
    const options = await searchUkrposhtaOffices({
      bearerToken: runtimeConfig.ukrposhtaBearerToken,
      cityId: typeof query.cityId === 'string' ? query.cityId : '',
      regionId: typeof query.regionId === 'string' ? query.regionId : '',
      districtId: typeof query.districtId === 'string' ? query.districtId : '',
      postcode: typeof query.postcode === 'string' ? query.postcode : '',
      query: typeof query.query === 'string' ? query.query : '',
      limit: 15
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
