// Featured Work — built from Franzyn's real design work (synced from Drive).
// Images live in /public/work/<category>/ as optimized 01.jpg, 02.jpg, …
// To add/replace work: drop a numbered NN.jpg in the folder and bump `count`.

export const categories = [
  'All',
  'Social Media',
  'Carousel',
  'Grid Post',
  'Poster',
  'Typography',
  'Thumbnail',
  'Manipulation',
  'Magazine',
  'Menu',
]

// Build ['/work/<slug>/01.jpg', …, '/work/<slug>/NN.jpg']
const gallery = (slug, count) =>
  Array.from(
    { length: count },
    (_, i) => `/work/${slug}/${String(i + 1).padStart(2, '0')}.jpg`,
  )

export const projects = [
  {
    id: 'social-media-design',
    title: 'Social Media Design',
    categories: ['Social Media'],
    year: '2026',
    client: 'Brand & personal work',
    role: 'Social Media Manager & Designer',
    cover: '/work/social-media/01.jpg',
    blurb:
      'Scroll-stopping social content — branded posts, promos, and campaign graphics.',
    description:
      'A collection of social media designs spanning feed posts, promotions, and campaign graphics. Each set keeps a consistent visual identity — type, colour, and layout working together so a brand stays instantly recognisable across the feed.',
    tags: ['Feed Design', 'Templates', 'Branding', 'Marketing'],
    gallery: gallery('social-media', 12),
    results: [
      { value: '12', label: 'Social designs' },
      { value: 'Feed', label: 'Format' },
      { value: 'Branded', label: 'System' },
    ],
  },
  {
    id: 'instagram-carousel',
    title: 'Instagram Carousel',
    categories: ['Carousel'],
    year: '2026',
    client: 'Brand & personal work',
    role: 'Social Media Manager & Designer',
    cover: '/work/instagram/01.jpg',
    blurb:
      'Swipe-worthy carousel sets that carry a story slide by slide.',
    description:
      'Three Instagram carousel sets, shown in slide order — each one built to hook on the first slide, hold attention through the middle, and land a clear call-to-action at the end. Consistent type, colour, and rhythm keep every set unmistakably on-brand.',
    tags: ['Carousel', 'Storytelling', 'Feed Design', 'Branding'],
    gallery: gallery('instagram', 14),
    results: [
      { value: '3', label: 'Carousel sets' },
      { value: '14', label: 'Slides total' },
      { value: 'Swipe', label: 'Format' },
    ],
  },
  {
    id: 'grid-post',
    title: 'Instagram Grid Post',
    categories: ['Grid Post'],
    year: '2026',
    client: 'Brand & personal work',
    role: 'Social Media Manager & Designer',
    cover: '/work/grid/01.jpg',
    blurb:
      'Cohesive grid posts designed to sit together as one seamless feed.',
    description:
      'Instagram grid designs — photo-collage and multi-tile posts composed so the whole profile reads as a single, curated layout at a glance. Fashion, lifestyle, and promo layouts balancing imagery, type, and negative space.',
    tags: ['Grid Layout', 'Photo Collage', 'Feed Aesthetic', 'Branding'],
    gallery: gallery('grid', 6),
    results: [
      { value: '6', label: 'Grid posts' },
      { value: 'Feed', label: 'Canvas' },
      { value: 'Cohesive', label: 'System' },
    ],
  },
  {
    id: 'poster-design',
    title: 'Poster Design',
    categories: ['Poster'],
    year: '2026',
    client: 'Personal & event work',
    role: 'Graphic Designer',
    cover: '/work/poster/01.jpg',
    blurb: 'Bold, typographic posters built to be read across a room.',
    description:
      'Poster designs exploring scale, hierarchy, and contrast — treating type and image as a single composition. From event promos to editorial posters, each one balances visual impact with clarity.',
    tags: ['Poster', 'Typography', 'Layout', 'Print'],
    gallery: gallery('poster', 9),
    results: [
      { value: '9', label: 'Posters' },
      { value: 'Print', label: 'Output' },
      { value: 'Type-led', label: 'Approach' },
    ],
  },
  {
    id: 'typography',
    title: 'Typography',
    categories: ['Typography'],
    year: '2026',
    client: 'Type studies',
    role: 'Graphic Designer',
    cover: '/work/typography/01.jpg',
    blurb: 'Letterforms as the main subject — type explorations and lettering.',
    description:
      'Typographic studies and lettering — experiments in form, weight, and composition, where the words themselves become the artwork. An exploration of how type alone can carry mood and meaning.',
    tags: ['Typography', 'Lettering', 'Composition', 'Type'],
    gallery: gallery('typography', 9),
    results: [
      { value: '9', label: 'Studies' },
      { value: 'Type', label: 'Focus' },
      { value: '2026', label: 'Year' },
    ],
  },
  {
    id: 'thumbnail-design',
    title: 'Thumbnail Design',
    categories: ['Thumbnail'],
    wide: true,
    year: '2026',
    client: 'Content & YouTube work',
    role: 'Graphic Designer',
    cover: '/work/thumbnail/01.jpg',
    blurb: 'Click-worthy thumbnails engineered to stop the scroll.',
    description:
      'Content and YouTube thumbnails built to earn the click — bold focal hierarchy, punchy typography, and high-contrast composition that stays legible even at small sizes. Each one balances curiosity with clarity.',
    tags: ['Thumbnail', 'Hierarchy', 'Hooks', 'Type'],
    gallery: gallery('thumbnail', 14),
    results: [
      { value: '14', label: 'Thumbnails' },
      { value: '16:9', label: 'Format' },
      { value: 'Hook-led', label: 'Approach' },
    ],
  },
  {
    id: 'manipulation',
    title: 'Photo Manipulation',
    categories: ['Manipulation'],
    year: '2026',
    client: 'Digital art & concept work',
    role: 'Graphic Designer',
    cover: '/work/manipulation/01.jpg',
    blurb: 'Surreal, composited visuals that bend reality with intent.',
    description:
      'Photo-manipulation work — compositing, retouching, and digital art that blends multiple images into a single, believable scene. A study in light, scale, and mood to create striking, concept-driven visuals.',
    tags: ['Compositing', 'Retouching', 'Digital Art', 'Concept'],
    gallery: gallery('manipulation', 6),
    results: [
      { value: '6', label: 'Composites' },
      { value: 'Digital', label: 'Medium' },
      { value: 'Concept', label: 'Approach' },
    ],
  },
  {
    id: 'magazine-design',
    title: 'Magazine Design',
    categories: ['Magazine'],
    year: '2026',
    client: 'Editorial work',
    role: 'Graphic Designer',
    cover: '/work/magazine/01.jpg',
    blurb: 'Editorial spreads with a confident grid and quiet rhythm.',
    description:
      'Magazine and editorial layouts — cover-to-spread design balancing striking typography with structured whitespace. A study in pacing, hierarchy, and how a grid carries a reader through a story.',
    tags: ['Editorial', 'Layout', 'Grid', 'Typography'],
    gallery: gallery('magazine', 3),
    results: [
      { value: '3', label: 'Layouts' },
      { value: 'Grid', label: 'System' },
      { value: 'Print', label: 'Medium' },
    ],
  },
  {
    id: 'menu-design',
    title: 'Menu Design',
    categories: ['Menu'],
    year: '2026',
    client: 'Food & beverage',
    role: 'Graphic Designer',
    cover: '/work/menu/01.jpg',
    blurb: 'Appetising menu design where layout does the selling.',
    description:
      'Menu designs for food and beverage brands — organising dishes, prices, and brand personality into a layout that is easy to scan and a pleasure to read. Type and spacing tuned for real-world use.',
    tags: ['Menu', 'Layout', 'F&B', 'Branding'],
    gallery: gallery('menu', 6),
    results: [
      { value: '6', label: 'Menus' },
      { value: 'F&B', label: 'Sector' },
      { value: 'Print', label: 'Output' },
    ],
  },
]
