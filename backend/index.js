import { randomBytes, scrypt, scryptSync, timingSafeEqual } from 'node:crypto'
import { existsSync, constants, promises as fs } from 'node:fs'
import { promisify } from 'node:util'
import path from 'node:path'
import express from 'express'
import {
  sendApplicationEmail,
  sendContactEmail,
  sendForeclosedPropertyEmail,
  sendInquiryEmail,
  sendUserConfirmationEmail,
} from './email.js'
import { loadServerEnv, resolveServerPath } from './loadEnv.js'

const scryptAsync = promisify(scrypt)

loadServerEnv()

const DATA_DIR = resolveServerPath(process.env.DATA_DIR, 'data')
const PROPERTIES_FILE = path.join(DATA_DIR, 'properties.json')
const ADMIN_USERS_FILE = path.join(DATA_DIR, 'admin-users.json')
const SESSIONS_FILE = path.join(DATA_DIR, 'sessions.json')
const AUTH_LOG_FILE = path.join(DATA_DIR, 'auth-log.json')
const RATE_LIMITS_FILE = path.join(DATA_DIR, 'rate-limits.json')
const CLIENT_DIST_DIR = resolveServerPath(process.env.CLIENT_DIST_DIR, 'public')
const CLIENT_INDEX_FILE = path.join(CLIENT_DIST_DIR, 'index.html')
const PROPERTY_UPLOADS_DIR = resolveServerPath(process.env.PROPERTY_UPLOADS_DIR, path.join('data', 'uploads', 'properties'))
const HAS_CLIENT_BUILD = existsSync(CLIENT_INDEX_FILE)

const DEFAULT_DEV_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173']
const PRODUCT_OPTIONS = new Set(['Real Estate Mortgage', 'Real Estate Takeout', 'Acquisition Loan'])
const PROPERTY_PLACEHOLDER_URL = '/images/property-placeholder.svg'
const PROPERTY_UPLOAD_BASE_PATH = '/uploads/properties'
const MAX_PROPERTY_IMAGES = 15
const DEFAULT_PUBLIC_SITE_URL = 'https://afcsme.com.ph'
const DEFAULT_SEO_IMAGE_PATH = '/images/branding/logo.png'
const SEO_INDEXABLE_PAGES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/', changefreq: 'weekly', priority: '0.9' },
  { path: '/properties', changefreq: 'weekly', priority: '0.9' },
  { path: '/calculator', changefreq: 'weekly', priority: '0.9' },
  { path: '/faqs', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  { path: '/branches', changefreq: 'monthly', priority: '0.8' },
]
const SEO_REDIRECTS = new Map([
  ['/about/', '/about'],
  ['/financial-statement', '/'],
  ['/financial-statement/', '/'],
  ['/projects', '/services/'],
  ['/projects/', '/services/'],
  ['/services', '/services/'],
  ['/products', '/services/'],
  ['/products/', '/services/'],
  ['/calculator/', '/calculator'],
  ['/disclosures', '/'],
  ['/disclosures/', '/'],
  ['/faqs/', '/faqs'],
  ['/contact/', '/contact'],
  ['/branches/', '/branches'],
  ['/contact-us', '/contact'],
  ['/contact-us/', '/contact'],
  ['/our-products', '/services/'],
  ['/our-products/', '/services/'],
])
const SEO_PAGE_METADATA = [
  {
    matches: ['/'],
    canonicalPath: '/',
    title: 'SME Loans Philippines | Real Estate Financing Philippines | AFC SME Finance',
    description:
      'AFC SME Finance provides SME loans in the Philippines and real estate financing in the Philippines through property-backed lending, take-out refinancing, acquisition loans, and foreclosed property opportunities.',
    statusCode: 200,
  },
  {
    matches: ['/about'],
    canonicalPath: '/about',
    title: 'About AFC SME Finance | Real Estate Financing Philippines',
    description:
      'Learn about AFC SME Finance, our leadership team, and how we support Filipino families and entrepreneurs with practical real estate financing solutions.',
    statusCode: 200,
  },
  {
    matches: ['/services'],
    canonicalPath: '/services/',
    title: 'Services | SME Loans and Real Estate Financing Philippines',
    description:
      'Explore AFC SME Finance services including real estate mortgage loans, real estate take-out refinancing, and acquisition loans for SMEs, property owners, and growing businesses in the Philippines.',
    statusCode: 200,
  },
  {
    matches: ['/properties'],
    canonicalPath: '/properties',
    title: 'Foreclosed Properties Philippines | AFC SME Finance',
    description:
      'Browse available foreclosed properties from AFC SME Finance and review property opportunities with quick monthly payment previews.',
    statusCode: 200,
  },
  {
    matches: ['/calculator'],
    canonicalPath: '/calculator',
    title: 'Loan Calculator Philippines | AFC SME Finance',
    description:
      'Estimate monthly loan payments for real estate financing in the Philippines with the AFC SME Finance loan calculator.',
    statusCode: 200,
  },
  {
    matches: ['/faqs'],
    canonicalPath: '/faqs',
    title: 'FAQs | AFC SME Finance',
    description:
      'Read frequently asked questions about AFC SME Finance loan products, processing timelines, requirements, and coverage areas in the Philippines.',
    statusCode: 200,
  },
  {
    matches: ['/contact'],
    canonicalPath: '/contact',
    title: 'Contact AFC SME Finance | SME Loans Philippines',
    description:
      'Contact AFC SME Finance for loan guidance, service inquiries, requirements, and branch coordination for SME loans in the Philippines.',
    statusCode: 200,
  },
  {
    matches: ['/branches'],
    canonicalPath: '/branches',
    title: 'Branch Locator | AFC SME Finance',
    description:
      'Find an AFC SME Finance branch near you and connect with the team for financing assistance in the Philippines.',
    statusCode: 200,
  },
  {
    matches: ['/admin'],
    canonicalPath: '/admin',
    title: 'Admin | AFC SME Finance',
    description: 'Internal AFC SME Finance admin portal.',
    robots: 'noindex,nofollow',
    statusCode: 200,
  },
  {
    matches: ['*'],
    canonicalPath: '/',
    title: 'Page Not Found | AFC SME Finance',
    description: 'The page you requested could not be found on AFC SME Finance.',
    robots: 'noindex,nofollow',
    statusCode: 404,
  },
]
const UPLOADED_IMAGE_MIME_TYPES = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
  ['image/gif', 'gif'],
])

