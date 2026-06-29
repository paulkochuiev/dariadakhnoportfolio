import type { Profile } from '../types'

// All page content lives here so copy can be edited in one place.
// Items marked `placeholder: true` are drafts to confirm/replace with Daria.
export const profile: Profile = {
  name: 'Daria Dakhno',

  nav: [
    { label: 'me', href: '#', active: true },
    { label: 'projects', href: '#' }, // projects page comes later
  ],

  intro: [
    "Hi! I'm a senior graphic designer with 7+ years in brand",
    'identity, marketing design and motion. I create complete',
    'visual systems — from concept to execution — across',
    'digital, print and animation, combining strategy and craft',
    'to build recognition, emotion and measurable growth.',
  ],

  portrait: {
    src: '/portrait.jpg',
    alt: 'Daria Dakhno',
  },

  whatIDo: [
    'Brand identity',
    'Guidelines & design systems',
    'Marketing creatives',
    'Social media design',
    'Motion & GIF',
    'Commercial illustration',
    'Packaging',
    'Landing pages',
    'Presentations',
    'Art direction',
  ],

  howIWork: [
    'I start from strategy and clear positioning, then design.',
    'I build complete systems — from concept to execution.',
    'I localize work across markets (EU & LATAM experience).',
    'I design for measurable growth: recognition, engagement, retention.',
    'I adapt fast and plug into new teams and processes with ease.',
    'I value clear, constructive feedback — it helps everyone grow.',
  ],

  pills: [
    { label: 'Based in Warsaw', offset: 0 },
    { label: 'Originally from Odessa', offset: 120 },
    { label: 'Bachelor’s degree in Law', offset: 40 },
    { label: 'English · Russian · Ukrainian', offset: 220 },
    { label: '7+ years in design', offset: 80 },
    { label: 'Commercial illustration grad', offset: 300 },
    { label: 'Cinema lover', offset: 60, placeholder: true },
    { label: 'Traveler', offset: 260, placeholder: true },
    { label: 'Cat person 🐱', offset: 140, placeholder: true },
  ],

  contacts: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dariadakhno/' },
    { label: 'Behance', href: '#' }, // add real link
    { label: 'Instagram', href: '#' }, // add real link
    { label: 'hello@dariadakhno.com', href: 'mailto:hello@dariadakhno.com' }, // placeholder email
  ],
}
