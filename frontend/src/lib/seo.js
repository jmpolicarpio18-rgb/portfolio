import { profile } from '../data/portfolio.js'

const ENV_SITE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.VITE_SITE_URL) ||
  'https://portfolio.local'

const SITE_URL = ENV_SITE_URL.replace(/\/+$/, '')
const DEFAULT_OG_IMAGE_PATH = '/favicon.ico'
const SITE_NAME = `${profile.name} Portfolio`
const DESCRIPTION =
  'Portfolio of Jon Renzo Policarpio, a software developer and tester building simple websites, internal tools, and practical business utilities.'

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
    title: `${profile.name} | ${profile.role}`,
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
