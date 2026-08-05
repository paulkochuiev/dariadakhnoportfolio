import type { Profile } from '../types'

// All page copy lives here so it can be edited in one place.
export const profile: Profile = {
  name: 'daria dakhno',

  intro:
    'Hi! I’m a senior graphic designer with 7+ years of experience in brand identity, marketing design, and motion. I create complete visual systems — from concept to execution — across digital, print, and animated formats.',

  portrait: { label: 'Daria Dakhno', src: '/portrait.jpg' },

  // Reveal on hover over each tile. `.mp4` plays as a silent loop, anything else is a still.
  heroTiles: [
    { label: 'Budapest at night', src: '/hero-1.jpg' },
    { label: 'cat', src: '/hero-cat.mp4' },
    { label: 'Copenhagen harbour', src: '/hero-3.jpg' },
    { label: 'spring in a leather jacket', src: '/hero-4.jpg' },
  ],

  whatIDo: [
    [
      'Brand & Identity',
      'Marketing Design',
      'Motion Graphics',
      'Commercial Illustration',
      'Design Systems',
    ],
    ['Graphic Design', 'Digital Marketing', 'UX/UI', 'Prototyping', 'Figma'],
  ],

  howIWork: [
    'I build complete visual systems, from concept to execution',
    'I combine a strategic mindset with refined visual craft',
    'I design across digital, print, and animated formats',
    'I localize and adapt identities for EU and LATAM markets',
    'I care about recognition, emotion, and measurable growth',
    'I move fast from campaigns to landing pages, social, and motion',
    'I quickly learn tools I don’t know yet',
    'I work with AI generation for video and motion',
  ],

  personal: [
    { label: 'Based in Warsaw, Poland', marginTop: 9, marginLeft: 0 },
    { label: '7+ years in design', marginTop: 24, marginLeft: -10 },
    { label: 'English: full professional', marginTop: 2, marginLeft: 24 },
    { label: 'Russian & Ukrainian: native', marginTop: 19, marginLeft: -18 },
    { label: 'Bachelor in Law', marginTop: 34, marginLeft: 10 },
    { label: 'Commercial Illustration', marginTop: 10, marginLeft: -24 },
    { label: 'Motion & illustration', marginTop: 28, marginLeft: 30 },
    { label: 'Fashion-bag genius — guesses any brand', marginTop: 5, marginLeft: -14 },
    { label: 'Coffee before pixels', marginTop: 23, marginLeft: 18 },
    { label: 'Loves borscht (no meat)', marginTop: 12, marginLeft: -16 },
    { label: 'Remote / hybrid', marginTop: 38, marginLeft: 26 },
  ],

  contacts: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/dariadakhno/',
      hoverBg: '#1a45ff',
    },
    {
      label: 'Behance',
      href: 'https://www.behance.net/dariadakhno',
      hoverBg: '#00bcd4',
    },
    {
      label: 'daria1dahno@gmail.com',
      href: 'mailto:daria1dahno@gmail.com',
      hoverBg: '#ffd60a',
      hoverFg: '#000',
    },
    {
      label: 'Download CV',
      href: '/Daria_Dakhno_Senior_Graphic_Marketing_Designer.pdf',
      hoverBg: '#00c853',
      download: true,
    },
  ],

  phone: { label: '+48 572 647 461', href: 'tel:+48572647461' },
}
