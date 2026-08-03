import type { WorkPlace } from '../types'

// Cards show `image` at rest and swap to `hoverImage` on hover.
// Entries without a `src` render as labelled grey placeholders.
export const work: WorkPlace[] = [
  {
    name: 'Growe',
    href: 'https://growe.com',
    blurb:
      'Global creative and marketing agency. As senior graphic & marketing designer I work on brand strategy and visual communication across the product. (Jun 2024 — now)',
    image: { label: 'Growe', src: '/growe-logo.svg' },
    logoBackground: '#000',
    hoverImage: { label: 'growe campaign' },
  },
  {
    name: 'Selzy',
    href: 'https://selzy.com',
    blurb:
      'Email-marketing platform. Built the full visual system for a new product and localized social media for the EU and LATAM markets. (2022–2024)',
    image: { label: 'Selzy', src: '/selzy-logo.svg' },
    logoBackground: '#ededed',
    hoverImage: { label: 'selzy system' },
  },
  {
    name: 'UniSender',
    href: 'https://www.unisender.com',
    blurb:
      'Email service. Motion and GIFs for campaigns, the identity for the FULL BRAND podcast, and illustrations for an anti-burnout course. (2021–2022)',
    image: { label: 'UniSender', src: '/unisender-logo.svg' },
    logoBackground: '#ededed',
    hoverImage: { label: 'full brand podcast' },
  },
  {
    name: 'Ncase — Proove',
    href: 'https://proove.com.ua',
    blurb:
      'Gadget accessories. Launched the Proove sub-brand: packaging, advertising, photoshoots, and sticker packs. (2020–2021)',
    image: { label: 'Ncase — Proove', src: '/proove-logo.svg' },
    logoBackground: '#ededed',
    hoverImage: { label: 'proove packaging' },
  },
  {
    name: 'MIRS',
    href: 'https://mirs.com.ua/en',
    blurb:
      'HoReCa tableware distributor. Catalogs, packaging, and B2B materials for a wide product range. (2018–2019)',
    image: { label: 'MIRS', src: '/mirs-logo.svg' },
    logoBackground: '#ededed',
    hoverImage: { label: 'catalogs & packaging' },
  },
  {
    name: 'Solidarity in Action',
    href: 'https://www.google.com/search?q=Solidarity+in+Action+Ukraine',
    blurb:
      'Volunteer UX/UI designer. Full UX/UI for the organization’s official site — information architecture, UI, typography, and mobile adaptation.',
    image: { label: 'website' },
    hoverImage: { label: 'mobile' },
  },
]
