import type { Highlight, Project } from '../types'

export const projects: Project[] = [
  {
    slug: 'ai-agents',
    coverRatio: '2 / 1',
    title: 'AI Agents. Internal communications.',
    titleLines: ['AI Agents.', 'Internal communications.'],
    tags: [
      { label: 'Research', hoverBg: '#1b6fb8' },
      { label: 'Creative Concept', hoverBg: '#2f9e6e' },
      { label: 'AI Character Design', hoverBg: '#5b46c9' },
      { label: 'Art Direction', hoverBg: '#1b6fb8' },
      { label: 'Video Production', hoverBg: '#2f9e6e' },
    ],
    cover: {
      label: 'AI agents announcement',
      src: '/ai/1.webp',
      width: 1920,
      height: 960,
    },
    coverHover: {
      label: 'AI agents together',
      src: '/ai/4.webp',
      width: 1920,
      height: 960,
    },
    about: [
      'A pair of AI assistant characters for internal communications, built to make corporate content more engaging, recognizable, and emotionally expressive.',
      'The project started with employee research. A survey mapped what people expected and responded to, and those findings shaped both personalities and the visual direction. A key goal was two contrasting characters, each carrying a different communication style.',
      'The first is a female robot, composed and serious. Her identity draws on Mavka, a mystical figure from Ukrainian folklore tied to nature, reinterpreted through a futuristic lens — a sleek robotic build with botanical detail, green accents, and a calm, mysterious presence.',
      'The second agent is her playful counterpart: friendly, expressive, approachable. Soft fluffy form, bright expressions, and exaggerated proportions carry the warmth.',
      'The video content featuring both characters was produced alongside the design, keeping them legible as one AI universe while holding their personalities apart.',
    ],
    // Still, both films, still — the two videos sit together in the middle.
    slots: [
      { label: 'AI agents announcement', src: '/ai/1.webp' },
      { label: 'AI agents reveal film', src: '/ai/2.mp4', sound: true },
      { label: 'AI agents in conversation', src: '/ai/3.mp4', sound: true },
      { label: 'AI agents together', src: '/ai/4.webp' },
    ],
  },
  {
    slug: 'fem',
    coverRatio: '16 / 9',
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
    coverRatio: '1200 / 684',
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
    coverRatio: '1600 / 1078',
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
    coverRatio: '1920 / 1288',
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
    label: 'We People podcast opener',
    src: '/wepeople/2.mp4',
    slug: 'we-people',
    ratio: '16 / 9',
  },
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
  // The frame the reveal film builds to, lifted out as a still.
  {
    label: 'AI agents reveal',
    src: '/ai/reveal.webp',
    slug: 'ai-agents',
    ratio: '16 / 9',
  },
  // Slide 11 is letterboxed on black; this is the notebook spread lifted out of it.
  {
    label: 'VESK fragrance notebook',
    src: '/vesk/notebook.webp',
    slug: 'vesk',
    ratio: '1368 / 1021',
  },
  // Half of the conversation film, cut at its strongest scene change (20.6s)
  // and running silent — sound belongs to the deck, not the mosaic.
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
  // Marketing and HR pieces for Selzy, Growe Talents and Call Power. These have
  // no case behind them yet, so they carry a note instead of a slug and their
  // tiles do not pretend to be clickable.
  {
    label: 'Selzy webinar countdown',
    src: '/marketing/selzy-webinar-countdown.webp',
    ratio: '2400 / 1600',
    note: 'Selzy — webinar countdown, PT-BR',
  },
  {
    label: 'Selzy Africa event',
    src: '/marketing/selzy-africa.webp',
    ratio: '2160 / 3840',
    note: 'Selzy — Africa digital innovators event',
  },
  {
    label: 'Selzy AI webinar',
    src: '/marketing/selzy-ai-webinar.webp',
    ratio: '2160 / 2700',
    note: 'Selzy — AI automation webinar',
  },
  {
    label: 'Selzy copywriting tips',
    src: '/marketing/selzy-copywriting-tips.webp',
    ratio: '2160 / 2160',
    note: 'Selzy — email copywriting tips',
  },
  {
    label: 'Selzy Lisbon playlist',
    src: '/marketing/selzy-lisbon-playlist.webp',
    ratio: '2160 / 2160',
    note: 'Selzy — Lisbon playlist',
  },
  {
    label: 'VESK hand balm tube and box',
    src: '/vesk/4.webp',
    slug: 'vesk',
    ratio: '1920 / 1104',
  },
  {
    label: 'Selzy Beyond the Doll',
    src: '/marketing/selzy-beyond-the-doll.webp',
    ratio: '2160 / 2160',
    note: 'Selzy — Barbie marketing feature',
  },
  {
    label: 'AI agents handover',
    src: '/ai/agents-b.mp4',
    slug: 'ai-agents',
    ratio: '16 / 9',
  },
  {
    label: 'Selzy subject line tip',
    src: '/marketing/selzy-subject-line-tip.webp',
    ratio: '2160 / 2160',
    note: 'Selzy — subject line tip card',
  },
  {
    label: 'Growe Talents vacancies',
    src: '/marketing/growe-talents-vacancies.webp',
    ratio: '2160 / 2700',
    note: 'Growe Talents — vacancies call',
  },
  {
    label: 'Call Power cap',
    src: '/marketing/call-power-cap.jpg',
    ratio: '1600 / 900',
    note: 'Call Power — merch cap',
  },
  {
    label: 'Selzy by the numbers',
    src: '/marketing/selzy-by-the-numbers.webp',
    ratio: '2160 / 2160',
    note: 'Selzy — Barbie campaign in numbers',
  },
  {
    label: 'Selzy email tool finder',
    src: '/marketing/selzy-email-tool-finder.webp',
    ratio: '2560 / 1440',
    note: 'Selzy — email tool finder',
  },
  {
    label: 'Selzy ChatGPT prompts',
    src: '/marketing/selzy-chatgpt-prompts.webp',
    ratio: '3840 / 2160',
    note: 'Selzy — 50 ChatGPT prompts',
  },
  {
    label: 'Selzy expert training',
    src: '/marketing/selzy-expert-training.webp',
    ratio: '2160 / 3840',
    note: 'Selzy — expert training webinar',
  },
  {
    label: 'Selzy live B2B session',
    src: '/marketing/selzy-live-b2b.webp',
    ratio: '2400 / 1600',
    note: 'Selzy — live B2B session, PT-BR',
  },
  {
    label: 'Growe Leo Beauty discount',
    src: '/marketing/growe-leo-beauty.jpg',
    ratio: '1200 / 600',
    note: 'Growe — partner perk: Leo Beauty',
  },
  {
    label: 'Selzy workshop poster',
    src: '/marketing/selzy-workshop-poster.webp',
    ratio: '2604 / 3682',
    note: 'Selzy — workshop poster, A4',
  },
  {
    label: 'Selzy bulk email guide',
    src: '/marketing/selzy-bulk-email-guide.webp',
    ratio: '2560 / 1440',
    note: 'Selzy — bulk email guide, PT-BR',
  },
  {
    label: 'Selzy small business guide',
    src: '/marketing/selzy-secret-weapon.webp',
    ratio: '2560 / 1440',
    note: 'Selzy — small business guide',
  },
  {
    label: 'Call Power tee',
    src: '/marketing/call-power-tee.jpg',
    ratio: '1600 / 900',
    note: 'Call Power — merch tee',
  },
  {
    label: 'Selzy memes',
    src: '/marketing/selzy-memes.webp',
    ratio: '2160 / 2160',
    note: 'Selzy — memes series',
  },
  {
    label: 'Selzy subdomain guide',
    src: '/marketing/selzy-subdomain-guide.webp',
    ratio: '2560 / 1440',
    note: 'Selzy — subdomain guide, PT-BR',
  },
  {
    label: 'Meet Growe People',
    src: '/marketing/meet-growe-people.webp',
    ratio: '2400 / 1200',
    note: 'Growe — Meet Growe People',
  },
  {
    label: 'Growe Talents AI post',
    src: '/marketing/growe-talents-ai.webp',
    ratio: '2160 / 2700',
    note: 'Growe Talents — AI won’t replace you',
  },
  {
    label: 'Growe workation crew',
    src: '/marketing/growe-workation-crew.jpg',
    ratio: '1200 / 600',
    note: 'Growe — meet the workation crew',
  },
  {
    label: 'AI agents meeting',
    src: '/ai/agents-a.mp4',
    slug: 'ai-agents',
    ratio: '16 / 9',
  },
  {
    label: 'Growe Talents hiring',
    src: '/marketing/growe-talents-hiring.webp',
    ratio: '2160 / 2700',
    note: 'Growe Talents — we’re hiring',
  },
  {
    label: 'Growe Talents vacancy digest',
    src: '/marketing/growe-talents-vacancy-digest.webp',
    ratio: '2160 / 2160',
    note: 'Growe Talents — vacancy digest',
  },
  {
    label: 'Selzy in Lisbon',
    src: '/marketing/selzy-lisbon-connect.webp',
    ratio: '2160 / 3840',
    note: 'Selzy — Lisbon meetup invite',
  },
  {
    label: 'Selzy personalisation guide',
    src: '/marketing/selzy-personalisation.webp',
    ratio: '2560 / 1440',
    note: 'Selzy — personalisation guide, PT-BR',
  },
  {
    label: 'Selzy post-purchase emails',
    src: '/marketing/selzy-post-purchase.webp',
    ratio: '2560 / 1440',
    note: 'Selzy — post-purchase emails',
  },
]

