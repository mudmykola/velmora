const NOVA_POST_DICTIONARY_VERSIONS_URL = 'https://api-cdn.novapost.com/dictionary/divisions/mobile/full/uk/versions.json'
const NOVA_POST_API_BASE_URL = 'https://api.novapost.com/v.1.0'
const NOVA_POST_DICTIONARY_CACHE_TTL = 1000 * 60 * 30
const NOVA_POST_TOKEN_CACHE_TTL = 1000 * 60 * 55

let novaPostDictionaryPromise = null
let novaPostDictionaryExpiresAt = 0
let novaPostTokenPromise = null
let novaPostTokenExpiresAt = 0

const normalizeText = (value) => String(value || '').trim()
const normalizeQuery = (value) => normalizeText(value).toLowerCase()

const scoreByQuery = (value, query) => {
  const normalizedValue = normalizeQuery(value)

  if (normalizedValue === query) {
    return 3
  }

  if (normalizedValue.startsWith(query)) {
    return 2
  }

  if (normalizedValue.includes(query)) {
    return 1
  }

  return 0
}

const requestNovaPostToken = async (apiKey) => {
  const normalizedApiKey = normalizeText(apiKey)

  if (!normalizedApiKey) {
    return ''
  }

  const now = Date.now()

  if (novaPostTokenPromise && now < novaPostTokenExpiresAt) {
    return novaPostTokenPromise
  }

  novaPostTokenExpiresAt = now + NOVA_POST_TOKEN_CACHE_TTL
  novaPostTokenPromise = (async () => {
    const response = await fetch(
      `${NOVA_POST_API_BASE_URL}/clients/authorization?apiKey=${encodeURIComponent(normalizedApiKey)}`,
      {
        headers: {
          Accept: 'application/json'
        }
      }
    )
    const data = await response.json()
    const jwt = normalizeText(data?.jwt)

    if (!jwt) {
      throw createError({
        statusCode: 502,
        statusMessage: normalizeText(data?.errors?.errorMessage) || 'Nova Poshta authorization failed'
      })
    }

    return jwt
  })()

  return novaPostTokenPromise
}

const requestNovaPostDivisions = async ({ apiKey, name, limit = 100 } = {}) => {
  const jwt = await requestNovaPostToken(apiKey)
  const params = new URLSearchParams()

  params.append('countryCodes[]', 'UA')
  params.append('limit', String(limit))

  if (normalizeText(name)) {
    params.append('name', `*${normalizeText(name)}*`)
  }

  const response = await fetch(`${NOVA_POST_API_BASE_URL}/divisions?${params.toString()}`, {
    headers: {
      Accept: 'application/json',
      Authorization: jwt
    }
  })
  const data = await response.json()

  if (data?.errors?.errorMessage) {
    throw createError({
      statusCode: 502,
      statusMessage: data.errors.errorMessage
    })
  }

  return Array.isArray(data?.items) ? data.items : []
}

export const parseNovaPostDictionaryBuffer = async (arrayBuffer) => {
  const bytes = new Uint8Array(arrayBuffer)
  const isGzip = bytes[0] === 0x1f && bytes[1] === 0x8b

  if (!isGzip) {
    return JSON.parse(new TextDecoder().decode(bytes))
  }

  const compressedResponse = new Response(arrayBuffer)
  const decompressedStream = compressedResponse.body.pipeThrough(new DecompressionStream('gzip'))
  return JSON.parse(await new Response(decompressedStream).text())
}

const getNovaPostDictionary = async () => {
  const now = Date.now()

  if (novaPostDictionaryPromise && now < novaPostDictionaryExpiresAt) {
    return novaPostDictionaryPromise
  }

  novaPostDictionaryExpiresAt = now + NOVA_POST_DICTIONARY_CACHE_TTL
  novaPostDictionaryPromise = (async () => {
    // Nova Post's legacy v2 JSON API no longer fits the current account keys consistently.
    // For checkout city/branch selectors we rely on the official divisions dictionary feed,
    // which gives us stable settlement and pickup-point data for Ukraine.
    const versionsResponse = await fetch(NOVA_POST_DICTIONARY_VERSIONS_URL, {
      headers: {
        Accept: 'application/json'
      }
    })
    const versions = await versionsResponse.json()
    const baseUrl = versions?.base_version?.url

    if (!baseUrl) {
      return []
    }

    const dictionaryResponse = await fetch(baseUrl, {
      headers: {
        Accept: 'application/json'
      }
    })
    const dictionaryBuffer = await dictionaryResponse.arrayBuffer()
    const dictionary = await parseNovaPostDictionaryBuffer(dictionaryBuffer)
    const items = Array.isArray(dictionary?.items) ? dictionary.items : []

    return items.filter((item) => normalizeText(item?.countryCode) === 'UA')
  })()

  return novaPostDictionaryPromise
}

export const normalizeNovaPoshtaCityOption = (item) => {
  const settlementId = normalizeText(item?.settlement?.id)
  const settlementName = normalizeText(item?.settlement?.name || item?.addressParts?.city)
  const region = normalizeText(item?.settlement?.region?.name || item?.region?.name)
  const area = normalizeText(item?.settlement?.region?.parent?.name || item?.parent?.name)

  if (!settlementId || !settlementName) {
    return null
  }

  return {
    id: settlementId,
    ref: settlementId,
    label: settlementName,
    subtitle: [area, region].filter(Boolean).join(', ')
  }
}

