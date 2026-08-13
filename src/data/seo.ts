// The apex 308-redirects to www, so www is the URL that actually answers 200 —
// canonical has to name that one, not the redirect.
export const SITE_URL = 'https://www.dariadakhno.com'

export interface PageMeta {
  title: string
  description: string
  /** Route path, joined onto SITE_URL for canonical and og:url. */
  path: string
}

// index.html carries the home entries statically: social crawlers never run JS,
// so those are the only ones LinkedIn and friends will ever read.
export const seo: Record<'home' | 'projects', PageMeta> = {
  home: {
    title: 'Daria Dakhno — Senior Brand & Marketing Designer',
    description:
      'Senior brand & marketing designer, 7+ years. Brand identity, marketing design, motion, and AI-produced video for brands across Europe and LATAM.',
    path: '/',
  },
  projects: {
    title: 'Projects — Daria Dakhno',
    description:
      'Selected work — AI-produced video, brand identity, packaging, and campaign design for AI Agents, VESK, FEM, Borsch Market, and We People.',
    path: '/projects',
  },
}