// Second batch: Selzy copywriting webinar set, Growe workations, merch and
// internal comms, Growe Talents hiring, and Call Power merch. Brands are
// interleaved so neighbouring tiles don't repeat the same look.
// Kept as its own list and rendered as a second mosaic under the first: the
// mosaic uses CSS columns, so appending to `highlights` would reflow every
// column and reshuffle the tiles at the top.
export const moreHighlights: Highlight[] = [
  {
    label: 'Growe Talents growth campaign',
    src: '/marketing/growe-talents-growth-a.jpg',
    ratio: '1080 / 1350',
    note: 'Growe Talents — your growth starts here, I',
  },
  {
    label: 'Growe Iceland workation',
    src: '/marketing/growe-iceland.jpg',
    ratio: '1200 / 600',
    note: 'Growe — workation: Iceland in May',
  },
  {
    label: 'Selzy copywriting webinar',
    src: '/marketing/selzy-copywriting-secrets.jpg',
    ratio: '1080 / 1350',
    note: 'Selzy — copywriting webinar, PT-BR',
  },
  {
    label: 'Growe merch hoodie',
    src: '/marketing/growe-merch-hoodie.jpg',
    ratio: '1000 / 1330',
    note: 'Growe — merch hoodie',
  },
  {
    label: 'Growe Talents weekly vacancy drop',
    src: '/marketing/growe-talents-weekly-drop.jpg',
    ratio: '1080 / 1350',
    note: 'Growe Talents — weekly vacancy drop',
  },
  {
    label: 'Growe Race marathon',
    src: '/marketing/growe-race-marathon.jpg',
    ratio: '1200 / 600',
    note: 'Growe Race — run marathon 2026',
  },
  {
    label: 'Growe Pitstop matcha',
    src: '/marketing/growe-pitstop-matcha.jpg',
    ratio: '1000 / 1330',
    note: 'Growe Pitstop — matcha packaging',
  },
  {
    label: 'Selzy copy strategies speaker',
    src: '/marketing/selzy-copy-strategies-speaker.jpg',
    ratio: '1080 / 1350',
    note: 'Selzy — webinar speaker card, PT-BR',
  },
  {
    label: 'Growe Madeira workation',
    src: '/marketing/growe-madeira.jpg',
    ratio: '1200 / 600',
    note: 'Growe — workation: Madeira calling',
  },
  {
    label: 'Growe merch shirt, blue',
    src: '/marketing/growe-merch-shirt-blue.jpg',
    ratio: '1000 / 1330',
    note: 'Growe — Grow. Win. Repeat. shirt, blue',
  },
  {
    label: 'Growe Talents CRM manager role',
    src: '/marketing/growe-talents-crm-manager.jpg',
    ratio: '1080 / 1350',
    note: 'Growe Talents — Senior CRM Manager vacancy',
  },
  {
    label: 'Growe leadership program',
    src: '/marketing/growe-lets-grow.jpg',
    ratio: '1600 / 900',
    note: 'Growe — Let’s Grow! leadership program',
  },
  {
    label: 'Selzy emails that sell',
    src: '/marketing/selzy-emails-that-sell.jpg',
    ratio: '1080 / 1350',
    note: 'Selzy — emails that sell, PT-BR',
  },
  {
    label: 'Growe AI agent contest',
    src: '/marketing/growe-ai-agent-contest.jpg',
    ratio: '1200 / 600',
    note: 'Growe — AI agent contest, Slack post',
  },
  {
    label: 'Growe Pitstop backpack',
    src: '/marketing/growe-pitstop-backpack.jpg',
    ratio: '1000 / 1330',
    note: 'Growe Pitstop — merch backpack',
  },
  {
    label: 'Growe Talents growth campaign, second model',
    src: '/marketing/growe-talents-growth-b.jpg',
    ratio: '1080 / 1350',
    note: 'Growe Talents — your growth starts here, II',
  },
  {
    label: 'Selzy 10 copy tips webinar',
    src: '/marketing/selzy-10-copy-tips.jpg',
    ratio: '1080 / 1350',
    note: 'Selzy — 10 copy tips webinar, PT-BR',
  },
  {
    label: 'Growe Talents hot list',
    src: '/marketing/growe-talents-hot-list.jpg',
    ratio: '1080 / 1350',
    note: 'Growe Talents — Monday vacancies hot list',
  },
  {
    label: 'Growe Independence Day',
    src: '/marketing/growe-independence-day.jpg',
    ratio: '1200 / 600',
    note: 'Growe — Ukraine’s Independence Day',
  },
  {
    label: 'Selzy webinar 15 minutes',
    src: '/marketing/selzy-webinar-15-minutes.jpg',
    ratio: '1200 / 800',
    note: 'Selzy — webinar starts in 15 minutes, PT-BR',
  },
  {
    label: 'Call Power',
    src: '/marketing/call-power-logo.webp',
    ratio: '1920 / 1080',
    note: 'Call Power — brand mark',
  },
  {
    label: 'Call Power slides',
    src: '/marketing/call-power-slides.webp',
    ratio: '1920 / 1080',
    note: 'Call Power — brand slides',
  },
  {
    label: 'Growe Talents SMM specialist badge',
    src: '/marketing/growe-talents-smm-specialist.jpg',
    ratio: '1080 / 1350',
    note: 'Growe Talents — SMM specialist vacancy',
  },
]
