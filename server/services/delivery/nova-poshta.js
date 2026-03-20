const NOVA_POST_DICTIONARY_VERSIONS_URL = 'https://api-cdn.novapost.com/dictionary/divisions/mobile/full/uk/versions.json'
const NOVA_POST_DICTIONARY_CACHE_TTL = 1000 * 60 * 30

let novaPostDictionaryPromise = null
let novaPostDictionaryExpiresAt = 0

const normalizeText = (value) => String(value || '').trim()
const normalizeQuery = (value) => normalizeText(value).toLowerCase()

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

export const normalizeNovaPoshtaCityOption = (item) => {
  const settlementId = normalizeText(item?.settlement?.id)
  const label = normalizeText(item?.settlement?.name || item?.addressParts?.city)
  const region = normalizeText(item?.region?.name)
  const area = normalizeText(item?.parent?.name)

  if (!settlementId || !label) {
    return null
  }

  return {
    id: settlementId,
    ref: settlementId,
    label,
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

export const searchNovaPoshtaCities = async ({ query, limit = 10 } = {}) => {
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

export const searchNovaPoshtaWarehouses = async ({ cityRef, query, limit = 15 } = {}) => {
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
