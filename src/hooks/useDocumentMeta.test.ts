import { renderHook } from '@testing-library/react'
import { useDocumentMeta } from './useDocumentMeta'
import { SITE_URL, seo } from '../data/seo'

const content = (selector: string) =>
  document.head.querySelector(selector)?.getAttribute('content')

describe('useDocumentMeta', () => {
  beforeEach(() => {
    document.head.innerHTML = ''
  })

  it('sets the document title from the page', () => {
    renderHook(() => useDocumentMeta(seo.projects))

    expect(document.title).toBe('Projects — Daria Dakhno')
  })

  it('creates the description tag when the head has none', () => {
    renderHook(() => useDocumentMeta(seo.home))

    expect(content('meta[name="description"]')).toBe(seo.home.description)
  })

  it('reuses the tag index.html already ships instead of adding a second one', () => {
    document.head.innerHTML =
      '<meta name="description" content="the static one" />'

    renderHook(() => useDocumentMeta(seo.projects))

    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1)
    expect(content('meta[name="description"]')).toBe(seo.projects.description)
  })

  it('points canonical and og:url at the page path, not the site root', () => {
    renderHook(() => useDocumentMeta(seo.projects))

    const canonical = document.head
      .querySelector('link[rel="canonical"]')
      ?.getAttribute('href')
    expect(canonical).toBe(`${SITE_URL}/projects`)
    expect(content('meta[property="og:url"]')).toBe(`${SITE_URL}/projects`)
  })

  it('mirrors title and description into the og tags', () => {
    renderHook(() => useDocumentMeta(seo.home))

    expect(content('meta[property="og:title"]')).toBe(seo.home.title)
    expect(content('meta[property="og:description"]')).toBe(seo.home.description)
  })

  it('swaps every tag when the route changes', () => {
    const { rerender } = renderHook((page) => useDocumentMeta(page), {
      initialProps: seo.home,
    })

    rerender(seo.projects)

    expect(document.title).toBe(seo.projects.title)
    expect(content('meta[name="description"]')).toBe(seo.projects.description)
    expect(content('meta[property="og:url"]')).toBe(`${SITE_URL}/projects`)
  })
})
