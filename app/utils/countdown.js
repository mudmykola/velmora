const padSegment = (value) => String(Math.max(value, 0)).padStart(2, '0')

export const getCountdownParts = (targetAt, now = new Date()) => {
  const targetDate = new Date(targetAt)

  if (Number.isNaN(targetDate.getTime())) {
    return {
      isExpired: true,
      totalMs: 0,
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00'
    }
  }

  const totalMs = targetDate.getTime() - now.getTime()

  if (totalMs <= 0) {
    return {
      isExpired: true,
      totalMs: 0,
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00'
    }
  }

  const totalSeconds = Math.floor(totalMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    isExpired: false,
    totalMs,
    days: padSegment(days),
    hours: padSegment(hours),
    minutes: padSegment(minutes),
    seconds: padSegment(seconds)
  }
}