const PORT = readPositiveInteger(process.env.PORT, 3000, 1)
const NODE_ENV = String(process.env.NODE_ENV || 'development').trim().toLowerCase()
const SESSION_TTL_MS = readPositiveInteger(process.env.SESSION_TTL_MS, 1000 * 60 * 30, 60_000)
const MAX_BODY_BYTES = readPositiveInteger(process.env.MAX_BODY_BYTES, 2 * 1024 * 1024, 32_768)
const MAX_PROPERTY_IMAGE_URL_LENGTH = readPositiveInteger(process.env.MAX_PROPERTY_IMAGE_URL_LENGTH, 2048, 256)
const MAX_LEGACY_DATA_URL_LENGTH = readPositiveInteger(process.env.MAX_LEGACY_DATA_URL_LENGTH, 64 * 1024, 4096)
const MAX_PROPERTY_UPLOAD_BYTES = readPositiveInteger(process.env.MAX_PROPERTY_UPLOAD_BYTES, 5 * 1024 * 1024, 64 * 1024)
const MAX_PROPERTY_UPLOAD_BODY_BYTES = readPositiveInteger(
  process.env.MAX_PROPERTY_UPLOAD_BODY_BYTES,
  Math.max(8 * 1024 * 1024, MAX_PROPERTY_UPLOAD_BYTES * 2),
  256 * 1024,
)
const LOGIN_RATE_LIMIT_MAX = readPositiveInteger(process.env.LOGIN_RATE_LIMIT_MAX, 5, 1)
const LOGIN_RATE_LIMIT_WINDOW_MS = readPositiveInteger(process.env.LOGIN_RATE_LIMIT_WINDOW_MS, 1000 * 60 * 15, 1000)
const FORM_RATE_LIMIT_MAX = readPositiveInteger(process.env.FORM_RATE_LIMIT_MAX, 8, 1)
const FORM_RATE_LIMIT_WINDOW_MS = readPositiveInteger(process.env.FORM_RATE_LIMIT_WINDOW_MS, 1000 * 60 * 10, 1000)
const ADMIN_MUTATION_RATE_LIMIT_MAX = readPositiveInteger(process.env.ADMIN_MUTATION_RATE_LIMIT_MAX, 30, 1)
const ADMIN_MUTATION_RATE_LIMIT_WINDOW_MS = readPositiveInteger(process.env.ADMIN_MUTATION_RATE_LIMIT_WINDOW_MS, 1000 * 60, 1000)
const SESSION_PRUNE_INTERVAL_MS = readPositiveInteger(process.env.SESSION_PRUNE_INTERVAL_MS, 1000 * 60 * 60, 60_000)
const ALLOWED_ORIGINS = parseAllowedOrigins(process.env.CORS_ALLOWED_ORIGINS)

let sessions = {}
const rateLimitStore = new Map()
let propertiesCache = []
let clientHtmlTemplateCache = null
let sessionStorageMode = 'disk'
let rateLimitStorageMode = 'disk'
let hasWarnedAboutSessionStorage = false
let hasWarnedAboutAuthLogStorage = false
let hasWarnedAboutRateLimitStorage = false

function readPositiveInteger(value, fallback, minimum) {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed >= minimum ? Math.floor(parsed) : fallback
}

function parseAllowedOrigins(value) {
  const configuredOrigins = String(value || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  if (configuredOrigins.length > 0) {
    return new Set(configuredOrigins)
  }

  return NODE_ENV === 'production' ? new Set() : new Set(DEFAULT_DEV_ORIGINS)
}

function makeHttpError(statusCode, message, headers = {}) {
  const error = new Error(message)
  error.statusCode = statusCode
  error.headers = headers
  return error
}

function isStoragePermissionError(error) {
  return ['EROFS', 'EPERM', 'EACCES'].includes(error?.code)
}

function getClientIp(req) {
  const forwardedFor = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return forwardedFor || req.ip || req.socket?.remoteAddress || 'unknown'
}

function getRequestOrigin(req) {
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim()
  const protocol = forwardedProto || req.protocol || 'http'
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').trim()
  return host ? `${protocol}://${host}` : ''
}

function normalizeBaseUrl(value) {
  const rawValue = String(value || '').trim()
  if (!rawValue) return ''

  try {
    const parsedUrl = new URL(rawValue)
    return `${parsedUrl.protocol}//${parsedUrl.host}`.replace(/\/$/, '')
  } catch {
    return ''
  }
}

function normalizeSeoPathname(pathname) {
  const rawPath = String(pathname || '').trim()
  if (!rawPath || rawPath === '/') return '/'
  return rawPath.replace(/\/+$/, '') || '/'
}

function getSeoPageMetadata(pathname) {
  const normalizedPath = normalizeSeoPathname(pathname)

  return (
    SEO_PAGE_METADATA.find((page) => page.matches.includes(normalizedPath)) ||
    SEO_PAGE_METADATA.find((page) => page.matches.includes('*'))
  )
}

function escapeHtmlAttribute(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeJsonForHtml(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

function toAbsoluteSiteUrl(baseUrl, pathOrUrl) {
  if (!pathOrUrl) return baseUrl
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  return `${baseUrl}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`
}

function buildSeoStructuredData(baseUrl, seoPage, canonicalUrl, imageUrl) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: 'AFC SME Finance Inc.',
    url: baseUrl,
    logo: toAbsoluteSiteUrl(baseUrl, DEFAULT_SEO_IMAGE_PATH),
    image: toAbsoluteSiteUrl(baseUrl, DEFAULT_SEO_IMAGE_PATH),
    telephone: '+63 (9) 178215815',
    email: 'customersupport@afcsme.com.ph',
    areaServed: 'Philippines',
  }

  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: seoPage.title,
    description: seoPage.description,
    url: canonicalUrl,
    primaryImageOfPage: imageUrl,
  }

  if (seoPage.canonicalPath === '/') {
    return [
      organization,
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'AFC SME Finance Inc.',
        url: baseUrl,
        description: seoPage.description,
      },
      webPage,
    ]
  }

  if (seoPage.canonicalPath === '/services/') {
    return [
      organization,
      webPage,
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Real Estate Financing Services',
        provider: {
          '@type': 'FinancialService',
          name: 'AFC SME Finance Inc.',
          url: baseUrl,
        },
        areaServed: 'Philippines',
        url: canonicalUrl,
      },
    ]
  }

  return [organization, webPage]
}

async function readClientHtmlTemplate() {
  if (!clientHtmlTemplateCache) {
    clientHtmlTemplateCache = await fs.readFile(CLIENT_INDEX_FILE, 'utf8')
  }

  return clientHtmlTemplateCache
}

function renderClientHtmlWithSeo(htmlTemplate, seoPage, baseUrl) {
  const canonicalUrl = toAbsoluteSiteUrl(baseUrl, seoPage.canonicalPath)
  const imageUrl = toAbsoluteSiteUrl(baseUrl, DEFAULT_SEO_IMAGE_PATH)
  const robots = seoPage.robots || 'index,follow'
  const structuredData = buildSeoStructuredData(baseUrl, seoPage, canonicalUrl, imageUrl)

  return htmlTemplate
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttribute(seoPage.title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?>/i, `<meta name="description" content="${escapeHtmlAttribute(seoPage.description)}" />`)
    .replace(/<meta\s+name="robots"[\s\S]*?>/i, `<meta name="robots" content="${escapeHtmlAttribute(robots)}" />`)
    .replace(/<link\s+rel="canonical"[\s\S]*?>/i, `<link rel="canonical" href="${escapeHtmlAttribute(canonicalUrl)}" />`)
    .replace(/<meta\s+property="og:title"[\s\S]*?>/i, `<meta property="og:title" content="${escapeHtmlAttribute(seoPage.title)}" />`)
    .replace(/<meta\s+property="og:description"[\s\S]*?>/i, `<meta property="og:description" content="${escapeHtmlAttribute(seoPage.description)}" />`)
    .replace(/<meta\s+property="og:url"[\s\S]*?>/i, `<meta property="og:url" content="${escapeHtmlAttribute(canonicalUrl)}" />`)
    .replace(/<meta\s+property="og:image"[\s\S]*?>/i, `<meta property="og:image" content="${escapeHtmlAttribute(imageUrl)}" />`)
    .replace(/<meta\s+name="twitter:title"[\s\S]*?>/i, `<meta name="twitter:title" content="${escapeHtmlAttribute(seoPage.title)}" />`)
    .replace(/<meta\s+name="twitter:description"[\s\S]*?>/i, `<meta name="twitter:description" content="${escapeHtmlAttribute(seoPage.description)}" />`)
    .replace(/<meta\s+name="twitter:image"[\s\S]*?>/i, `<meta name="twitter:image" content="${escapeHtmlAttribute(imageUrl)}" />`)
    .replace(
      /<script\s+type="application\/ld\+json"\s+data-seo-jsonld="true">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" data-seo-jsonld="true">${escapeJsonForHtml(structuredData)}</script>`,
    )
}

