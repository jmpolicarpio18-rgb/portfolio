import { useEffect, useMemo, useRef, useState } from 'react'
import { adminApi } from '../services/adminApi'
import { FORM_LIMITS } from '../lib/formLimits'

const IMAGE_LIMIT = 15
const TOKEN_STORAGE_KEY = 'adminToken'
const USERNAME_STORAGE_KEY = 'adminUsername'
const CSRF_TOKEN_STORAGE_KEY = 'adminCsrfToken'
const SESSION_PING_INTERVAL_MS = 15000

const EMPTY_PROPERTY = {
  name: '',
  type: '',
  location: '',
  price: '',
  size: '',
  bedrooms: 0,
  bathrooms: 0,
  features: '',
  status: 'Available',
  imageUrls: [],
}

function normalizeText(value) {
  return String(value ?? '').trim()
}

function normalizeNonNegativeNumber(value) {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0
}

function getPropertyLabel(property = {}) {
  return normalizeText(property.name || property.location || 'Untitled Property')
}

function getStoredValue(key) {
  if (typeof window === 'undefined') return ''
  return window.sessionStorage.getItem(key) || ''
}

function setStoredValue(key, value) {
  if (typeof window === 'undefined') return
  window.sessionStorage.setItem(key, value)
}

function removeStoredValue(key) {
  if (typeof window === 'undefined') return
  window.sessionStorage.removeItem(key)
}

function cleanImageUrls(imageUrls) {
  return Array.from(
    new Set(
      (Array.isArray(imageUrls) ? imageUrls : [])
        .map((url) => String(url || '').trim())
        .filter(Boolean),
    ),
  ).slice(0, IMAGE_LIMIT)
}

function countBlankImageFields(imageUrls) {
  return (Array.isArray(imageUrls) ? imageUrls : []).filter((url) => !String(url || '').trim()).length
}

