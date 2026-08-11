import type { Highlight, Project } from '../types'

export const projects: Project[] = [
  {
    slug: 'fem',
    title: 'FEM. International leadership program.',
    titleLines: ['FEM.', 'International leadership program.'],
    tags: [
      { label: 'Brand Identity', hoverBg: '#5957e2' },
      { label: 'Art Direction', hoverBg: '#fe6da4' },
      { label: 'Merch Design', hoverBg: '#2a6fdb' },
    ],
    cover: { label: 'FEM', src: '/fem/11.webp', width: 1920, height: 1080 },
    coverHover: {
      label: 'FEM logo',
      src: '/fem/13.webp',
      width: 1920,
      height: 1080,
    },
    about: [
      'FEM is an international leadership program designed for teenage girls aged 13–17. It provides a safe and inspiring space where young girls can develop leadership qualities, connect with peers worldwide, and become active participants in global society.',
    ],
    slots: Array.from({ length: 13 }, (_, i) => ({
      label: `FEM slide ${i + 1}`,
      src: `/fem/${i + 1}.webp`,
    })),
  },
  {
    slug: 'borsch-market',
    title: 'Borsch Market. Local farm shop.',
    titleLines: ['Borsch Market.', 'Local farm shop.'],
    tags: [
      { label: 'Brand Identity', hoverBg: '#1f7a45' },
      { label: 'Illustration', hoverBg: '#e2452b' },
      { label: 'Merch Design', hoverBg: '#6b6fd0' },
    ],
    cover: {
      label: 'Borsch Market',
      src: '/borsch/cover.jpg',
      width: 1200,
      height: 684,
    },
    coverHover: {
      label: 'Borsch Market outdoor ads',
      src: '/borsch/5.jpg',
      width: 1600,
      height: 1120,
    },
    about: [
      'What is a Borsch Market? It’s a local shop with local farm products! Our goal was not only to refresh the external appearance of brand but also to create a recognizable and appealing identity that reflects the values of store and attracts new customers.',
    ],
    // Mixed formats: the animated slides stay GIF, the stills are JPEG.
    slots: [
      { label: 'Borsch Market slide 1', src: '/borsch/1.gif' },
      { label: 'Borsch Market slide 2', src: '/borsch/2.gif' },
      { label: 'Borsch Market slide 3', src: '/borsch/3.jpg' },
      { label: 'Borsch Market slide 4', src: '/borsch/4.gif' },
      { label: 'Borsch Market slide 5', src: '/borsch/5.jpg' },
      { label: 'Borsch Market slide 6', src: '/borsch/6.jpg' },
      { label: 'Borsch Market slide 7', src: '/borsch/7.jpg' },
      { label: 'Borsch Market slide 8', src: '/borsch/8.jpg' },
      { label: 'Borsch Market slide 9', src: '/borsch/9.jpg' },
      { label: 'Borsch Market slide 10', src: '/borsch/10.gif' },
    ],
  },
  {
    slug: 'we-people',
    title: 'We People. Internal podcast.',
    titleLines: ['We People.', 'Internal podcast.'],
    tags: [
      { label: 'Concept', hoverBg: '#7d5cf5' },
      { label: 'Art Direction', hoverBg: '#ff1fa8' },
      { label: 'Brand Identity', hoverBg: '#2b2be8' },
      { label: 'Visual System', hoverBg: '#7d5cf5' },
      { label: 'Cover Design', hoverBg: '#ff1fa8' },
      { label: 'Promotional Assets', hoverBg: '#2b2be8' },
    ],
    cover: {
      label: 'We People',
      src: '/wepeople/1.jpg',
      width: 1600,
      height: 1078,
    },
    coverHover: {
      label: 'We People merch',
      src: '/wepeople/10.jpg',
      width: 1600,
      height: 900,
    },
    about: [
      'Visual identity for We People, an internal podcast where colleagues share their passions and personal stories beyond their job titles.',
      'A bold, approachable look built on digital collage — vibrant colors, playful stickers, layered graphics. A simple speech-bubble logo keeps the system scalable across episode covers, promo materials, and internal comms.',
    ],
    // Slides 2, 4, 6 and 9 are animated; slide 9 has its GIF composited in place.
    slots: [
      { label: 'We People slide 1', src: '/wepeople/1.jpg' },
      { label: 'We People slide 2', src: '/wepeople/2.mp4' },
      { label: 'We People slide 3', src: '/wepeople/3.jpg' },
      { label: 'We People slide 4', src: '/wepeople/4.mp4' },
      { label: 'We People slide 5', src: '/wepeople/5.jpg' },
      { label: 'We People slide 6', src: '/wepeople/6.mp4' },
      { label: 'We People slide 7', src: '/wepeople/7.jpg' },
      { label: 'We People slide 8', src: '/wepeople/8.jpg' },
      { label: 'We People slide 9', src: '/wepeople/9.mp4' },
      { label: 'We People slide 10', src: '/wepeople/10.jpg' },
      { label: 'We People slide 11', src: '/wepeople/11.jpg' },
    ],
  },
  {
    slug: 'vesk',
    title: 'VESK. Hand balm.',
    titleLines: ['VESK.', 'Hand balm.'],
    tags: [
      { label: 'Brand Identity', hoverBg: '#b4552a' },
      { label: 'Art Direction', hoverBg: '#4a5a3a' },
      { label: 'Packaging Design', hoverBg: '#35617f' },
      { label: 'Visual System', hoverBg: '#b4552a' },
      { label: 'Campaign Design', hoverBg: '#4a5a3a' },
    ],
    cover: {
      label: 'VESK moss & cedarwood',
      src: '/vesk/9.webp',
      width: 1920,
      height: 1288,
    },
    coverHover: {
      label: 'VESK wordmark in balm',
      src: '/vesk/1.webp',
      width: 1920,
      height: 1104,
    },
    about: [
      'Visual identity and packaging system for VESK, a contemporary hand balm brand inspired by sensory fragrances and everyday rituals. The collection features three scent worlds: Orange Blossom & Wet Concrete, Moss & Cedarwood, and Sea Salt & Bergamot.',
      'The identity combines minimal typography, tactile textures, atmospheric photography, and a restrained color palette, creating a refined yet distinctive visual language for each fragrance while keeping the collection cohesive.',
      'Art direction for the product photography and launch visuals leans on soft focus, natural elements, and cinematic lighting to create an intimate, sensory mood.',
      'The final identity positions VESK as a modern, design-led beauty brand with a flexible visual system across packaging, campaigns, and digital communications.',
    ],
    slots: Array.from({ length: 12 }, (_, i) => ({
      label: `VESK slide ${i + 1}`,
      src: `/vesk/${i + 1}.webp`,
    })),
  },
]

