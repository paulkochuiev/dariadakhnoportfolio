import { useEffect } from 'react'
import { SITE_URL, type PageMeta } from '../data/seo'

/** Reuses the tag index.html already ships, or creates it on first call. */
function setMeta(key: 'name' | 'property', value: string, content: string) {
  const selector = `meta[${key}="${value}"]`
  let tag = document.head.querySelector<HTMLMetaElement>(selector)

  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(key, value)
    document.head.appendChild(tag)
  }

  tag.setAttribute('content', content)
}

/**
 * Keeps the head in step with the route, so the two pages get separate results
 * in search instead of sharing the home page's. Google runs JS and picks this
 * up; social crawlers don't, which is why index.html keeps a static copy.
 *
 * Takes its values as an argument rather than reading the router, so pages stay
 * renderable outside a Router — several of their tests do exactly that.
 */
export function useDocumentMeta({ title, description, path }: PageMeta) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`

    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [title, description, path])
}