function extractPropertyUploadFolder(imageUrls) {
  const matchedUrl = (Array.isArray(imageUrls) ? imageUrls : []).find((url) =>
    /^\/uploads\/properties\/[^/]+\//i.test(String(url || '').trim()),
  )

  if (!matchedUrl) return ''

  const match = String(matchedUrl).trim().match(/^\/uploads\/properties\/([^/]+)\//i)
  return match?.[1] || ''
}

function mergeImageUrls(existingImageUrls, nextImageUrls) {
  const merged = Array.isArray(existingImageUrls) ? [...existingImageUrls] : []

  for (const rawUrl of nextImageUrls) {
    const nextUrl = String(rawUrl || '').trim()
    if (!nextUrl) continue

    const alreadyPresent = merged.some((item) => String(item || '').trim() === nextUrl)
    if (alreadyPresent) continue

    const blankIndex = merged.findIndex((item) => !String(item || '').trim())
    if (blankIndex >= 0) {
      merged[blankIndex] = nextUrl
    } else {
      merged.push(nextUrl)
    }

    if (cleanImageUrls(merged).length >= IMAGE_LIMIT) {
      break
    }
  }

  return merged
}

function isHostedImageUrl(url) {
  return /^https?:\/\//i.test(url) || url.startsWith('/')
}

function toPropertyPayload(form, imageUrls) {
  return {
    ...form,
    name: normalizeText(form.name),
    type: normalizeText(form.type),
    location: normalizeText(form.location),
    price: normalizeNonNegativeNumber(form.price),
    size: normalizeText(form.size),
    bedrooms: normalizeNonNegativeNumber(form.bedrooms),
    bathrooms: normalizeNonNegativeNumber(form.bathrooms),
    features: normalizeText(form.features),
    status: normalizeText(form.status) || 'Available',
    imageUrls,
  }
}

function AdminLogin({ onLogin, notice = '' }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = await adminApi.adminLogin({ username, password })
      onLogin(result.token, result.username, result.csrfToken)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-md mx-auto px-4">
        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
          <h1 className="text-2xl font-bold text-[#1a1f4e] mb-2">Admin Login</h1>
          <p className="text-sm text-gray-600 mb-6">For staff managing foreclosed property listings.</p>
          {notice && (
            <p className="mb-4 rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
              {notice}
            </p>
          )}
          {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                className="w-full border border-gray-300 rounded px-3 py-2"
                maxLength={FORM_LIMITS.adminUsername}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded px-3 py-2"
                maxLength={FORM_LIMITS.adminPassword}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-semibold py-2.5 rounded"
            >
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default function Admin() {
  const [token, setToken] = useState(() => getStoredValue(TOKEN_STORAGE_KEY))
  const [username, setUsername] = useState(() => getStoredValue(USERNAME_STORAGE_KEY))
  const [csrfToken, setCsrfToken] = useState(() => getStoredValue(CSRF_TOKEN_STORAGE_KEY))
  const [authNotice, setAuthNotice] = useState('')
  const [properties, setProperties] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [form, setForm] = useState(EMPTY_PROPERTY)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [uploadingImages, setUploadingImages] = useState(false)
  const fileInputRef = useRef(null)

  const selectedProperty = useMemo(
    () => properties.find((item) => item.id === selectedId) || null,
    [properties, selectedId],
  )

  const previewImageUrls = useMemo(() => cleanImageUrls(form.imageUrls), [form.imageUrls])
  const renderablePreviewImageUrls = useMemo(
    () => previewImageUrls.map((url) => adminApi.resolvePropertyAssetUrl(url)),
    [previewImageUrls],
  )
  const blankImageFieldCount = useMemo(() => countBlankImageFields(form.imageUrls), [form.imageUrls])
  const currentUploadFolder = useMemo(() => extractPropertyUploadFolder(form.imageUrls), [form.imageUrls])
  const remainingImageSlots = IMAGE_LIMIT - previewImageUrls.length

  const refresh = async () => {
    if (!token) return

    setLoading(true)
    setError('')

    try {
      const propertyRes = await adminApi.getAdminProperties(token)
      setProperties(propertyRes.items || [])
    } catch (err) {
      if (String(err.message || '').toLowerCase().includes('unauthorized')) {
        handleUnauthorized()
      } else {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [token])

  useEffect(() => {
    if (!token) return undefined

    const intervalId = window.setInterval(async () => {
      try {
        await adminApi.getSession(token)
      } catch (err) {
        if (String(err.message || '').toLowerCase().includes('unauthorized')) {
          handleUnauthorized()
        }
      }
    }, SESSION_PING_INTERVAL_MS)

    return () => window.clearInterval(intervalId)
  }, [token])

  useEffect(() => {
    if (selectedProperty) {
      setForm({
        name: selectedProperty.name || '',
        type: selectedProperty.type || '',
        location: selectedProperty.location || '',
        price: selectedProperty.price || '',
        size: selectedProperty.size || '',
        bedrooms: selectedProperty.bedrooms || 0,
        bathrooms: selectedProperty.bathrooms || 0,
        features: selectedProperty.features || '',
        status: selectedProperty.status || 'Available',
        imageUrls: cleanImageUrls(
          Array.isArray(selectedProperty.imageUrls)
            ? selectedProperty.imageUrls
            : selectedProperty.imageUrl
              ? [selectedProperty.imageUrl]
              : [],
        ),
      })
    } else {
      setForm(EMPTY_PROPERTY)
    }
  }, [selectedProperty])

  const handleLogin = (nextToken, nextUsername, nextCsrfToken) => {
    setStoredValue(TOKEN_STORAGE_KEY, nextToken)
    setStoredValue(USERNAME_STORAGE_KEY, nextUsername)
    setStoredValue(CSRF_TOKEN_STORAGE_KEY, nextCsrfToken)
    setToken(nextToken)
    setUsername(nextUsername)
    setCsrfToken(nextCsrfToken)
    setAuthNotice('')
  }

  const handleLogout = ({ preserveNotice = false } = {}) => {
    removeStoredValue(TOKEN_STORAGE_KEY)
    removeStoredValue(USERNAME_STORAGE_KEY)
    removeStoredValue(CSRF_TOKEN_STORAGE_KEY)
    setToken('')
    setUsername('')
    setCsrfToken('')
    setProperties([])
    setSelectedId(null)
    setMessage('')
    setError('')
    if (!preserveNotice) {
      setAuthNotice('')
    }
  }

  const handleUnauthorized = () => {
    setAuthNotice('Your admin session is no longer active. Another login may have replaced it. Please log in again.')
    handleLogout({ preserveNotice: true })
  }

  const onFieldChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const onTextInputChange = (event) => {
    const { name, value } = event.target
    onFieldChange(name, value)
  }

  const onNumberInputChange = (event) => {
    const { name, value } = event.target
    onFieldChange(name, value === '' ? '' : Number(value))
  }

  const addImageField = () => {
    if (previewImageUrls.length >= IMAGE_LIMIT) {
      setError(`Image limit reached. Maximum is ${IMAGE_LIMIT}.`)
      return
    }

    if (blankImageFieldCount > 0) {
      setError('Finish the current empty image field first before adding another one.')
      return
    }

    setForm((prev) => ({ ...prev, imageUrls: [...prev.imageUrls, ''] }))
    setError('')
  }

  const updateImageUrl = (index, value) => {
    setForm((prev) => ({
      ...prev,
      imageUrls: prev.imageUrls.map((url, currentIndex) => (currentIndex === index ? value : url)),
    }))
  }

  const removeImageField = (index) => {
    setForm((prev) => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, currentIndex) => currentIndex !== index),
    }))
  }

  const openImagePicker = () => {
    fileInputRef.current?.click()
  }

  const uploadSelectedImages = async (event) => {
    const selectedFiles = Array.from(event.target.files || [])
    event.target.value = ''

    if (!selectedFiles.length) return

    if (!normalizeText(form.name)) {
      setError('Enter the property name before uploading images so the folder can be created correctly.')
      return
    }

    if (remainingImageSlots <= 0) {
      setError(`Image limit reached. Maximum is ${IMAGE_LIMIT}.`)
      return
    }

    const filesToUpload = selectedFiles.slice(0, remainingImageSlots)
    setError('')
    setMessage('')
    setUploadingImages(true)

    try {
      const result = await adminApi.uploadPropertyImages(token, csrfToken, filesToUpload, {
        name: form.name,
        location: form.location,
        existingFolder: currentUploadFolder,
      })

      const uploadedPaths = (result.items || []).map((item) => item.path).filter(Boolean)
      setForm((prev) => ({
        ...prev,
        imageUrls: mergeImageUrls(prev.imageUrls, uploadedPaths),
      }))

      const skippedCount = selectedFiles.length - filesToUpload.length
      setMessage(
        skippedCount > 0
          ? `${uploadedPaths.length} image${uploadedPaths.length === 1 ? '' : 's'} uploaded. ${skippedCount} file${skippedCount === 1 ? '' : 's'} skipped because the ${IMAGE_LIMIT}-image limit was reached.`
          : `${uploadedPaths.length} image${uploadedPaths.length === 1 ? '' : 's'} uploaded successfully.`,
      )
      window.setTimeout(() => setMessage(''), 4000)
    } catch (err) {
      const errorMessage = err.message || 'Failed to upload images. Please try again.'
      if (String(errorMessage).toLowerCase().includes('unauthorized')) {
        handleUnauthorized()
      } else {
        setError(`Error: ${errorMessage}`)
      }
    } finally {
      setUploadingImages(false)
    }
  }

  const validateForm = (payload) => {
    if (!payload.name) return 'Property name is required.'
    if (!payload.type) return 'Property type is required.'
    if (!payload.location) return 'Location is required.'
    if (!payload.size) return 'Size is required.'
    if (!payload.price || payload.price <= 0) return 'Valid price is required.'
    if (!payload.features) return 'Features are required.'
    if (previewImageUrls.some((url) => !isHostedImageUrl(url))) {
      return 'Property images must use hosted URLs or site-relative paths.'
    }
    return null
  }

  const save = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    const payload = toPropertyPayload(form, previewImageUrls)
    const validationError = validateForm(payload)
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)

    try {
      const isUpdate = Boolean(selectedId)
      const propertyLabel = getPropertyLabel(payload)

      if (isUpdate) {
        await adminApi.updateProperty(token, csrfToken, selectedId, payload)
      } else {
        await adminApi.createProperty(token, csrfToken, payload)
      }

      setMessage(
        isUpdate
          ? `Property "${propertyLabel}" updated successfully.`
          : `Property "${propertyLabel}" added successfully.`,
      )

      setForm(EMPTY_PROPERTY)
      setSelectedId(null)
      await refresh()
      window.setTimeout(() => setMessage(''), 4000)
    } catch (err) {
      const errorMessage = err.message || 'Failed to save property. Please try again.'
      if (String(errorMessage).toLowerCase().includes('unauthorized')) {
        handleUnauthorized()
      } else {
        setError(`Error: ${errorMessage}`)
      }
      console.error('Save property error:', err)
    } finally {
      setLoading(false)
    }
  }

  const remove = async (id) => {
    if (!window.confirm('Are you sure you want to delete this property? This action cannot be undone.')) return

    setMessage('')
    setError('')
    setLoading(true)

    try {
      await adminApi.deleteProperty(token, csrfToken, id)

      if (selectedId === id) {
        setForm(EMPTY_PROPERTY)
        setSelectedId(null)
      }

      setMessage('Property deleted successfully.')
      await refresh()
      window.setTimeout(() => setMessage(''), 4000)
    } catch (err) {
      const errorMessage = err.message || 'Failed to delete property. Please try again.'
      if (String(errorMessage).toLowerCase().includes('unauthorized')) {
        handleUnauthorized()
      } else {
        setError(`Error: ${errorMessage}`)
      }
      console.error('Delete property error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (!token) return <AdminLogin onLogin={handleLogin} notice={authNotice} />

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-[#1a1f4e]">Property Editing Admin</h1>
            <p className="text-sm text-gray-600">Logged in as {username}. Manage foreclosed properties only.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={refresh} className="px-4 py-2 border border-gray-300 rounded text-sm">
              Refresh
            </button>
            <button onClick={handleLogout} className="px-4 py-2 bg-[#1a1f4e] text-white rounded text-sm">
              Logout
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
            <p className="font-semibold mb-1">Error</p>
            <p>{error}</p>
          </div>
        )}
        {message && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-700 text-sm">
            <p className="font-semibold mb-1">Success</p>
            <p>{message}</p>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white border border-gray-100 rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-[#1a1f4e]">Foreclosed Properties</h2>
              <button
                className="text-sm text-red-600 font-semibold"
                onClick={() => setSelectedId(null)}
              >
                + New
              </button>
            </div>
            <div className="space-y-2 max-h-[520px] overflow-auto pr-1">
              {properties.map((item) => (
                <div
                  key={item.id}
                  className={`border rounded p-3 cursor-pointer ${selectedId === item.id ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <p className="font-semibold text-sm text-[#1a1f4e]">{getPropertyLabel(item)}</p>
                  <p className="text-xs text-gray-600">{item.location}</p>
                </div>
              ))}
              {!loading && properties.length === 0 && <p className="text-sm text-gray-500">No properties yet.</p>}
            </div>
          </div>

          <div className="lg:col-span-2 bg-white border border-gray-100 rounded-lg shadow-sm p-4">
            <h2 className="font-semibold text-[#1a1f4e] mb-3">{selectedId ? 'Edit Property' : 'Create Property'}</h2>
            <form onSubmit={save} className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Name</label>
                <input
                  name="name"
                  className="w-full border rounded px-3 py-2"
                  maxLength={FORM_LIMITS.propertyName}
                  value={form.name}
                  onChange={onTextInputChange}
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Type</label>
                <input
                  name="type"
                  className="w-full border rounded px-3 py-2"
                  maxLength={FORM_LIMITS.propertyType}
                  value={form.type}
                  onChange={onTextInputChange}
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Location</label>
                <input
                  name="location"
                  className="w-full border rounded px-3 py-2"
                  maxLength={FORM_LIMITS.propertyLocation}
                  value={form.location}
                  onChange={onTextInputChange}
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Price</label>
                <input
                  name="price"
                  type="number"
                  className="w-full border rounded px-3 py-2"
                  value={form.price}
                  onChange={onNumberInputChange}
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Size</label>
                <input
                  name="size"
                  className="w-full border rounded px-3 py-2"
                  maxLength={FORM_LIMITS.propertySize}
                  value={form.size}
                  onChange={onTextInputChange}
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Status</label>
                <select
                  name="status"
                  className="w-full border rounded px-3 py-2"
                  value={form.status}
                  onChange={onTextInputChange}
                >
                  <option value="Available">Available</option>
                  <option value="Under OCU">Under OCU</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-1">Bedrooms</label>
                <input
                  name="bedrooms"
                  type="number"
                  className="w-full border rounded px-3 py-2"
                  value={form.bedrooms}
                  onChange={onNumberInputChange}
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Bathrooms</label>
                <input
                  name="bathrooms"
                  type="number"
                  className="w-full border rounded px-3 py-2"
                  value={form.bathrooms}
                  onChange={onNumberInputChange}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm mb-1">Features</label>
                <textarea
                  name="features"
                  className="w-full border rounded px-3 py-2"
                  rows="3"
                  maxLength={FORM_LIMITS.propertyFeatures}
                  value={form.features}
                  onChange={onTextInputChange}
                />
              </div>
              <div className="md:col-span-2">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <label className="block text-sm mb-1">Property Image URLs</label>
                    <p className="text-xs text-gray-500">
                      Upload images directly or paste public image URLs. Uploaded files are stored in a folder created for this property.
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      multiple
                      className="hidden"
                      onChange={uploadSelectedImages}
                    />
                    <button
                      type="button"
                      onClick={openImagePicker}
                      disabled={uploadingImages || loading}
                      className="rounded border border-[#1a1f4e]/15 bg-[#1a1f4e] px-3 py-2 text-sm font-medium text-white hover:bg-[#24306f] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {uploadingImages ? 'Uploading...' : 'Upload Images'}
                    </button>
                    <button
                      type="button"
                      onClick={addImageField}
                      disabled={uploadingImages || loading}
                      className="rounded border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      + Add Image URL
                    </button>
                  </div>
                </div>

                <div className="mt-3 space-y-3">
                  {form.imageUrls.length === 0 && (
                    <div className="rounded border border-dashed border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-500">
                      No property images added yet. You can upload images directly or keep using public image URLs, and the site will show a placeholder until one is added.
                    </div>
                  )}

                  {form.imageUrls.map((src, index) => (
                    <div key={`${index}-${src}`} className="flex gap-2">
                      <input
                        type="text"
                        className="w-full border rounded px-3 py-2"
                        placeholder="https://example.com/property-image.jpg or /images/property.jpg"
                        inputMode="url"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        maxLength={FORM_LIMITS.propertyImageUrl}
                        value={src}
                        onChange={(event) => updateImageUrl(index, event.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => removeImageField(index)}
                        className="shrink-0 rounded border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-gray-500 mt-2">
                  {previewImageUrls.length} / {IMAGE_LIMIT} image{previewImageUrls.length === 1 ? '' : 's'} ready.
                  {blankImageFieldCount > 0 ? ` ${blankImageFieldCount} empty slot${blankImageFieldCount > 1 ? 's are' : ' is'} waiting to be filled.` : ''}
                </p>
              </div>

              {renderablePreviewImageUrls.length > 0 && (
                <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-5 gap-3">
                  {renderablePreviewImageUrls.map((src, index) => (
                    <div key={`${index}-${src}`} className="relative">
                      <img
                        src={src}
                        alt={`Property ${index + 1}`}
                        className="h-24 w-full object-cover rounded border border-gray-200"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="md:col-span-2 flex gap-2">
                <button
                  type="submit"
                  disabled={loading || uploadingImages}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded font-medium transition"
                >
                  {loading ? 'Saving...' : selectedId ? 'Save Changes' : 'Add Property'}
                </button>
                {selectedId && (
                  <button
                    type="button"
                    disabled={loading || uploadingImages}
                    onClick={() => remove(selectedId)}
                    className="px-4 py-2 border border-red-300 text-red-700 rounded font-medium hover:bg-red-50 disabled:opacity-50 transition"
                  >
                    Delete
                  </button>
                )}
                {selectedId && (
                  <button
                    type="button"
                    disabled={loading || uploadingImages}
                    onClick={() => {
                      setSelectedId(null)
                      setForm(EMPTY_PROPERTY)
                      setError('')
                      setMessage('')
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 disabled:opacity-50 transition"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
