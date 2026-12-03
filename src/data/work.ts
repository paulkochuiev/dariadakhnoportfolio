import type { WorkPlace } from '../types'

// Entries without a `src` render as labelled grey placeholders.
export const work: WorkPlace[] = [
  {
    name: 'Growe',
    href: 'https://growe.com',
    blurb:
      'Global creative and marketing agency. As senior graphic & marketing designer I led the full redesign of the HR brand for 1000+ employees — identity, design system, and multi-channel rollout. (Jun 2024 — now)',
    image: { label: 'Growe', src: '/growe-logo.svg' },
    logoBackground: '#ededed',
  },
  {
    name: 'Growe Talents',
    href: 'https://growetalents.com',
    blurb:
      'Recruitment agency. Led the project end to end and built its entire visual identity from scratch. (Oct 2025 — now)',
    image: { label: 'Growe Talents', src: '/growe-talents-logo.svg' },
    logoBackground: '#ededed',
    logoScale: 1.2,
  },
  {
    name: 'Selzy',
    href: 'https://selzy.com',
    blurb:
      'Email-marketing platform. Built the full visual system for a new product and localized social media for the EU and LATAM markets. (2022–2024)',
    image: { label: 'Selzy', src: '/selzy-logo.svg' },
    logoBackground: '#ededed',
    logoScale: 0.8,
  },
  {
    name: 'UniSender',
    href: 'https://www.unisender.com',
    blurb:
      'Email service. Motion and GIFs for campaigns, the identity for the FULL BRAND podcast, and illustrations for an anti-burnout course. (2021–2022)',
    image: { label: 'UniSender', src: '/unisender-logo.svg' },
    logoBackground: '#ededed',
  },
  {
    name: 'Proove',
    href: 'https://prooveglobal.com',
    blurb:
      'Consumer electronics brand. Launched its packaging identity, still in use today, plus launch advertising, 50+ phone case illustrations, photoshoots, and sticker packs. (2020–2021)',
    image: { label: 'Proove', src: '/proove-logo.svg' },
    logoBackground: '#ededed',
    logoScale: 0.8,
  },
  {
    name: 'MIRS',
    href: 'https://mirs.com.ua/en',
    blurb:
      'HoReCa tableware distributor. Catalogs, packaging, and B2B materials for a wide product range. (2018–2019)',
    image: { label: 'MIRS', src: '/mirs-logo.svg' },
    logoBackground: '#ededed',
    logoScale: 0.8,
  },
]