export const normalizeNovaPoshtaWarehouseOption = (item) => {
  const ref = normalizeText(item?.externalId || item?.id)
  const label = normalizeText(item?.name || item?.shortName)
  const subtitle = [normalizeText(item?.addressParts?.city || item?.settlement?.name), normalizeText(item?.address || item?.displayAddress)]
    .filter(Boolean)
    .join(' · ')

  if (!ref || !label) {
    return null
  }

  return {
    id: ref,
    ref,
    label,
    subtitle
  }
}

const searchNovaPoshtaCitiesFromApi = async ({ apiKey, query, limit = 10 } = {}) => {
  const searchQuery = normalizeQuery(query)

  if (searchQuery.length < 2) {
    return []
  }

  const items = await requestNovaPostDivisions({
    apiKey,
    name: query,
    limit: 120
  })
  const settlements = new Map()

  items.forEach((item) => {
    const option = normalizeNovaPoshtaCityOption(item)

    if (!option) {
      return
    }

    const score = scoreByQuery(option.label, searchQuery)

    if (!score) {
      return
    }

    const current = settlements.get(option.id)

    if (!current || score > current.score) {
      settlements.set(option.id, {
        ...option,
        score
      })
    }
  })

  return Array.from(settlements.values())
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score
      }

      return left.label.localeCompare(right.label, 'uk')
    })
    .slice(0, limit)
    .map(({ score, ...option }) => option)
}

const searchNovaPoshtaCitiesFromDictionary = async ({ query, limit = 10 } = {}) => {
  const searchQuery = normalizeQuery(query)

  if (searchQuery.length < 2) {
    return []
  }

  const items = await getNovaPostDictionary()
  const settlements = new Map()

  items.forEach((item) => {
    const option = normalizeNovaPoshtaCityOption(item)

    if (!option) {
      return
    }

    const score = Math.max(
      scoreByQuery(option.label, searchQuery),
      scoreByQuery(item?.addressParts?.city, searchQuery)
    )

    if (!score) {
      return
    }

    const current = settlements.get(option.id)

    if (!current || score > current.score) {
      settlements.set(option.id, {
        ...option,
        score
      })
    }
  })

  return Array.from(settlements.values())
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score
      }

      return left.label.localeCompare(right.label, 'uk')
    })
    .slice(0, limit)
    .map(({ score, ...option }) => option)
}

const searchNovaPoshtaWarehousesFromApi = async ({ apiKey, cityRef, cityName, query, limit = 15 } = {}) => {
  const normalizedCityRef = normalizeText(cityRef)

  if (!normalizedCityRef || !normalizeText(cityName)) {
    return []
  }

  const items = await requestNovaPostDivisions({
    apiKey,
    name: cityName,
    limit: 200
  })
  const searchQuery = normalizeQuery(query)

  return items
    .filter((item) => normalizeText(item?.settlement?.id) === normalizedCityRef)
    .filter((item) => {
      if (!searchQuery) {
        return true
      }

      const haystack = [
        item?.name,
        item?.shortName,
        item?.address,
        item?.displayAddress,
        item?.settlement?.name
      ]
        .map(normalizeQuery)
        .join(' ')

      return haystack.includes(searchQuery)
    })
    .map(normalizeNovaPoshtaWarehouseOption)
    .filter(Boolean)
    .slice(0, limit)
}

const searchNovaPoshtaWarehousesFromDictionary = async ({ cityRef, query, limit = 15 } = {}) => {
  const normalizedCityRef = normalizeText(cityRef)
  const searchQuery = normalizeQuery(query)

  if (!normalizedCityRef) {
    return []
  }

  const items = await getNovaPostDictionary()

  return items
    .filter((item) => normalizeText(item?.settlement?.id) === normalizedCityRef)
    .filter((item) => {
      if (!searchQuery) {
        return true
      }

      const haystack = [
        item?.name,
        item?.shortName,
        item?.address,
        item?.displayAddress,
        item?.addressParts?.street,
        item?.addressParts?.building
      ]
        .map(normalizeQuery)
        .join(' ')

      return haystack.includes(searchQuery)
    })
    .map(normalizeNovaPoshtaWarehouseOption)
    .filter(Boolean)
    .slice(0, limit)
}

export const searchNovaPoshtaCities = async ({ apiKey, query, limit = 10 } = {}) => {
  if (normalizeText(apiKey)) {
    return searchNovaPoshtaCitiesFromApi({ apiKey, query, limit })
  }

  return searchNovaPoshtaCitiesFromDictionary({ query, limit })
}

export const searchNovaPoshtaWarehouses = async ({ apiKey, cityRef, cityName, query, limit = 15 } = {}) => {
  if (normalizeText(apiKey)) {
    return searchNovaPoshtaWarehousesFromApi({
      apiKey,
      cityRef,
      cityName,
      query,
      limit
    })
  }

  return searchNovaPoshtaWarehousesFromDictionary({ cityRef, query, limit })
}