export const highlights: Highlight[] = [
  {
    label: 'Borsch Market tote',
    src: '/borsch/8.jpg',
    slug: 'borsch-market',
    ratio: '3 / 4',
  },
  // Slide 7 is a two-up campaign spread; its halves are split apart on purpose.
  {
    label: 'VESK sea salt & bergamot portrait',
    src: '/vesk/campaign-portrait.webp',
    slug: 'vesk',
    ratio: '960 / 1284',
  },
  {
    label: 'We People podcast opener',
    src: '/wepeople/2.mp4',
    slug: 'we-people',
    ratio: '16 / 9',
  },
  // Slide 11 is letterboxed on black; this is the notebook spread lifted out of it.
  {
    label: 'VESK fragrance notebook',
    src: '/vesk/notebook.webp',
    slug: 'vesk',
    ratio: '1368 / 1021',
  },
  // Left panel of slide 10, cropped away from the laptop next to it.
  {
    label: 'We People headphones',
    src: '/wepeople/headphones.jpg',
    slug: 'we-people',
    ratio: '901 / 995',
  },
  {
    label: 'VESK sea salt & bergamot stones',
    src: '/vesk/campaign-stones.webp',
    slug: 'vesk',
    ratio: '959 / 1284',
  },
  // The title animation cuts between five backdrops; this is its plum frame.
  {
    label: 'Borsch Market plums',
    src: '/borsch/plums.jpg',
    slug: 'borsch-market',
    ratio: '16 / 9',
  },
  {
    label: 'VESK orange blossom & wet concrete',
    src: '/vesk/5.webp',
    slug: 'vesk',
    ratio: '1920 / 1277',
  },
]
