const baseUrl = (process.argv[2] || process.env.DELIVERY_SMOKE_BASE_URL || '').trim()

if (!baseUrl) {
  console.error('Missing delivery smoke base URL. Pass it as an argument or set DELIVERY_SMOKE_BASE_URL.')
  process.exit(1)
}

const normalizeBaseUrl = (value) => value.replace(/\/+$/, '')

const fail = (message, payload) => {
  console.error(message)

  if (payload !== undefined) {
    console.error(JSON.stringify(payload, null, 2))
  }

  process.exit(1)
}

const requestJson = async (url) => {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/json'
    }
  })

  if (!response.ok) {
    fail(`Smoke request failed with HTTP ${response.status} for ${url}`)
  }

  return response.json()
}

const run = async () => {
  const root = normalizeBaseUrl(baseUrl)
  const citiesUrl = `${root}/api/delivery/nova-poshta/cities?query=${encodeURIComponent('Київ')}`
  const citiesResponse = await requestJson(citiesUrl)

  if (!Array.isArray(citiesResponse?.options) || !citiesResponse.options.length) {
    fail('Nova Poshta city smoke check returned no options.', citiesResponse)
  }

  const cityRef = citiesResponse.options[0]?.ref

  if (!cityRef) {
    fail('Nova Poshta city smoke check returned options without a city ref.', citiesResponse)
  }

  const warehousesUrl = `${root}/api/delivery/nova-poshta/warehouses?cityRef=${encodeURIComponent(cityRef)}`
  const warehousesResponse = await requestJson(warehousesUrl)

  if (!Array.isArray(warehousesResponse?.options) || !warehousesResponse.options.length) {
    fail('Nova Poshta warehouse smoke check returned no options.', warehousesResponse)
  }

  console.log(`Delivery smoke check passed for ${root}`)
  console.log(JSON.stringify({
    city: citiesResponse.options[0],
    warehouse: warehousesResponse.options[0]
  }, null, 2))
}

await run()
