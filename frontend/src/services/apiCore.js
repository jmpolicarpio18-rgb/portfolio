import { API_BASE_URL, buildApiUrl } from '../lib/apiBaseUrl'

export const PROPERTY_IMAGE_LIMIT = 15

function readFirstDefined(raw = {}, keys = []) {
  for (const key of keys) {
    const value = raw[key]
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      return value
    }
  }

  return ''
}

function toTrimmedText(value) {
  return String(value ?? '').trim()
}

export function resolvePropertyAssetUrl(value) {
  const trimmedValue = toTrimmedText(value)
  if (!trimmedValue) return ''
  if (/^https?:\/\//i.test(trimmedValue)) return trimmedValue
  if (trimmedValue.startsWith('/uploads/') && API_BASE_URL) {
    return `${API_BASE_URL}${trimmedValue}`
  }
  return trimmedValue
}

function toImageUrls(raw) {
  const fromRaw =
    raw.imageUrls ??
    raw.image_urls ??
    raw.images ??
    raw.photos

  if (Array.isArray(fromRaw)) return fromRaw.filter(Boolean).slice(0, PROPERTY_IMAGE_LIMIT)

  if (typeof fromRaw === 'string') {
    try {
      const parsed = JSON.parse(fromRaw)
      if (Array.isArray(parsed)) return parsed.filter(Boolean).slice(0, PROPERTY_IMAGE_LIMIT)
    } catch {
      // Ignore malformed legacy payloads.
    }
  }

  const single = raw.imageUrl ?? raw.image_url ?? ''
  return single ? [single] : []
}

export function normalizeProperty(raw = {}) {
  const imageUrls = toImageUrls(raw).map(resolvePropertyAssetUrl)
  const location = toTrimmedText(readFirstDefined(raw, ['location', 'address', 'propertyLocation', 'property_location']))
  const displayName = toTrimmedText(readFirstDefined(raw, ['name', 'title', 'propertyName', 'property_name'])) || location || 'Untitled Property'
  const type = toTrimmedText(readFirstDefined(raw, ['type', 'propertyType', 'property_type', 'listingType', 'listing_type', 'category']))
  const size = toTrimmedText(readFirstDefined(raw, ['size', 'propertySize', 'property_size', 'floorArea', 'floor_area']))
  const features = toTrimmedText(readFirstDefined(raw, ['features', 'featureList', 'feature_list', 'amenities', 'highlights', 'description']))
  const status = toTrimmedText(readFirstDefined(raw, ['status', 'availability', 'propertyStatus', 'property_status'])) || 'Available'

  return {
    id: raw.id,
    name: displayName,
    type,
    location,
    price: Number(raw.price || 0),
    size,
    bedrooms: Number(raw.bedrooms || 0),
    bathrooms: Number(raw.bathrooms || 0),
    features,
    status,
    imageUrls,
    imageUrl: imageUrls[0] || '',
  }
}

export function sanitizePropertyPayload(payload = {}) {
  const imageUrls = Array.isArray(payload.imageUrls)
    ? payload.imageUrls.filter(Boolean).slice(0, PROPERTY_IMAGE_LIMIT)
    : []
  const name = toTrimmedText(payload.name)
  const type = toTrimmedText(payload.type)
  const location = toTrimmedText(payload.location)
  const size = toTrimmedText(payload.size)
  const features = toTrimmedText(payload.features)
  const status = toTrimmedText(payload.status) || 'Available'

  return {
    name,
    type,
    location,
    price: Number(payload.price || 0),
    size,
    bedrooms: Number(payload.bedrooms || 0),
    bathrooms: Number(payload.bathrooms || 0),
    features,
    status,
    imageUrls,
    imageUrl: imageUrls[0] || '',
  }
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error(`Unable to read "${file.name}".`))
    reader.readAsDataURL(file)
  })
}

export async function requestBackend(path, options = {}) {
  let response
  const headers = { ...(options.headers || {}) }

  if (options.body !== undefined && options.body !== null && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json'
  }

  try {
    response = await fetch(buildApiUrl(path), {
      ...options,
      headers,
    })
  } catch {
    if (import.meta.env.DEV) {
      throw new Error(`Cannot connect to backend (${API_BASE_URL}). Start it with: npm run dev:backend`)
    }

    throw new Error('Cannot connect to the website backend.')
  }

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.message || 'Request failed')
  }

  return data
}

export { API_BASE_URL }
