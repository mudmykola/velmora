import { describe, expect, it } from 'vitest'

import { getCountdownParts } from '../../app/utils/countdown.js'

describe('countdown helpers', () => {
  it('builds padded countdown segments from a future date', () => {
    const now = new Date('2026-03-14T12:00:00.000Z')
    const targetAt = '2026-03-16T15:04:05.000Z'

    expect(getCountdownParts(targetAt, now)).toEqual({
      isExpired: false,
      totalMs: 183845000,
      days: '02',
      hours: '03',
      minutes: '04',
      seconds: '05'
    })
  })

  it('returns an expired zero-state when the target date is invalid or past', () => {
    const now = new Date('2026-03-14T12:00:00.000Z')

    expect(getCountdownParts('2026-03-14T11:59:59.000Z', now)).toEqual({
      isExpired: true,
      totalMs: 0,
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00'
    })

    expect(getCountdownParts('not-a-date', now)).toEqual({
      isExpired: true,
      totalMs: 0,
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00'
    })
  })
})
