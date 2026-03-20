import { beforeEach, describe, expect, it, vi } from 'vitest'

const fetchMock = vi.fn()
const nativeFetchMock = vi.fn()

vi.stubGlobal('$fetch', fetchMock)
vi.stubGlobal('fetch', nativeFetchMock)

const toGzipArrayBuffer = async (value) => {
  const { gzipSync } = await import('node:zlib')
  const compressed = gzipSync(Buffer.from(JSON.stringify(value)))
  return compressed.buffer.slice(compressed.byteOffset, compressed.byteOffset + compressed.byteLength)
}

describe('delivery services', () => {
  beforeEach(() => {
    vi.resetModules()
    fetchMock.mockReset()
    nativeFetchMock.mockReset()
  })

  it('normalizes Nova Poshta city and warehouse options', async () => {
    const {
      normalizeNovaPoshtaCityOption,
      normalizeNovaPoshtaWarehouseOption
    } = await import('../../server/services/delivery/nova-poshta.js')

    expect(normalizeNovaPoshtaCityOption({
      settlement: {
        id: 29713,
        name: 'Київ'
      },
      region: {
        name: 'Київ'
      },
      parent: {
        name: 'Київська область'
      },
      addressParts: {
        city: 'Київ'
      }
    })).toEqual({
      id: '29713',
      ref: '29713',
      label: 'Київ',
      subtitle: 'Київська область, Київ'
    })

    expect(normalizeNovaPoshtaWarehouseOption({
      externalId: 'warehouse-ref',
      name: 'Відділення №1: вул. Хрещатик, 22',
      settlement: {
        name: 'Київ'
      },
      address: '01001, Україна, Київ, вул. Хрещатик, 22'
    })).toEqual({
      id: 'warehouse-ref',
      ref: 'warehouse-ref',
      label: 'Відділення №1: вул. Хрещатик, 22',
      subtitle: 'Київ · 01001, Україна, Київ, вул. Хрещатик, 22'
    })
  })

  it('requests Nova Poshta city and warehouse search through the official dictionary feed', async () => {
    const dictionary = {
      items: [
        {
          id: 1,
          externalId: 'warehouse-ref-1',
          name: 'Відділення №1: вул. Хрещатик, 22',
          countryCode: 'UA',
          settlement: {
            id: 29713,
            name: 'Київ'
          },
          region: {
            name: 'Київ'
          },
          parent: {
            name: 'Київська область'
          },
          address: '01001, Україна, Київ, вул. Хрещатик, 22',
          addressParts: {
            city: 'Київ',
            street: 'Хрещатик',
            building: '22'
          }
        },
        {
          id: 2,
          externalId: 'warehouse-ref-2',
          name: 'Відділення №2: вул. Саксаганського, 10',
          countryCode: 'UA',
          settlement: {
            id: 29713,
            name: 'Київ'
          },
          region: {
            name: 'Київ'
          },
          parent: {
            name: 'Київська область'
          },
          address: '01032, Україна, Київ, вул. Саксаганського, 10',
          addressParts: {
            city: 'Київ',
            street: 'Саксаганського',
            building: '10'
          }
        }
      ]
    }

    nativeFetchMock
      .mockResolvedValueOnce({
        json: async () => ({
          base_version: {
            url: 'https://api-cdn.novapost.com/dictionary/divisions/mobile/full/uk/base.json.gz'
          }
        })
      })
      .mockResolvedValueOnce({
        arrayBuffer: async () => {
          const { gzipSync } = await import('node:zlib')
          const compressed = gzipSync(Buffer.from(JSON.stringify(dictionary)))
          return compressed.buffer.slice(compressed.byteOffset, compressed.byteOffset + compressed.byteLength)
        }
      })

    const {
      searchNovaPoshtaCities,
      searchNovaPoshtaWarehouses
    } = await import('../../server/services/delivery/nova-poshta.js')

    await expect(searchNovaPoshtaCities({
      query: 'Київ'
    })).resolves.toEqual([
      {
        id: '29713',
        ref: '29713',
        label: 'Київ',
        subtitle: 'Київська область, Київ'
      }
    ])

    await expect(searchNovaPoshtaWarehouses({
      cityRef: '29713',
      query: 'Саксаганського'
    })).resolves.toEqual([
      {
        id: 'warehouse-ref-2',
        ref: 'warehouse-ref-2',
        label: 'Відділення №2: вул. Саксаганського, 10',
        subtitle: 'Київ · 01032, Україна, Київ, вул. Саксаганського, 10'
      }
    ])

    expect(nativeFetchMock).toHaveBeenNthCalledWith(1, 'https://api-cdn.novapost.com/dictionary/divisions/mobile/full/uk/versions.json', {
      headers: {
        Accept: 'application/json'
      }
    })

    expect(nativeFetchMock).toHaveBeenNthCalledWith(2, 'https://api-cdn.novapost.com/dictionary/divisions/mobile/full/uk/base.json.gz', {
      headers: {
        Accept: 'application/json'
      }
    })
  })

  it('requests Nova Poshta city and warehouse search through settlements + divisions APIs when an API key is available', async () => {
    nativeFetchMock
      .mockResolvedValueOnce({
        json: async () => ({
          jwt: 'jwt-token'
        })
      })
      .mockResolvedValueOnce({
        json: async () => ({
          items: [
            {
              id: 29713,
              name: 'Київ',
              region: {
                name: 'Київ',
                parent: {
                  name: 'Київська область'
                }
              }
            }
          ]
        })
      })
      .mockResolvedValueOnce({
        json: async () => ({
          items: [
            {
              externalId: 'warehouse-ref-1',
              name: 'Відділення №1: вул. Хрещатик, 22',
              countryCode: 'UA',
              settlement: {
                id: 29713,
                name: 'Київ',
                region: {
                  name: 'Київ',
                  parent: {
                    name: 'Київська область'
                  }
                }
              },
              address: '01001, Україна, Київ, вул. Хрещатик, 22'
            }
          ]
        })
      })

    const {
      searchNovaPoshtaCities,
      searchNovaPoshtaWarehouses
    } = await import('../../server/services/delivery/nova-poshta.js')

    await expect(searchNovaPoshtaCities({
      apiKey: 'np-key',
      query: 'Київ'
    })).resolves.toEqual([
      {
        id: '29713',
        ref: '29713',
        label: 'Київ',
        subtitle: 'Київська область, Київ'
      }
    ])

    await expect(searchNovaPoshtaWarehouses({
      apiKey: 'np-key',
      cityRef: '29713',
      query: 'Хрещатик'
    })).resolves.toEqual([
      {
        id: 'warehouse-ref-1',
        ref: 'warehouse-ref-1',
        label: 'Відділення №1: вул. Хрещатик, 22',
        subtitle: 'Київ · 01001, Україна, Київ, вул. Хрещатик, 22'
      }
    ])

    expect(nativeFetchMock).toHaveBeenNthCalledWith(
      1,
      'https://api.novapost.com/v.1.0/clients/authorization?apiKey=np-key',
      {
        headers: {
          Accept: 'application/json'
        }
      }
    )

    expect(nativeFetchMock).toHaveBeenNthCalledWith(
      2,
      'https://api.novapost.com/v.1.0/settlements?countryCodes%5B%5D=UA&limit=80&name=*%D0%9A%D0%B8%D1%97%D0%B2*',
      {
        headers: {
          Accept: 'application/json',
          Authorization: 'jwt-token'
        }
      }
    )

    expect(nativeFetchMock).toHaveBeenNthCalledWith(
      3,
      'https://api.novapost.com/v.1.0/divisions?countryCodes%5B%5D=UA&limit=100&settlementIds%5B%5D=29713&name=*%D0%A5%D1%80%D0%B5%D1%89%D0%B0%D1%82%D0%B8%D0%BA*',
      {
        headers: {
          Accept: 'application/json',
          Authorization: 'jwt-token'
        }
      }
    )
  })

  it('falls back to Nova Poshta dictionary city lookup when API settlements are empty', async () => {
    const dictionary = {
      items: [
        {
          id: 133581,
          countryCode: 'UA',
          settlement: {
            id: 133581,
            name: 'city Khmelnytskyi',
            region: {
              name: 'Khmelnytska oblast',
              parent: null
            }
          },
          alternativeNames: ['місто хмельницький'],
          addressParts: {
            city: 'Хмельницький'
          }
        }
      ]
    }

    nativeFetchMock
      .mockResolvedValueOnce({
        json: async () => ({
          jwt: 'jwt-token'
        })
      })
      .mockResolvedValueOnce({
        json: async () => ({
          items: []
        })
      })
      .mockResolvedValueOnce({
        json: async () => ({
          base_version: {
            url: 'https://api-cdn.novapost.com/dictionary/divisions/mobile/full/uk/base.json.gz'
          }
        })
      })
      .mockResolvedValueOnce({
        arrayBuffer: async () => toGzipArrayBuffer(dictionary)
      })

    const { searchNovaPoshtaCities } = await import('../../server/services/delivery/nova-poshta.js')

    await expect(searchNovaPoshtaCities({
      apiKey: 'np-key',
      query: 'хмельницький'
    })).resolves.toEqual([
      {
        id: '133581',
        ref: '133581',
        label: 'Хмельницький',
        subtitle: 'Khmelnytska oblast'
      }
    ])

    expect(nativeFetchMock).toHaveBeenNthCalledWith(
      2,
      'https://api.novapost.com/v.1.0/settlements?countryCodes%5B%5D=UA&limit=80&name=*%D1%85%D0%BC%D0%B5%D0%BB%D1%8C%D0%BD%D0%B8%D1%86%D1%8C%D0%BA%D0%B8%D0%B9*',
      {
        headers: {
          Accept: 'application/json',
          Authorization: 'jwt-token'
        }
      }
    )
  })

  it('retries Nova Poshta warehouse lookup without name filter when query-filtered response is empty', async () => {
    nativeFetchMock
      .mockResolvedValueOnce({
        json: async () => ({
          jwt: 'jwt-token'
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          items: []
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          items: [
            {
              externalId: 'postomat-45801',
              name: 'Поштомат "Нова Пошта" №45801',
              settlement: {
                id: 133581,
                name: 'city Khmelnytskyi'
              },
              address: 'м. Хмельницький, просп. Миру, 102/1'
            }
          ]
        })
      })

    const { searchNovaPoshtaWarehouses } = await import('../../server/services/delivery/nova-poshta.js')

    await expect(searchNovaPoshtaWarehouses({
      apiKey: 'np-key',
      cityRef: '133581',
      cityName: 'Хмельницький',
      query: '45801'
    })).resolves.toEqual([
      {
        id: 'postomat-45801',
        ref: 'postomat-45801',
        label: 'Поштомат "Нова Пошта" №45801',
        subtitle: 'city Khmelnytskyi · м. Хмельницький, просп. Миру, 102/1'
      }
    ])

    const calledUrls = nativeFetchMock.mock.calls.map(([url]) => String(url))

    expect(calledUrls).toContain(
      'https://api.novapost.com/v.1.0/divisions?countryCodes%5B%5D=UA&limit=100&settlementIds%5B%5D=133581&name=*45801*'
    )
    expect(calledUrls).toContain(
      'https://api.novapost.com/v.1.0/divisions?countryCodes%5B%5D=UA&limit=100&settlementIds%5B%5D=133581'
    )
  })

  it('parses both gzipped and plain Nova Poshta dictionary payloads', async () => {
    const { parseNovaPostDictionaryBuffer } = await import('../../server/services/delivery/nova-poshta.js')
    const dictionary = {
      items: [
        {
          countryCode: 'UA',
          settlement: {
            id: 1,
            name: 'Київ'
          }
        }
      ]
    }

    const plainBuffer = Buffer.from(JSON.stringify(dictionary))
    const gzippedBuffer = Buffer.from(await toGzipArrayBuffer(dictionary))

    await expect(
      parseNovaPostDictionaryBuffer(
        plainBuffer.buffer.slice(plainBuffer.byteOffset, plainBuffer.byteOffset + plainBuffer.byteLength)
      )
    ).resolves.toEqual(dictionary)

    await expect(
      parseNovaPostDictionaryBuffer(
        gzippedBuffer.buffer.slice(gzippedBuffer.byteOffset, gzippedBuffer.byteOffset + gzippedBuffer.byteLength)
      )
    ).resolves.toEqual(dictionary)
  })

  it('normalizes Ukrposhta city and office options', async () => {
    const {
      normalizeUkrposhtaCityOption,
      normalizeUkrposhtaOfficeOption
    } = await import('../../server/services/delivery/ukrposhta.js')

    expect(normalizeUkrposhtaCityOption({
      CITY_ID: '29713',
      REGION_ID: '286',
      DISTRICT_ID: '412',
      CITY_UA: 'Київ',
      SHORTCITYTYPE_UA: 'м.',
      REGION_UA: 'Київ'
    })).toEqual({
      id: '29713',
      cityId: '29713',
      regionId: '286',
      districtId: '412',
      label: 'м. Київ',
      subtitle: 'Київ'
    })

    expect(normalizeUkrposhtaOfficeOption({
      ID: '2700',
      PO_SHORT: 'Київ 1',
      POSTINDEX: '01001',
      ADDRESS: 'вул. Хрещатик, 22'
    })).toEqual({
      id: '2700',
      postcode: '01001',
      label: 'Київ 1',
      subtitle: '01001 · вул. Хрещатик, 22'
    })
  })

  it('requests Ukrposhta cities and offices through the official address-classifier service', async () => {
    fetchMock
      .mockResolvedValueOnce({
        Entries: {
          Entry: [
            {
              CITY_ID: '29713',
              REGION_ID: '286',
              DISTRICT_ID: '412',
              CITY_UA: 'Київ',
              SHORTCITYTYPE_UA: 'м.',
              REGION_UA: 'Київ'
            }
          ]
        }
      })
      .mockResolvedValueOnce({
        Entries: {
          Entry: [
            {
              ID: '2700',
              PO_SHORT: 'Київ 1',
              POSTINDEX: '01001',
              ADDRESS: 'вул. Хрещатик, 22'
            }
          ]
        }
      })

    const {
      searchUkrposhtaCities,
      searchUkrposhtaOffices
    } = await import('../../server/services/delivery/ukrposhta.js')

    await expect(searchUkrposhtaCities({
      bearerToken: 'up-token',
      query: 'Київ'
    })).resolves.toEqual([
      {
        id: '29713',
        cityId: '29713',
        regionId: '286',
        districtId: '412',
        label: 'м. Київ',
        subtitle: 'Київ'
      }
    ])

    await expect(searchUkrposhtaOffices({
      bearerToken: 'up-token',
      cityId: '29713',
      regionId: '286',
      districtId: '412',
      query: '01001'
    })).resolves.toEqual([
      {
        id: '2700',
        postcode: '01001',
        label: 'Київ 1',
        subtitle: '01001 · вул. Хрещатик, 22'
      }
    ])

    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      'https://www.ukrposhta.ua/address-classifier-ws/get_city_by_region_id_and_district_id_and_city_ua?city_ua=%D0%9A%D0%B8%D1%97%D0%B2',
      {
        headers: {
          Authorization: 'Bearer up-token',
          Accept: 'application/json'
        }
      }
    )

    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      'https://www.ukrposhta.ua/address-classifier-ws/get_postoffices_by_city_id?city_id=29713&district_id=412&region_id=286',
      {
        headers: {
          Authorization: 'Bearer up-token',
          Accept: 'application/json'
        }
      }
    )
  })

  it('uses the postal code contract for Ukrposhta office lookup', async () => {
    fetchMock.mockResolvedValueOnce({
      Entries: {
        Entry: [
          {
            ID: '2700',
            PO_SHORT: 'Київ 1',
            POSTINDEX: '01001',
            ADDRESS: 'вул. Хрещатик, 22'
          }
        ]
      }
    })

    const { searchUkrposhtaOffices } = await import('../../server/services/delivery/ukrposhta.js')

    await expect(searchUkrposhtaOffices({
      bearerToken: 'up-token',
      postcode: '01001'
    })).resolves.toEqual([
      {
        id: '2700',
        postcode: '01001',
        label: 'Київ 1',
        subtitle: '01001 · вул. Хрещатик, 22'
      }
    ])

    expect(fetchMock).toHaveBeenCalledWith(
      'https://www.ukrposhta.ua/address-classifier-ws/get_postoffices_by_postindex?pc=01001',
      {
        headers: {
          Authorization: 'Bearer up-token',
          Accept: 'application/json'
        }
      }
    )
  })
})
