import { profile } from '../data/portfolio.js'

const PROCESS_ENV = typeof process !== 'undefined' && process.env ? process.env : {}
const IMPORT_META_ENV = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {}
const VERCEL_PRODUCTION_URL = PROCESS_ENV.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${PROCESS_ENV.VERCEL_PROJECT_PRODUCTION_URL}`
  : ''
const VERCEL_DEPLOYMENT_URL = PROCESS_ENV.VERCEL_URL ? `https://${PROCESS_ENV.VERCEL_URL}` : ''

const ENV_SITE_URL =
  IMPORT_META_ENV.VITE_SITE_URL ||
  PROCESS_ENV.VITE_SITE_URL ||
  VERCEL_PRODUCTION_URL ||
  VERCEL_DEPLOYMENT_URL ||
  'https://portfolio.local'

const SITE_URL = ENV_SITE_URL.replace(/\/+$/, '')
const DEFAULT_OG_IMAGE_PATH = '/favicon.ico'
const SITE_NAME = `${profile.name} Portfolio`
const DESCRIPTION =
  'Portfolio of Jon Renzo Policarpio, a Website Developer and IT Supervisor focused on business websites, internal tools, workflow improvement, QA, implementation, and support coordination.'

function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return SITE_URL
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`
}

export function getSeoConfig() {
  const canonicalUrl = toAbsoluteUrl('/')
  const imageUrl = toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH)

  return {
    siteName: SITE_NAME,
    title: 'Jon Renzo Policarpio | Website Developer & IT Supervisor',
    description: DESCRIPTION,
    canonicalUrl,
    imageUrl,
    robots: 'index,follow',
    twitterCard: 'summary',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        jobTitle: profile.role,
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'PH',
        },
        url: SITE_URL,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
        description: DESCRIPTION,
      },
    ],
  }
}

export { SITE_URL }
