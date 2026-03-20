const UKRPOSHTA_API_URL = 'https://www.ukrposhta.ua/address-classifier-ws'

const createDeliveryServiceError = (statusMessage, statusCode = 502) => {
  const error = new Error(statusMessage)
  error.statusCode = statusCode
  error.statusMessage = statusMessage
  return error
}

const ensureArray = (value) => {
  if (Array.isArray(value)) {
    return value
  }

  if (value) {
    return [value]
  }

  return []
}

export const normalizeUkrposhtaCityOption = (item) => {
  const cityId = String(item?.CITY_ID || '').trim()
  const regionId = String(item?.REGION_ID || '').trim()
  const districtId = String(item?.DISTRICT_ID || '').trim()
  const city = String(item?.CITY_UA || '').trim()
  const cityType = String(item?.SHORTCITYTYPE_UA || item?.CITYTYPE_UA || '').trim()
  const region = String(item?.REGION_UA || '').trim()

  if (!cityId || !regionId || !city) {
    return null
  }

  return {
    id: cityId,
    cityId,
    regionId,
    districtId,
    label: cityType ? `${cityType} ${city}` : city,
    subtitle: region
  }
}

export const normalizeUkrposhtaOfficeOption = (item) => {
  const id = String(item?.ID || '').trim()
  const label = String(item?.PO_SHORT || item?.PO_LONG || '').trim()
  const postcode = String(item?.POSTINDEX || item?.POSTCODE || '').trim()
  const address = String(item?.ADDRESS || '').trim()

  if (!id || !label) {
    return null
  }

  return {
    id,
    postcode,
    label,
    subtitle: [postcode, address].filter(Boolean).join(' · ')
  }
}

const fetchUkrposhta = async ({ bearerToken, endpoint, query = {} }) => {
  const searchParams = new URLSearchParams()

  Object.entries(query).forEach(([key, value]) => {
    const normalizedValue = String(value ?? '').trim()

    if (normalizedValue) {
      searchParams.set(key, normalizedValue)
    }
  })

  const url = `${UKRPOSHTA_API_URL}/${endpoint}?${searchParams.toString()}`
  const response = await $fetch(url, {
    headers: {
      ...(bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {}),
      Accept: 'application/json'
    }
  })

  if (response?.fault) {
    throw createDeliveryServiceError(response.fault.message || response.fault.description || 'Ukrposhta request failed')
  }

  return ensureArray(response?.Entries?.Entry)
}

export const searchUkrposhtaCities = async ({ bearerToken, query, limit = 10 } = {}) => {
  const searchQuery = String(query || '').trim()

  if (!bearerToken || searchQuery.length < 2) {
    return []
  }

  const entries = await fetchUkrposhta({
    bearerToken,
    endpoint: 'get_city_by_region_id_and_district_id_and_city_ua',
    query: {
      city_ua: searchQuery
    }
  })

  return entries
    .map(normalizeUkrposhtaCityOption)
    .filter(Boolean)
    .slice(0, limit)
}

export const searchUkrposhtaOfficesByPostcode = async ({ bearerToken, postcode, limit = 15 } = {}) => {
  const normalizedPostcode = String(postcode || '').trim()

  if (normalizedPostcode.length < 5) {
    return []
  }

  const entries = await fetchUkrposhta({
    bearerToken,
    endpoint: 'get_postoffices_by_postindex',
    query: {
      pc: normalizedPostcode
    }
  })

  return entries
    .map(normalizeUkrposhtaOfficeOption)
    .filter(Boolean)
    .slice(0, limit)
}

export const searchUkrposhtaOffices = async ({
  bearerToken,
  cityId,
  regionId,
  districtId,
  postcode,
  query,
  limit = 15
} = {}) => {
  const normalizedPostcode = String(postcode || '').trim()
  const normalizedCityId = String(cityId || '').trim()
  const normalizedRegionId = String(regionId || '').trim()
  const searchQuery = String(query || '').trim().toLowerCase()

  if (normalizedPostcode.length >= 5) {
    const offices = await searchUkrposhtaOfficesByPostcode({
      bearerToken,
      postcode: normalizedPostcode,
      limit
    })

    return offices.filter((item) => {
      if (!searchQuery) {
        return true
      }

      return `${item.label} ${item.subtitle}`.toLowerCase().includes(searchQuery)
    })
  }

  if (!bearerToken || !normalizedCityId || !normalizedRegionId) {
    return []
  }

  const entries = await fetchUkrposhta({
    bearerToken,
    endpoint: 'get_postoffices_by_city_id',
    query: {
      city_id: normalizedCityId,
      district_id: districtId,
      region_id: normalizedRegionId
    }
  })

  return entries
    .map(normalizeUkrposhtaOfficeOption)
    .filter(Boolean)
    .filter((item) => {
      if (!searchQuery) {
        return true
      }

      return `${item.label} ${item.subtitle}`.toLowerCase().includes(searchQuery)
    })
    .slice(0, limit)
}
