const NOVA_POST_DICTIONARY_VERSIONS_URL = 'https://api-cdn.novapost.com/dictionary/divisions/mobile/full/uk/versions.json'
const NOVA_POST_API_BASE_URL = 'https://api.novapost.com/v.1.0'
const NOVA_POST_DICTIONARY_CACHE_TTL = 1000 * 60 * 30
const NOVA_POST_TOKEN_CACHE_TTL = 1000 * 60 * 55
const NOVA_POST_DIVISIONS_LIMIT = 100

let novaPostDictionaryPromise = null
let novaPostDictionaryExpiresAt = 0
let novaPostTokenPromise = null
let novaPostTokenExpiresAt = 0

const normalizeText = (value) => String(value || '').trim()
const normalizeQuery = (value) => normalizeText(value).toLowerCase()
const hasCyrillic = (value) => /[А-Яа-яІіЇїЄєҐґ]/.test(String(value || ''))
const cleanSettlementLabel = (value) => {
  const normalized = normalizeText(value)
  return normalized.replace(/^(місто|село|селище|смт|city|village|town)\s+/i, '')
}
const uppercaseFirst = (value) => {
  const normalized = normalizeText(value)

  if (!normalized) {
    return ''
  }

  return normalized.charAt(0).toUpperCase() + normalized.slice(1)
}

