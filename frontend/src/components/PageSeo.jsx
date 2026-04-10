import { useEffect } from 'react'
import { getSeoConfig } from '../lib/seo'

function setMetaTag(attributeName, attributeValue, content) {
  if (!content) return

  let element = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attributeName, attributeValue)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function setLinkTag(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }

  element.setAttribute('href', href)
}

export default function PageSeo() {
  useEffect(() => {
    const seo = getSeoConfig()

    document.title = seo.title
    setMetaTag('name', 'description', seo.description)
    setMetaTag('name', 'robots', seo.robots)
    setMetaTag('property', 'og:type', 'website')
    setMetaTag('property', 'og:site_name', seo.siteName)
    setMetaTag('property', 'og:title', seo.title)
    setMetaTag('property', 'og:description', seo.description)
    setMetaTag('property', 'og:url', seo.canonicalUrl)
    setMetaTag('property', 'og:image', seo.imageUrl)
    setMetaTag('name', 'twitter:card', seo.twitterCard)
    setMetaTag('name', 'twitter:title', seo.title)
    setMetaTag('name', 'twitter:description', seo.description)
    setMetaTag('name', 'twitter:image', seo.imageUrl)
    setLinkTag('canonical', seo.canonicalUrl)

    let structuredDataScript = document.head.querySelector('script[data-seo-jsonld="true"]')
    if (!structuredDataScript) {
      structuredDataScript = document.createElement('script')
      structuredDataScript.setAttribute('type', 'application/ld+json')
      structuredDataScript.setAttribute('data-seo-jsonld', 'true')
      document.head.appendChild(structuredDataScript)
    }

    structuredDataScript.textContent = JSON.stringify(seo.structuredData)
  }, [])

  return null
}
