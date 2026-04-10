import {
  API_BASE_URL,
  normalizeProperty,
  PROPERTY_IMAGE_LIMIT,
  readFileAsDataUrl,
  requestBackend,
  resolvePropertyAssetUrl,
  sanitizePropertyPayload,
} from './apiCore'

export const adminApi = {
  baseUrl: API_BASE_URL,
  adminLogin: async (payload) =>
    requestBackend('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getAdminProperties: async (token) => {
    const result = await requestBackend('/api/admin/properties', {
      headers: { Authorization: `Bearer ${token}` },
    })

    return {
      ...result,
      items: Array.isArray(result.items) ? result.items.map(normalizeProperty) : [],
    }
  },
  getSession: async (token) =>
    requestBackend('/api/admin/session', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  createProperty: async (token, csrfToken, payload) => {
    const outgoingPayload = sanitizePropertyPayload(payload)
    if (import.meta.env.DEV) {
      console.debug('[Admin] Outgoing create-property payload:', outgoingPayload)
    }

    const result = await requestBackend('/api/admin/properties', {
      method: 'POST',
      headers: { 
        Authorization: `Bearer ${token}`,
        'X-CSRF-Token': csrfToken,
      },
      body: JSON.stringify(outgoingPayload),
    })

    return {
      ...result,
      item: result.item ? normalizeProperty(result.item) : null,
    }
  },
  updateProperty: async (token, csrfToken, id, payload) => {
    const outgoingPayload = sanitizePropertyPayload(payload)
    if (import.meta.env.DEV) {
      console.debug('[Admin] Outgoing update-property payload:', outgoingPayload)
    }

    const result = await requestBackend(`/api/admin/properties/${id}`, {
      method: 'PUT',
      headers: { 
        Authorization: `Bearer ${token}`,
        'X-CSRF-Token': csrfToken,
      },
      body: JSON.stringify(outgoingPayload),
    })

    return {
      ...result,
      item: result.item ? normalizeProperty(result.item) : null,
    }
  },
  deleteProperty: async (token, csrfToken, id) => {
    const result = await requestBackend(`/api/admin/properties/${id}`, {
      method: 'DELETE',
      headers: { 
        Authorization: `Bearer ${token}`,
        'X-CSRF-Token': csrfToken,
      },
    })

    return {
      ...result,
      item: result.item ? normalizeProperty(result.item) : null,
    }
  },
  getAuthLogs: async (token) =>
    requestBackend('/api/admin/auth-logs', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  uploadPropertyImages: async (token, csrfToken, files, property) => {
    const selectedFiles = Array.from(files || []).slice(0, PROPERTY_IMAGE_LIMIT)
    const items = []

    for (const file of selectedFiles) {
      const dataUrl = await readFileAsDataUrl(file)
      const result = await requestBackend('/api/admin/property-images', {
        method: 'POST',
        headers: { 
          Authorization: `Bearer ${token}`,
          'X-CSRF-Token': csrfToken,
        },
        body: JSON.stringify({
          fileName: file.name,
          contentType: file.type,
          dataUrl,
          propertyName: property?.name,
          propertyLocation: property?.location,
          existingFolder: property?.existingFolder,
        }),
      })

      if (result.item) {
        items.push({
          ...result.item,
          url: resolvePropertyAssetUrl(result.item.url || result.item.path || ''),
        })
      }
    }

    return { items }
  },
  resolvePropertyAssetUrl,
  normalizeProperty,
}