async function sendClientAppShell(req, res) {
  const seoPage = getSeoPageMetadata(req.path)
  const baseUrl = getPublicSiteBaseUrl(req)
  const htmlTemplate = await readClientHtmlTemplate()
  const html = renderClientHtmlWithSeo(htmlTemplate, seoPage, baseUrl)

  res.status(seoPage.statusCode || 200).type('html').send(html)
}

function getPublicSiteBaseUrl(req) {
  const configuredUrl = normalizeBaseUrl(process.env.PUBLIC_SITE_URL || process.env.SITE_URL)
  if (configuredUrl) return configuredUrl

  const requestOrigin = normalizeBaseUrl(getRequestOrigin(req))
  if (requestOrigin) return requestOrigin

  return DEFAULT_PUBLIC_SITE_URL
}

function buildSitemapXml(baseUrl) {
  const lastModified = new Date().toISOString().slice(0, 10)
  const body = SEO_INDEXABLE_PAGES.map(({ path: routePath, changefreq, priority }) => {
    return [
      '  <url>',
      `    <loc>${baseUrl}${routePath}</loc>`,
      `    <lastmod>${lastModified}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n')
  }).join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    body,
    '</urlset>',
  ].join('\n')
}

function isHttpsRequest(req) {
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase()
  return forwardedProto === 'https' || req.secure === true
}

function isAllowedOrigin(req, origin) {
  if (!origin) return true
  if (ALLOWED_ORIGINS.has(origin)) return true
  return origin === getRequestOrigin(req)
}

function applyDefaultHeaders(req, res) {
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,X-CSRF-Token')
  res.setHeader('Access-Control-Max-Age', '86400')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin')
  res.setHeader('Cross-Origin-Resource-Policy', 'same-site')
  res.setHeader('Permissions-Policy', 'camera=(), geolocation=(), microphone=()')
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https:; font-src 'self'; connect-src 'self'")

  if (req.path.startsWith('/api/admin') || req.method !== 'GET') {
    res.setHeader('Cache-Control', 'no-store')
  }

  if (isHttpsRequest(req)) {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
  }

  const origin = String(req.headers.origin || '').trim()
  if (origin && isAllowedOrigin(req, origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
  }
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  for (const [key, value] of Object.entries(extraHeaders)) {
    res.setHeader(key, value)
  }

  return res.status(statusCode).json(payload)
}

function requestAcceptsHtml(req) {
  const accept = String(req.headers.accept || '').toLowerCase()
  return accept.includes('text/html')
}

function shouldServeSpaShell(req) {
  return requestAcceptsHtml(req) || path.extname(req.path) === ''
}

function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next)
  }
}

function getJsonBody(req) {
  if (req.body === undefined || req.body === null) return {}
  if (Array.isArray(req.body) || typeof req.body !== 'object') {
    throw makeHttpError(400, 'JSON body must be an object.')
  }

  return req.body
}

function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  const hash = scryptSync(password, salt, 64).toString('hex')
  return { salt, hash }
}

async function verifyPassword(password, salt, hash) {
  const testHash = await scryptAsync(password, salt, 64)
  const storedHash = Buffer.from(hash, 'hex')
  return testHash.length === storedHash.length && timingSafeEqual(testHash, storedHash)
}

async function readJsonFile(filePath, fallbackValue) {
  try {
    const raw = await fs.readFile(filePath, 'utf8')
    return JSON.parse(raw)
  } catch (error) {
    if (error.code === 'ENOENT') return fallbackValue
    throw error
  }
}

async function writeJsonFile(filePath, data) {
  const directory = path.dirname(filePath)
  const tempFilePath = path.join(
    directory,
    `${path.basename(filePath)}.${process.pid}.${Date.now()}.${randomBytes(6).toString('hex')}.tmp`,
  )

  try {
    await fs.mkdir(directory, { recursive: true })
    await fs.writeFile(tempFilePath, JSON.stringify(data, null, 2), 'utf8')
    await fs.rename(tempFilePath, filePath)
  } catch (error) {
    await fs.unlink(tempFilePath).catch(() => {})

    if (['EROFS', 'EPERM', 'EACCES'].includes(error.code)) {
      const storageError = makeHttpError(
        503,
        'Server data storage is not writable. Use persistent storage or move data to a database before deploying.',
      )
      storageError.code = error.code
      throw storageError
    }

    throw error
  }
}

function normalizeWhitespace(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim()
}

function sanitizeSingleLine(value, maxLength = 160) {
  return normalizeWhitespace(value).slice(0, maxLength)
}

function sanitizeMultiline(value, maxLength = 2000) {
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => normalizeWhitespace(line))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maxLength)
}

function sanitizeEmail(value) {
  return String(value ?? '').trim().toLowerCase().slice(0, 254)
}

function sanitizePhone(value) {
  return String(value ?? '')
    .replace(/[^\d+()\-\s]/g, '')
    .trim()
    .slice(0, 32)
}

function sanitizeBoolean(value) {
  return value === true || value === 'true' || value === 'on' || value === 1 || value === '1'
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function isValidPhone(value) {
  return /^[+\d()[\]\-\s]{7,20}$/.test(value)
}

function parseMoney(value) {
  const amount = Number(value)
  return Number.isFinite(amount) && amount >= 0 ? Math.round(amount) : 0
}

function parseWholeNumber(value, fallback = 0) {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed >= 0 ? parsed : fallback
}

function parsePropertyId(value) {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : Date.now()
}

function parseRoutePropertyId(value) {
  const parsed = Number(value)
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw makeHttpError(404, 'Not found')
  }

  return parsed
}

function isHostedImageUrl(value) {
  return Boolean(value) &&
    value.length <= MAX_PROPERTY_IMAGE_URL_LENGTH &&
    (value.startsWith('/') || /^https?:\/\//i.test(value))
}

function isLegacyImageDataUrl(value) {
  return /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(value) && value.length <= MAX_LEGACY_DATA_URL_LENGTH
}

function sanitizeFileStem(value) {
  const rawStem = sanitizeSingleLine(path.parse(String(value || '')).name, 80).toLowerCase()
  const safeStem = rawStem
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)

  return safeStem || 'property-image'
}

function sanitizeExistingFolderName(value) {
  const safeFolder = sanitizeSingleLine(value, 120)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)

  return safeFolder
}

function buildDateStamp(value = new Date()) {
  const year = value.getFullYear()
  const month = String(value.getMonth() + 1).padStart(2, '0')
  const day = String(value.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function buildPropertyUploadFolderName(body = {}) {
  const existingFolder = sanitizeExistingFolderName(body.existingFolder)
  if (existingFolder) {
    return existingFolder
  }

  const rawPropertyName = sanitizeSingleLine(body.propertyName || body.name, 160)

  if (!rawPropertyName) {
    throw makeHttpError(400, 'Property name is required before uploading images.')
  }

  const propertyNameSegment = sanitizeFileStem(rawPropertyName)
  const folderSegments = [propertyNameSegment, buildDateStamp(new Date())].filter(Boolean)
  const folderName = folderSegments.join('-').replace(/-+/g, '-').slice(0, 96)

  return folderName
}

function resolveUploadedImageExtension(contentType, fileName) {
  const normalizedType = String(contentType || '').trim().toLowerCase()
  const fromMime = UPLOADED_IMAGE_MIME_TYPES.get(normalizedType)
  if (fromMime) return fromMime

  const rawExtension = path.extname(String(fileName || '')).replace('.', '').trim().toLowerCase()
  if (rawExtension === 'jpg' || rawExtension === 'jpeg') return 'jpg'
  if (rawExtension === 'png' || rawExtension === 'webp' || rawExtension === 'gif') return rawExtension

  throw makeHttpError(400, 'Only JPG, PNG, WEBP, and GIF images are supported.')
}

function parseUploadedPropertyImage(body = {}) {
  const dataUrl = String(body.dataUrl || '').trim()
  if (!dataUrl) {
    throw makeHttpError(400, 'Image data is required.')
  }

  const match = /^data:(image\/(?:png|jpe?g|webp|gif));base64,([A-Za-z0-9+/=]+)$/i.exec(dataUrl)
  if (!match) {
    throw makeHttpError(400, 'Uploaded image must be a valid JPG, PNG, WEBP, or GIF file.')
  }

  const mimeType = match[1].toLowerCase()
  const fileBuffer = Buffer.from(match[2], 'base64')
  if (!fileBuffer.length) {
    throw makeHttpError(400, 'Uploaded image is empty.')
  }

  if (fileBuffer.length > MAX_PROPERTY_UPLOAD_BYTES) {
    throw makeHttpError(413, `Each uploaded image must be ${Math.floor(MAX_PROPERTY_UPLOAD_BYTES / (1024 * 1024))}MB or smaller.`)
  }

  return {
    buffer: fileBuffer,
    extension: resolveUploadedImageExtension(body.contentType || mimeType, body.fileName),
    safeStem: sanitizeFileStem(body.fileName),
  }
}

function buildPublicAssetUrl(req, publicPath) {
  const requestOrigin = getRequestOrigin(req)
  return requestOrigin ? `${requestOrigin}${publicPath}` : publicPath
}

function collectImageCandidates(inputImageUrls, fallbackImageUrl = '') {
  if (Array.isArray(inputImageUrls)) {
    return inputImageUrls
  }

  if (fallbackImageUrl) {
    return [fallbackImageUrl]
  }

  return []
}

function normalizeImageUrls(inputImageUrls, fallbackImageUrl = '', { allowLegacyDataUrl = false } = {}) {
  const unique = new Set()

  return collectImageCandidates(inputImageUrls, fallbackImageUrl)
    .map((item) => String(item || '').trim())
    .filter((item) => {
      if (!item) return false

      const isSafe = isHostedImageUrl(item) || (allowLegacyDataUrl && isLegacyImageDataUrl(item))
      if (!isSafe || unique.has(item)) return false

      unique.add(item)
      return true
    })
    .slice(0, MAX_PROPERTY_IMAGES)
}

function sanitizeStatus(value) {
  const status = sanitizeSingleLine(value || 'Available', 40)
  return status || 'Available'
}

function resolvePropertyTextField(input = {}, existing = {}, keys = []) {
  for (const key of keys) {
    if (input[key] !== undefined && input[key] !== null && String(input[key]).trim()) {
      return input[key]
    }
  }

  for (const key of keys) {
    if (existing[key] !== undefined && existing[key] !== null && String(existing[key]).trim()) {
      return existing[key]
    }
  }

  return ''
}

function resolvePropertyNumericField(input = {}, existing = {}, keys = []) {
  for (const source of [input, existing]) {
    for (const key of keys) {
      if (source[key] !== undefined && source[key] !== null && String(source[key]).trim() !== '') {
        return source[key]
      }
    }
  }

  return undefined
}

function sanitizeProperty(input = {}, existing = {}, options = {}) {
  const inputImageUrls = input.imageUrls ?? input.image_urls ?? input.images ?? input.photos
  const fallbackImageUrl =
    input.imageUrl ||
    input.image_url ||
    existing.imageUrl ||
    existing.image_url ||
    ''
  const incomingImages = collectImageCandidates(inputImageUrls, fallbackImageUrl)
  const imageUrls = normalizeImageUrls(inputImageUrls, fallbackImageUrl, {
    allowLegacyDataUrl: options.allowLegacyDataUrl,
  })
  const shouldUsePlaceholder = options.usePlaceholderForInvalidImages && incomingImages.length > 0 && imageUrls.length === 0
  const finalImageUrls = shouldUsePlaceholder ? [PROPERTY_PLACEHOLDER_URL] : imageUrls
  const resolvedName = resolvePropertyTextField(input, existing, ['name', 'title', 'propertyName', 'property_name'])
  const resolvedType = resolvePropertyTextField(input, existing, ['type', 'propertyType', 'property_type', 'listingType', 'listing_type', 'category'])
  const resolvedLocation = resolvePropertyTextField(input, existing, ['location', 'address', 'propertyLocation', 'property_location'])
  const resolvedSize = resolvePropertyTextField(input, existing, ['size', 'propertySize', 'property_size', 'floorArea', 'floor_area'])
  const resolvedFeatures = resolvePropertyTextField(input, existing, ['features', 'featureList', 'feature_list', 'amenities', 'highlights', 'description'])
  const resolvedStatus = resolvePropertyTextField(input, existing, ['status', 'availability', 'propertyStatus', 'property_status'])
  const resolvedPrice = resolvePropertyNumericField(input, existing, ['price', 'amount', 'propertyPrice', 'property_price'])
  const resolvedBedrooms = resolvePropertyNumericField(input, existing, ['bedrooms', 'beds', 'bed_count'])
  const resolvedBathrooms = resolvePropertyNumericField(input, existing, ['bathrooms', 'baths', 'bath_count'])

  return {
    id: parsePropertyId(existing.id ?? input.id),
    name: sanitizeSingleLine(resolvedName, 160),
    type: sanitizeSingleLine(resolvedType, 120),
    location: sanitizeSingleLine(resolvedLocation, 160),
    price: parseMoney(resolvedPrice),
    size: sanitizeSingleLine(resolvedSize, 64),
    bedrooms: parseWholeNumber(resolvedBedrooms),
    bathrooms: parseWholeNumber(resolvedBathrooms),
    features: sanitizeMultiline(resolvedFeatures, 600),
    status: sanitizeStatus(resolvedStatus),
    imageUrls: finalImageUrls,
    imageUrl: finalImageUrls[0] || '',
  }
}

function validateProperty(property) {
  const requiredTextFields = ['name', 'type', 'location', 'size', 'features', 'status']
  for (const field of requiredTextFields) {
    if (!property[field]) {
      return `${field} is required`
    }
  }

  if (!Number.isFinite(property.price) || property.price <= 0) return 'price must be greater than 0'
  if (!Number.isInteger(property.bedrooms) || property.bedrooms < 0) return 'bedrooms must be 0 or more'
  if (!Number.isInteger(property.bathrooms) || property.bathrooms < 0) return 'bathrooms must be 0 or more'
  if (property.imageUrls.length > MAX_PROPERTY_IMAGES) return `Maximum of ${MAX_PROPERTY_IMAGES} images per property.`
  if (property.imageUrls.some((url) => !isHostedImageUrl(url))) {
    return 'Property images must use hosted URLs or site-relative paths.'
  }

  return ''
}

function sanitizeStoredAdminUsers(users) {
  const unique = new Set()

  return users
    .filter((user) => user && typeof user === 'object')
    .map((user) => ({
      username: sanitizeSingleLine(user.username, 254).toLowerCase(),
      salt: String(user.salt || '').trim(),
      hash: String(user.hash || '').trim(),
    }))
    .filter((user) => user.username && user.salt && user.hash && !unique.has(user.username) && unique.add(user.username))
}

function sanitizeAuthLogEntry(entry = {}) {
  const timestamp = new Date(entry.timestamp || Date.now())

  return {
    timestamp: Number.isNaN(timestamp.getTime()) ? new Date().toISOString() : timestamp.toISOString(),
    username: sanitizeSingleLine(entry.username, 254),
    success: Boolean(entry.success),
    ip: sanitizeSingleLine(entry.ip, 128),
    userAgent: sanitizeSingleLine(entry.userAgent, 400),
  }
}

function getBootstrapAdminUser() {
  const username = sanitizeSingleLine(process.env.ADMIN_BOOTSTRAP_USERNAME, 254).toLowerCase()
  const password = String(process.env.ADMIN_BOOTSTRAP_PASSWORD || '')

  if (!username || password.length < 12) {
    return null
  }

  return { username, password }
}

async function bootstrapData() {
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.mkdir(PROPERTY_UPLOADS_DIR, { recursive: true })

  const rawProperties = await readJsonFile(PROPERTIES_FILE, null)
  propertiesCache = Array.isArray(rawProperties)
    ? rawProperties.map((property) => sanitizeProperty(property, {}, {
      allowLegacyDataUrl: false,
      usePlaceholderForInvalidImages: true,
    }))
    : []

  if (!Array.isArray(rawProperties) || JSON.stringify(rawProperties) !== JSON.stringify(propertiesCache)) {
    await writeJsonFile(PROPERTIES_FILE, propertiesCache)
  }

  const rawAdminUsers = await readJsonFile(ADMIN_USERS_FILE, null)
  let adminUsers = sanitizeStoredAdminUsers(Array.isArray(rawAdminUsers) ? rawAdminUsers : [])

  if (adminUsers.length === 0) {
    const bootstrapAdmin = getBootstrapAdminUser()
    if (bootstrapAdmin) {
      adminUsers = [
        {
          username: bootstrapAdmin.username,
          ...hashPassword(bootstrapAdmin.password),
        },
      ]
      console.log('Created bootstrap admin user from environment.')
    } else {
      console.warn(
        'No admin users provisioned. Set ADMIN_BOOTSTRAP_USERNAME and ADMIN_BOOTSTRAP_PASSWORD or provide backend/data/admin-users.json before deploying.',
      )
    }
  }

  if (!Array.isArray(rawAdminUsers) || JSON.stringify(rawAdminUsers) !== JSON.stringify(adminUsers)) {
    await writeJsonFile(ADMIN_USERS_FILE, adminUsers)
  }

  const rawAuthLogs = await readJsonFile(AUTH_LOG_FILE, null)
  const authLogs = Array.isArray(rawAuthLogs)
    ? rawAuthLogs.slice(-500).map((entry) => sanitizeAuthLogEntry(entry))
    : []

  if (!Array.isArray(rawAuthLogs) || JSON.stringify(rawAuthLogs) !== JSON.stringify(authLogs)) {
    await writeJsonFile(AUTH_LOG_FILE, authLogs)
  }

  let rawSessions = null
  try {
    rawSessions = await readJsonFile(SESSIONS_FILE, null)
  } catch (error) {
    if (isStoragePermissionError(error)) {
      sessionStorageMode = 'memory'
      if (!hasWarnedAboutSessionStorage) {
        hasWarnedAboutSessionStorage = true
        console.warn('Session storage is not writable. Falling back to in-memory sessions for this runtime.')
      }
    } else {
      throw error
    }
  }

  if (rawSessions === null || typeof rawSessions !== 'object') {
    sessions = {}
    await persistSessions()
  } else {
    sessions = rawSessions
  }

  await loadRateLimits()
}

function getBearerToken(req) {
  const auth = String(req.headers.authorization || '')
  if (!auth.startsWith('Bearer ')) return ''
  return auth.slice('Bearer '.length)
}

async function pruneExpiredSessions() {
  const now = Date.now()
  let changed = false

  for (const [token, session] of Object.entries(sessions)) {
    if (now > session.expiresAt) {
      delete sessions[token]
      changed = true
    }
  }

  if (changed) {
    await persistSessions()
  }
}

async function getSession(req) {
  const token = getBearerToken(req)
  if (!token) return null

  const session = sessions[token]
  if (!session) return null

  if (Date.now() > session.expiresAt) {
    delete sessions[token]
    await persistSessions()
    return null
  }

  return session
}

async function persistSessions() {
  if (sessionStorageMode === 'memory') {
    return false
  }

  try {
    await writeJsonFile(SESSIONS_FILE, sessions)
    return true
  } catch (error) {
    if (isStoragePermissionError(error)) {
      sessionStorageMode = 'memory'
      if (!hasWarnedAboutSessionStorage) {
        hasWarnedAboutSessionStorage = true
        console.warn('Session storage is not writable. Falling back to in-memory sessions for this runtime.')
      }
      return false
    }

    throw error
  }
}

async function persistRateLimits() {
  if (rateLimitStorageMode === 'memory') {
    return false
  }

  try {
    const rateLimitsData = {}
    const now = Date.now()
    for (const [key, data] of rateLimitStore.entries()) {
      if (now <= data.resetAt) {
        rateLimitsData[key] = data
      }
    }
    await writeJsonFile(RATE_LIMITS_FILE, rateLimitsData)
    return true
  } catch (error) {
    if (isStoragePermissionError(error)) {
      rateLimitStorageMode = 'memory'
      if (!hasWarnedAboutRateLimitStorage) {
        hasWarnedAboutRateLimitStorage = true
        console.warn('Rate limit storage is not writable. Falling back to in-memory rate limits for this runtime.')
      }
      return false
    }

    throw error
  }
}

async function loadRateLimits() {
  try {
    const rawRateLimits = await readJsonFile(RATE_LIMITS_FILE, null)
    if (rawRateLimits && typeof rawRateLimits === 'object') {
      const now = Date.now()
      for (const [key, data] of Object.entries(rawRateLimits)) {
        if (data && typeof data === 'object' && now <= data.resetAt) {
          rateLimitStore.set(key, data)
        }
      }
    }
  } catch (error) {
    if (isStoragePermissionError(error)) {
      rateLimitStorageMode = 'memory'
      if (!hasWarnedAboutRateLimitStorage) {
        hasWarnedAboutRateLimitStorage = true
        console.warn('Rate limit storage is not writable. Falling back to in-memory rate limits for this runtime.')
      }
    } else {
      throw error
    }
  }
}

function generateCsrfToken() {
  return randomBytes(32).toString('hex')
}

function validateCsrfToken(req) {
  const token = String(req.headers['x-csrf-token'] || '').trim()
  const session = req.session

  if (!token || !session || !session.csrfToken) {
    return false
  }

  return timingSafeEqual(Buffer.from(token, 'hex'), Buffer.from(session.csrfToken, 'hex'))
}

function requireCsrfToken(req, res, next) {
  if (!validateCsrfToken(req)) {
    throw makeHttpError(403, 'Invalid CSRF token')
  }
  next()
}

async function persistPropertiesCache() {
  await writeJsonFile(PROPERTIES_FILE, propertiesCache)
}

async function replaceActiveSessions(nextToken, nextSession) {
  let replacedCount = 0

  for (const existingToken of Object.keys(sessions)) {
    delete sessions[existingToken]
    replacedCount += 1
  }

  sessions[nextToken] = nextSession
  await persistSessions()

  return replacedCount
}

function enforceRateLimit(bucket, req, limit, windowMs) {
  const key = `${bucket}:${getClientIp(req)}`
  const now = Date.now()
  const existing = rateLimitStore.get(key)

  if (!existing || now > existing.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs })
    persistRateLimits() // Persist new rate limit
    return
  }

  if (existing.count >= limit) {
    const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000))
    throw makeHttpError(429, 'Too many requests. Please try again later.', {
      'Retry-After': String(retryAfterSeconds),
    })
  }

  existing.count += 1
  persistRateLimits() // Persist updated count
}

async function appendAuthLog(entry) {
  try {
    const currentLogs = await readJsonFile(AUTH_LOG_FILE, [])
    const nextLogs = Array.isArray(currentLogs) ? currentLogs : []
    nextLogs.push(sanitizeAuthLogEntry(entry))
    await writeJsonFile(AUTH_LOG_FILE, nextLogs.slice(-500))
  } catch (error) {
    if (isStoragePermissionError(error)) {
      if (!hasWarnedAboutAuthLogStorage) {
        hasWarnedAboutAuthLogStorage = true
        console.warn('Auth log storage is not writable. Continuing without persistent auth logs.')
      }
      return
    }

    throw error
  }
}

function validateContactForm(body) {
  const form = {
    fullName: sanitizeSingleLine(body.fullName, 120),
    email: sanitizeEmail(body.email),
    subject: sanitizeSingleLine(body.subject, 160),
    message: sanitizeMultiline(body.message, 2000),
  }

  if (!form.fullName) throw makeHttpError(400, 'Full name is required.')
  if (!isValidEmail(form.email)) throw makeHttpError(400, 'Valid email is required.')
  if (!form.subject) throw makeHttpError(400, 'Subject is required.')
  if (!form.message) throw makeHttpError(400, 'Message is required.')

  return form
}

function validateInquiryForm(body) {
  const productInterested = sanitizeSingleLine(body.productInterested, 120)
  const form = {
    fullName: sanitizeSingleLine(body.fullName, 120),
    mobile: sanitizePhone(body.mobile),
    email: sanitizeEmail(body.email),
    location: sanitizeSingleLine(body.location, 120),
    productInterested,
    message: sanitizeMultiline(body.message, 2000),
    consent: sanitizeBoolean(body.consent),
  }

  if (!form.fullName) throw makeHttpError(400, 'Full name is required.')
  if (!isValidPhone(form.mobile)) throw makeHttpError(400, 'Valid mobile number is required.')
  if (!isValidEmail(form.email)) throw makeHttpError(400, 'Valid email is required.')
  if (!form.location) throw makeHttpError(400, 'Location is required.')
  if (!form.productInterested) throw makeHttpError(400, 'Product interest is required.')
  if (!PRODUCT_OPTIONS.has(form.productInterested)) {
    throw makeHttpError(400, 'Select a valid product.')
  }
  if (!form.consent) throw makeHttpError(400, 'Consent is required.')

  return form
}

function validateForeclosedPropertyForm(body) {
  const form = {
    fullName: sanitizeSingleLine(body.fullName, 120),
    mobile: sanitizePhone(body.mobile),
    email: sanitizeEmail(body.email),
    propertyInterested: sanitizeSingleLine(body.propertyInterested, 200),
    message: sanitizeMultiline(body.message, 2000),
    consent: sanitizeBoolean(body.consent),
  }

  if (!form.fullName) throw makeHttpError(400, 'Full name is required.')
  if (!isValidPhone(form.mobile)) throw makeHttpError(400, 'Valid mobile number is required.')
  if (!isValidEmail(form.email)) throw makeHttpError(400, 'Valid email is required.')
  if (!form.propertyInterested) throw makeHttpError(400, 'Property reference is required.')
  if (!form.consent) throw makeHttpError(400, 'Consent is required.')

  return form
}

function validateApplicationForm(body) {
  const form = {
    fullName: sanitizeSingleLine(body.fullName, 120),
    email: sanitizeEmail(body.email),
    mobile: sanitizePhone(body.mobile),
    idType: sanitizeSingleLine(body.idType, 80),
    idNumber: sanitizeSingleLine(body.idNumber, 80),
    propertyType: sanitizeSingleLine(body.propertyType, 120),
    propertyLocation: sanitizeSingleLine(body.propertyLocation, 160),
    propertyPrice: parseMoney(body.propertyPrice),
    loanAmount: parseMoney(body.loanAmount),
    loanPurpose: sanitizeSingleLine(body.loanPurpose, 160),
    loanTerm: parseWholeNumber(body.loanTerm),
    productInterested: sanitizeSingleLine(body.productInterested, 120),
    employmentStatus: sanitizeSingleLine(body.employmentStatus, 120),
    employer: sanitizeSingleLine(body.employer, 160),
    position: sanitizeSingleLine(body.position, 160),
    monthlyIncome: parseMoney(body.monthlyIncome),
    consent: sanitizeBoolean(body.consent),
  }

  if (!form.fullName) throw makeHttpError(400, 'Full name is required.')
  if (!isValidPhone(form.mobile)) throw makeHttpError(400, 'Valid mobile number is required.')
  if (!isValidEmail(form.email)) throw makeHttpError(400, 'Valid email is required.')
  if (!form.propertyType) throw makeHttpError(400, 'Property type is required.')
  if (!form.propertyLocation) throw makeHttpError(400, 'Property location is required.')
  if (form.propertyPrice <= 0) throw makeHttpError(400, 'Valid property price is required.')
  if (form.loanAmount <= 0) throw makeHttpError(400, 'Valid loan amount is required.')
  if (!form.loanPurpose) throw makeHttpError(400, 'Loan purpose is required.')
  if (form.loanTerm <= 0 || form.loanTerm > 180) throw makeHttpError(400, 'Loan term must be between 1 and 180 months.')
  if (!form.productInterested) throw makeHttpError(400, 'Product selection is required.')
  if (!form.employmentStatus) throw makeHttpError(400, 'Employment status is required.')
  if (form.monthlyIncome <= 0) throw makeHttpError(400, 'Valid monthly income is required.')
  if (!form.consent) throw makeHttpError(400, 'Consent is required.')

  return form
}

async function handleEmailResponse(res, sendResult, confirmationPayload) {
  if (!sendResult.success) {
    throw makeHttpError(502, sendResult.message || 'Unable to send email right now.')
  }

  if (confirmationPayload?.email) {
    await sendUserConfirmationEmail(
      confirmationPayload.email,
      confirmationPayload.type,
      confirmationPayload.fullName,
    )
  }

  return sendJson(res, 200, { success: true, message: sendResult.message })
}

const requireSession = asyncHandler(async (req, _res, next) => {
  const session = await getSession(req)
  if (!session) {
    throw makeHttpError(401, 'Unauthorized')
  }

  req.session = session
  next()
})

function withRateLimit(bucket, limit, windowMs) {
  return (req, _res, next) => {
    try {
      enforceRateLimit(bucket, req, limit, windowMs)
      next()
    } catch (error) {
      next(error)
    }
  }
}

export const app = express()

app.disable('x-powered-by')
app.set('trust proxy', true)

app.use((req, res, next) => {
  try {
    applyDefaultHeaders(req, res)

    const origin = String(req.headers.origin || '').trim()
    if (origin && !isAllowedOrigin(req, origin)) {
      throw makeHttpError(403, 'Origin not allowed.')
    }

    if (req.method === 'OPTIONS') {
      sendJson(res, 200, { ok: true })
      return
    }

    next()
  } catch (error) {
    next(error)
  }
})

app.use('/api/admin/property-images', express.json({ limit: MAX_PROPERTY_UPLOAD_BODY_BYTES }))
app.use(express.json({ limit: MAX_BODY_BYTES }))
app.use(PROPERTY_UPLOAD_BASE_PATH, express.static(PROPERTY_UPLOADS_DIR, {
  fallthrough: true,
  maxAge: NODE_ENV === 'production' ? '7d' : 0,
}))

app.get('/api/health', asyncHandler(async (_req, res) => {
  const checks = {
    sessionsFile: sessionStorageMode === 'memory' ? 'memory-fallback' : 'ok',
  }

  if (sessionStorageMode !== 'memory') {
    try {
      if (existsSync(SESSIONS_FILE)) {
        // If the file exists, verify we can both read and write to it
        await fs.access(SESSIONS_FILE, constants.R_OK | constants.W_OK)
      } else {
        // If the file doesn't exist yet, verify the directory is writable so the file can be created
        await fs.access(path.dirname(SESSIONS_FILE), constants.W_OK)
      }
    } catch (error) {
      // Capture the specific system error (e.g., EACCES for permission denied)
      checks.sessionsFile = `error: ${error.code || 'inaccessible'}`
    }
  }

  const isHealthy = checks.sessionsFile === 'ok' || checks.sessionsFile === 'memory-fallback'

  sendJson(res, isHealthy ? 200 : 503, {
    status: isHealthy ? 'ok' : 'error',
    environment: NODE_ENV,
    corsMode: ALLOWED_ORIGINS.size > 0 ? 'configured-or-same-origin' : 'same-origin-only',
    storage: 'file',
    dataDirectory: DATA_DIR,
    checks,
    frontend: HAS_CLIENT_BUILD ? 'bundled-static' : 'api-only',
  })
}))

app.get('/api/properties', asyncHandler(async (_req, res) => {
  sendJson(res, 200, { items: propertiesCache })
}))

app.post('/api/admin/login', withRateLimit('admin-login', LOGIN_RATE_LIMIT_MAX, LOGIN_RATE_LIMIT_WINDOW_MS), asyncHandler(async (req, res) => {
  const body = getJsonBody(req)
  const username = sanitizeSingleLine(body.username, 254).toLowerCase()
  const password = String(body.password || '')

  if (!username || !password) {
    sendJson(res, 400, { message: 'Username and password are required.' })
    return
  }

  const users = await readJsonFile(ADMIN_USERS_FILE, [])
  const user = Array.isArray(users)
    ? users.find((item) => item.username === username)
    : null
  const success = user ? await verifyPassword(password, user.salt, user.hash) : false

  await appendAuthLog({
    timestamp: new Date().toISOString(),
    username,
    success,
    ip: getClientIp(req),
    userAgent: req.headers['user-agent'] || '',
  })

  if (!success) {
    sendJson(res, 401, { message: 'Invalid credentials.' })
    return
  }

  const token = randomBytes(24).toString('hex')
  const csrfToken = generateCsrfToken()
  const nextSession = {
    username,
    createdAt: Date.now(),
    expiresAt: Date.now() + SESSION_TTL_MS,
    csrfToken,
  }

  const replacedSessionCount = await replaceActiveSessions(token, nextSession)

  sendJson(res, 200, {
    token,
    username,
    csrfToken,
    expiresInMs: SESSION_TTL_MS,
    singleSessionEnforced: true,
    replacedSessionCount,
  })
}))

app.get('/api/admin/session', requireSession, asyncHandler(async (req, res) => {
  sendJson(res, 200, {
    ok: true,
    username: req.session.username,
    expiresAt: req.session.expiresAt,
    singleSessionEnforced: true,
  })
}))

app.get('/api/admin/auth-logs', requireSession, asyncHandler(async (_req, res) => {
  const logs = await readJsonFile(AUTH_LOG_FILE, [])
  const items = Array.isArray(logs) ? logs.slice().reverse() : []
  sendJson(res, 200, { items })
}))

app.get('/api/admin/properties', requireSession, asyncHandler(async (_req, res) => {
  sendJson(res, 200, { items: propertiesCache })
}))

app.post(
  '/api/admin/property-images',
  requireSession,
  requireCsrfToken,
  withRateLimit('admin-property-write', ADMIN_MUTATION_RATE_LIMIT_MAX, ADMIN_MUTATION_RATE_LIMIT_WINDOW_MS),
  asyncHandler(async (req, res) => {
    const body = getJsonBody(req)
    const uploadedImage = parseUploadedPropertyImage(body)
    const propertyFolder = buildPropertyUploadFolderName(body)
    const fileName = `${Date.now()}-${randomBytes(6).toString('hex')}-${uploadedImage.safeStem}.${uploadedImage.extension}`
    const folderPath = path.join(PROPERTY_UPLOADS_DIR, propertyFolder)
    const filePath = path.join(folderPath, fileName)
    const publicPath = `${PROPERTY_UPLOAD_BASE_PATH}/${propertyFolder}/${fileName}`

    await fs.mkdir(folderPath, { recursive: true })
    await fs.writeFile(filePath, uploadedImage.buffer)

    sendJson(res, 201, {
      item: {
        fileName,
        folder: propertyFolder,
        path: publicPath,
        url: buildPublicAssetUrl(req, publicPath),
      },
    })
  }),
)

app.post(
  '/api/admin/properties',
  requireSession,
  requireCsrfToken,
  withRateLimit('admin-property-write', ADMIN_MUTATION_RATE_LIMIT_MAX, ADMIN_MUTATION_RATE_LIMIT_WINDOW_MS),
  asyncHandler(async (req, res) => {
    const property = sanitizeProperty(getJsonBody(req))
    const validationError = validateProperty(property)
    if (validationError) {
      sendJson(res, 400, { message: validationError })
      return
    }

    propertiesCache.push(property)
    await persistPropertiesCache()

    sendJson(res, 201, { item: property })
  }),
)

app.put(
  '/api/admin/properties/:id',
  requireSession,
  requireCsrfToken,
  withRateLimit('admin-property-write', ADMIN_MUTATION_RATE_LIMIT_MAX, ADMIN_MUTATION_RATE_LIMIT_WINDOW_MS),
  asyncHandler(async (req, res) => {
    const id = parseRoutePropertyId(req.params.id)
    const index = propertiesCache.findIndex((item) => item.id === id)
    if (index === -1) {
      sendJson(res, 404, { message: 'Property not found' })
      return
    }

    const updated = sanitizeProperty(getJsonBody(req), propertiesCache[index])
    const validationError = validateProperty(updated)
    if (validationError) {
      sendJson(res, 400, { message: validationError })
      return
    }

    propertiesCache[index] = updated
    await persistPropertiesCache()
    sendJson(res, 200, { item: updated })
  }),
)

app.delete(
  '/api/admin/properties/:id',
  requireSession,
  requireCsrfToken,
  withRateLimit('admin-property-write', ADMIN_MUTATION_RATE_LIMIT_MAX, ADMIN_MUTATION_RATE_LIMIT_WINDOW_MS),
  asyncHandler(async (req, res) => {
    const id = parseRoutePropertyId(req.params.id)
    const index = propertiesCache.findIndex((item) => item.id === id)
    if (index === -1) {
      sendJson(res, 404, { message: 'Property not found' })
      return
    }

    const [removed] = propertiesCache.splice(index, 1)
    await persistPropertiesCache()
    sendJson(res, 200, { item: removed })
  }),
)

app.post(
  '/api/send-application-email',
  withRateLimit('application-form', FORM_RATE_LIMIT_MAX, FORM_RATE_LIMIT_WINDOW_MS),
  asyncHandler(async (req, res) => {
    const form = validateApplicationForm(getJsonBody(req))
    const formsEmail = process.env.FORMS_EMAIL || 'admin@afcsme.com'
    const result = await sendApplicationEmail(form, formsEmail)

    await handleEmailResponse(res, result, {
      email: form.email,
      fullName: form.fullName,
      type: 'application',
    })
  }),
)

app.post(
  '/api/send-contact-email',
  withRateLimit('contact-form', FORM_RATE_LIMIT_MAX, FORM_RATE_LIMIT_WINDOW_MS),
  asyncHandler(async (req, res) => {
    const form = validateContactForm(getJsonBody(req))
    const formsEmail = process.env.FORMS_EMAIL || 'admin@afcsme.com'
    const result = await sendContactEmail(form, formsEmail)

    await handleEmailResponse(res, result, {
      email: form.email,
      fullName: form.fullName,
      type: 'contact',
    })
  }),
)

app.post(
  '/api/send-inquiry-email',
  withRateLimit('inquiry-form', FORM_RATE_LIMIT_MAX, FORM_RATE_LIMIT_WINDOW_MS),
  asyncHandler(async (req, res) => {
    const form = validateInquiryForm(getJsonBody(req))
    const inquiriesEmail = process.env.INQUIRIES_EMAIL || 'inquiries@afcsme.com'
    const result = await sendInquiryEmail(form, inquiriesEmail)

    await handleEmailResponse(res, result, {
      email: form.email,
      fullName: form.fullName,
      type: 'inquiry',
    })
  }),
)

app.post(
  '/api/send-foreclosed-property-email',
  withRateLimit('foreclosed-form', FORM_RATE_LIMIT_MAX, FORM_RATE_LIMIT_WINDOW_MS),
  asyncHandler(async (req, res) => {
    const form = validateForeclosedPropertyForm(getJsonBody(req))
    const foreclosedEmail = process.env.FORECLOSED_PROPERTIES_EMAIL || 'josephleo.flores@afcsme.com.ph'
    const result = await sendForeclosedPropertyEmail(form, foreclosedEmail)

    await handleEmailResponse(res, result, {
      email: form.email,
      fullName: form.fullName,
      type: 'foreclosed-property',
    })
  }),
)

for (const [legacyPath, canonicalPath] of SEO_REDIRECTS) {
  app.get(legacyPath, (req, res, next) => {
    // Express matches trailing-slash routes loosely by default, so
    // "/about/" also matches "/about". Skip redirects that would point the
    // request back to the exact same path and let the SPA handler continue.
    if (req.path === canonicalPath) {
      next()
      return
    }

    res.redirect(301, canonicalPath)
  })
}

app.get('/projects/:slug', (_req, res) => {
  res.redirect(301, '/services/')
})

app.get('/robots.txt', (req, res) => {
  const baseUrl = getPublicSiteBaseUrl(req)
  const content = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
  ].join('\n')

  res.type('text/plain')
  res.send(content)
})

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getPublicSiteBaseUrl(req)
  res.type('application/xml')
  res.send(buildSitemapXml(baseUrl))
})

if (HAS_CLIENT_BUILD) {
  app.use(express.static(CLIENT_DIST_DIR, {
    index: false,
    maxAge: NODE_ENV === 'production' ? '1h' : 0,
  }))

  app.get('/', asyncHandler(async (req, res) => {
    await sendClientAppShell(req, res)
  }))

  app.get(/^(?!\/api(?:\/|$)).*/, asyncHandler(async (req, res, next) => {
    if (req.method !== 'GET' || !shouldServeSpaShell(req)) {
      next()
      return
    }

    await sendClientAppShell(req, res)
  }))
} else {
  app.get('/', (_req, res) => {
    sendJson(res, 200, {
      message: 'AFC SME backend is running.',
      health: '/api/health',
    })
  })
}

app.use((req, _res, next) => {
  next(makeHttpError(404, 'Route not found'))
})

app.use((error, req, res, _next) => {
  if (error?.type === 'entity.parse.failed') {
    sendJson(res, 400, { message: 'Invalid JSON body.' })
    return
  }

  if (error?.type === 'entity.too.large') {
    sendJson(res, 413, { message: 'Request payload too large.' })
    return
  }

  const statusCode = Number(error?.statusCode) || 500
  if (statusCode >= 500) {
    console.error(error)
  }
  const message = statusCode === 500 ? 'Server error' : error.message
  sendJson(res, statusCode, { message }, error?.headers || {})
})

export async function start() {
  await bootstrapData()

  const pruneTimer = setInterval(() => {
    pruneExpiredSessions().catch((error) => {
      console.error('Failed to prune expired sessions:', error)
    })
  }, SESSION_PRUNE_INTERVAL_MS)
  pruneTimer.unref?.()

  return app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend API running on port ${PORT}`)
    console.log(`Using data directory: ${DATA_DIR}`)
  })
}

start().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
