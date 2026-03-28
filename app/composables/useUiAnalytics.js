export const useUiAnalytics = () => {
  const track = (eventName, payload = {}) => {
    if (!import.meta.client || !eventName) {
      return
    }

    const eventPayload = {
      event: eventName,
      ts: Date.now(),
      ...payload
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(eventPayload)
    }

    window.dispatchEvent(new CustomEvent('solmio:analytics', { detail: eventPayload }))
  }

  return { track }
}
