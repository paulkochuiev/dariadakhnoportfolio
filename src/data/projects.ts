import type { MosaicItem, Project } from '../types'

export const projects: Project[] = [
  {
    slug: 'selzy',
    title: 'Selzy. Email marketing platform.',
    titleLines: ['Selzy.', 'Email marketing platform.'],
    tags: [
      { label: 'Brand Identity', hoverBg: '#34c759' },
      { label: 'Marketing Design', hoverBg: '#ff4d9d' },
    ],
    cover: { label: 'selzy cover' },
    slots: [
      { label: 'selzy 01' },
      { label: 'selzy 02' },
      { label: 'selzy 03' },
      { label: 'selzy 04' },
    ],
  },
  {
    slug: 'proove',
    title: 'Ncase — Proove. Gadget accessories.',
    titleLines: ['Ncase — Proove.', 'Gadget accessories.'],
    tags: [
      { label: 'Branding', hoverBg: '#2a6fdb' },
      { label: 'Packaging', hoverBg: '#7a3cff' },
      { label: 'Art Direction', hoverBg: '#ff6a2b' },
    ],
    cover: { label: 'proove cover' },
    slots: [
      { label: 'proove 01' },
      { label: 'proove 02' },
      { label: 'proove 03' },
      { label: 'proove 04' },
    ],
  },
  {
    slug: 'solidarity',
    title: 'Solidarity in Action. Nonprofit platform.',
    titleLines: ['Solidarity in Action.', 'Nonprofit platform.'],
    tags: [
      { label: 'UX/UI', hoverBg: '#34c759' },
      { label: 'Web Design', hoverBg: '#ff4d9d' },
      { label: 'Typography', hoverBg: '#2a6fdb' },
    ],
    cover: { label: 'solidarity' },
    slots: [
      { label: 'solidarity 01' },
      { label: 'solidarity 02' },
      { label: 'solidarity 03' },
      { label: 'solidarity 04' },
    ],
  },
]

export const mosaic: MosaicItem[] = [
  { label: 'growe campaign', height: 340 },
  { label: 'selzy system', height: 420 },
  { label: 'full brand podcast', height: 280 },
  { label: 'anti-burnout course', height: 300 },
  { label: 'proove packaging', height: 300 },
  { label: 'sticker packs', height: 260 },
  { label: 'motion / gif', height: 440 },
  { label: 'landing pages', height: 320 },
  { label: 'social media', height: 240 },
  { label: 'email templates', height: 360 },
  { label: 'illustration', height: 380 },
  { label: 'brand guidelines', height: 280 },
  { label: 'podcast identity', height: 300 },
  { label: 'catalogs', height: 400 },
  { label: 'ui kit', height: 300 },
]