const normalizeSettlementSearchName = (value) => normalizeQuery(cleanSettlementLabel(value))
const extractNovaPostErrorMessage = (payload) => {
  const errors = payload?.errors

  if (!errors) {
    return ''
  }

  if (typeof errors === 'string') {
    return normalizeText(errors)
  }

  if (Array.isArray(errors)) {
    return errors.map(normalizeText).filter(Boolean).join(', ')
  }

  if (typeof errors === 'object') {
    const objectValues = Object.values(errors)
      .map((value) => {
        if (Array.isArray(value)) {
          return value.map(normalizeText).filter(Boolean).join(', ')
        }

        return normalizeText(value)
      })
      .filter(Boolean)

    return objectValues.join(', ')
  }

  return ''
}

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

    const errorMessage = extractNovaPostErrorMessage(data)

    if (!jwt) {
      throw createError({
        statusCode: 502,
        statusMessage: errorMessage || 'Nova Poshta authorization failed'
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

  const errorMessage = extractNovaPostErrorMessage(data)

  if (errorMessage) {
    throw createError({
      statusCode: 502,
      statusMessage: errorMessage
    })
  }

  return Array.isArray(data?.items) ? data.items : []
}

const requestNovaPostSettlements = async ({ apiKey, name, limit = 50 } = {}) => {
  const jwt = await requestNovaPostToken(apiKey)
  const params = new URLSearchParams()

  params.append('countryCodes[]', 'UA')
  params.append('limit', String(limit))

  if (normalizeText(name)) {
    params.append('name', `*${normalizeText(name)}*`)
  }

  const response = await fetch(`${NOVA_POST_API_BASE_URL}/settlements?${params.toString()}`, {
    headers: {
      Accept: 'application/json',
      Authorization: jwt
    }
  })
  const data = await response.json()

  const errorMessage = extractNovaPostErrorMessage(data)

  if (errorMessage) {
    throw createError({
      statusCode: 502,
      statusMessage: errorMessage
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
  const settlementId = normalizeText(item?.settlement?.id || item?.id)
  const alternativeNames = Array.isArray(item?.alternativeNames)
    ? item.alternativeNames.map(normalizeText).filter(Boolean)
    : []
  const localizedAlternativeName = alternativeNames.find((name) => hasCyrillic(name))
  const settlementName = uppercaseFirst(
    cleanSettlementLabel(localizedAlternativeName || item?.settlement?.name || item?.name || item?.addressParts?.city)
  )
  const region = normalizeText(item?.settlement?.region?.name || item?.region?.name)
  const area = normalizeText(item?.settlement?.region?.parent?.name || item?.region?.parent?.name || item?.parent?.name)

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

  const items = await requestNovaPostSettlements({
    apiKey,
    name: query,
    limit: 80
  })
  const settlements = new Map()

  items.forEach((item) => {
    const option = normalizeNovaPoshtaCityOption(item)
    const searchText = Array.isArray(item?.alternativeNames)
      ? item.alternativeNames.map(normalizeText).join(' ')
      : ''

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
    const searchText = Array.isArray(item?.alternativeNames)
      ? item.alternativeNames.map(normalizeText).join(' ')
      : ''

    if (!option) {
      return
    }

    const score = Math.max(
      scoreByQuery(option.label, searchQuery),
      scoreByQuery(searchText, searchQuery),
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
  const requestedCityName = normalizeSettlementSearchName(cityName)
  const searchQuery = normalizeQuery(query)

  if (!normalizedCityRef && !requestedCityName) {
    return []
  }

  const jwt = await requestNovaPostToken(apiKey)
  const collected = []
  const seenDivisionIds = new Set()

  const requestDivisions = async (params) => {
    const response = await fetch(`${NOVA_POST_API_BASE_URL}/divisions?${params.toString()}`, {
      headers: {
        Accept: 'application/json',
        Authorization: jwt
      }
    })
    const data = await response.json()

    const errorMessage = extractNovaPostErrorMessage(data)

    if (response.ok === false || errorMessage) {
      throw createError({
        statusCode: response.status || 502,
        statusMessage: errorMessage || 'Nova Poshta divisions request failed'
      })
    }

    const items = Array.isArray(data?.items) ? data.items : []

    items.forEach((item) => {
      const id = normalizeText(item?.id || item?.externalId)

      if (!id || seenDivisionIds.has(id)) {
        return
      }

      seenDivisionIds.add(id)
      collected.push(item)
    })
  }

  if (normalizedCityRef) {
    if (searchQuery) {
      const paramsByQuery = new URLSearchParams()
      paramsByQuery.append('countryCodes[]', 'UA')
      paramsByQuery.append('limit', String(NOVA_POST_DIVISIONS_LIMIT))
      paramsByQuery.append('settlementIds[]', normalizedCityRef)
      paramsByQuery.append('name', `*${normalizeText(query)}*`)
      await requestDivisions(paramsByQuery)
    }

    if (!searchQuery || !collected.length) {
      const params = new URLSearchParams()
      params.append('countryCodes[]', 'UA')
      params.append('limit', String(NOVA_POST_DIVISIONS_LIMIT))
      params.append('settlementIds[]', normalizedCityRef)
      await requestDivisions(params)
    }
  }

  if (!collected.length && requestedCityName) {
    const paramsByName = new URLSearchParams()
    paramsByName.append('countryCodes[]', 'UA')
    paramsByName.append('limit', String(NOVA_POST_DIVISIONS_LIMIT))
    paramsByName.append('name', `*${requestedCityName}*`)
    await requestDivisions(paramsByName)
  }

  const items = collected

  return items
    .filter((item) => {
      if (!normalizedCityRef && !requestedCityName) {
        return true
      }

      const settlementId = normalizeText(item?.settlement?.id)
      const settlementName = normalizeSettlementSearchName(item?.settlement?.name || item?.fullAddress?.settlement)

      if (normalizedCityRef && settlementId === normalizedCityRef) {
        return true
      }

      if (requestedCityName && settlementName.includes(requestedCityName)) {
        return true
      }

      return false
    })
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

const searchNovaPoshtaWarehousesFromDictionary = async ({ cityRef, cityName, query, limit = 15 } = {}) => {
  const normalizedCityRef = normalizeText(cityRef)
  const requestedCityName = normalizeSettlementSearchName(cityName)
  const searchQuery = normalizeQuery(query)

  if (!normalizedCityRef && !requestedCityName) {
    return []
  }

  const items = await getNovaPostDictionary()

  return items
    .filter((item) => {
      const settlementId = normalizeText(item?.settlement?.id)
      const settlementName = normalizeSettlementSearchName(
        item?.settlement?.name || item?.addressParts?.city || item?.fullAddress?.settlement
      )

      if (normalizedCityRef && settlementId === normalizedCityRef) {
        return true
      }

      if (requestedCityName && settlementName.includes(requestedCityName)) {
        return true
      }

      return false
    })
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
    const apiOptions = await searchNovaPoshtaCitiesFromApi({ apiKey, query, limit })

    if (apiOptions.length) {
      return apiOptions
    }
  }

  return searchNovaPoshtaCitiesFromDictionary({ query, limit })
}

export const searchNovaPoshtaWarehouses = async ({ apiKey, cityRef, cityName, query, limit = 15 } = {}) => {
  if (normalizeText(apiKey)) {
    const apiOptions = await searchNovaPoshtaWarehousesFromApi({
      apiKey,
      cityRef,
      cityName,
      query,
      limit
    })

    if (apiOptions.length) {
      return apiOptions
    }
  }

  return searchNovaPoshtaWarehousesFromDictionary({ cityRef, cityName, query, limit })
}
