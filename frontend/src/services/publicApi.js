import { API_BASE_URL, normalizeProperty, requestBackend, resolvePropertyAssetUrl } from './apiCore'

export const publicApi = {
  baseUrl: API_BASE_URL,
  getProperties: async () => {
    const result = await requestBackend('/api/properties')
    return {
      ...result,
      items: Array.isArray(result.items) ? result.items.map(normalizeProperty) : [],
    }
  },
  resolvePropertyAssetUrl,
  normalizeProperty,
}
