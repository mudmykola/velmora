import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('sitemap urls handler', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.stubGlobal('defineEventHandler', (handler) => handler)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns the expected static route entries', async () => {
    const handler = (await import('../../server/api/__sitemap__/urls.js')).default

    expect(handler()).toEqual([
      {
        loc: '/',
        changefreq: 'weekly',
        priority: 1
      },
      {
        loc: '/collections',
        changefreq: 'weekly',
        priority: 0.9
      },
      {
        loc: '/about',
        changefreq: 'monthly',
        priority: 0.7
      },
      {
        loc: '/journal',
        changefreq: 'monthly',
        priority: 0.5
      }
    ])
  })
})
