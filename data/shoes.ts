export interface Shoe {
  id: string
  name: string
  subName: string
  tagline: string
  description: string
  folderPath: string
  frameCount: number
  themeColor: string
  accentColor: string
  gradient: string
  gradientText: string
  features: string[]
  stats: { label: string; val: string }[]
  hotspots: { label: string; desc: string; frameRange: [number, number] }[]
  section1: { title: string; subtitle: string }
  section2: { title: string; subtitle: string }
  section3: { title: string; subtitle: string }
  section4: { title: string; subtitle: string }
  detailsSection: { title: string; description: string }
  innovationSection: { title: string; description: string }
  buyNowSection: {
    price: string
    unit: string
    techSpecs: string[]
    deliveryPromise: string
    returnPolicy: string
  }
}

export const shoes: Shoe[] = [
  {
    id: 'nike',
    name: 'AeroMax',
    subName: 'Ultra',
    tagline: 'Walk on air.',
    description: 'The pinnacle of responsive cushioning and forward velocity. Every step propels you further.',
    folderPath: 'nike',
    frameCount: 240,
    themeColor: '#a855f7',
    accentColor: '#ec4899',
    gradient: 'from-purple-500 to-pink-500',
    gradientText: 'from-purple-400 to-pink-400',
    features: ['Air Bag Tech', 'Flyknit Upper', 'Dynamic Fit', 'Carbon Plate'],
    stats: [
      { label: 'Weight', val: '11.5oz' },
      { label: 'Drop', val: '8mm' },
      { label: 'Stack', val: '32mm' },
    ],
    hotspots: [
      { label: 'Air Unit', desc: 'Full-length pressurized air cushioning', frameRange: [0, 60] },
      { label: 'Flyknit', desc: 'Engineered mesh upper hugs every curve', frameRange: [80, 150] },
      { label: 'Outsole', desc: 'Waffle rubber for grip on any surface', frameRange: [160, 240] },
    ],
    section1: { title: 'Walk on air.', subtitle: 'Revolutionary air pocket technology.' },
    section2: { title: 'Seamless knit.', subtitle: 'Wraps around your foot like a second skin.' },
    section3: { title: 'Max return.', subtitle: 'Every step propels you into the next.' },
    section4: { title: 'Just do it.', subtitle: 'Push past your limits.' },
    detailsSection: {
      title: 'Engineered Propulsion',
      description: 'Our largest ever cushioning unit provides unparalleled bounce and all-day comfort. Flyknit upper wraps the foot for a locked-in feel with zero excess weight.',
    },
    innovationSection: {
      title: 'Air Support\nSystem',
      description: 'Strategically placed pressurized air pockets redirect impact energy into forward momentum — so every landing becomes a launch.',
    },
    buyNowSection: {
      price: '$180.00',
      unit: 'USD',
      techSpecs: ['Flyknit Mesh Upper', 'Full-Length Air Unit', 'Waffle Rubber Outsole'],
      deliveryPromise: 'Free Shipping & Returns',
      returnPolicy: '60-Day Trial',
    },
  },
  {
    id: 'airforce',
    name: 'AeroForce',
    subName: '1 Low',
    tagline: 'A legend reborn.',
    description: 'The silhouette that defined street culture — rebuilt with modern comfort and aerospace-grade materials.',
    folderPath: 'airforce',
    frameCount: 200,
    themeColor: '#e2e8f0',
    accentColor: '#94a3b8',
    gradient: 'from-slate-300 to-slate-500',
    gradientText: 'from-slate-200 to-slate-400',
    features: ['Premium Leather', 'Air Cushioning', 'Pivot Point', 'Perforated Toe'],
    stats: [
      { label: 'Weight', val: '14oz' },
      { label: 'Drop', val: '10mm' },
      { label: 'Fit', val: 'True' },
    ],
    hotspots: [
      { label: 'Leather', desc: 'Full-grain leather for clean durability', frameRange: [0, 65] },
      { label: 'Air Unit', desc: 'Encapsulated Air for all-day cushioning', frameRange: [70, 140] },
      { label: 'Pivot Point', desc: 'Circular traction pods for multidirectional grip', frameRange: [145, 200] },
    ],
    section1: { title: 'Crafted clean.', subtitle: 'Every line engineered for zero drag.' },
    section2: { title: 'Precision built.', subtitle: 'Materials born from aerospace.' },
    section3: { title: 'Urban ready.', subtitle: 'Street-ready without compromise.' },
    section4: { title: 'Perfected.', subtitle: 'Every step matters.' },
    detailsSection: {
      title: 'Iconic Silhouette',
      description: 'Retaining the shape that defined a generation — updated with modern comfort, premium leather, and an encapsulated Air unit for all-day cushioning.',
    },
    innovationSection: {
      title: 'Impact\nAbsorption',
      description: 'Advanced foam compound absorbs up to 30% more impact than traditional EVA. The pivot-point outsole delivers multidirectional traction on any surface.',
    },
    buyNowSection: {
      price: '$149.00',
      unit: 'USD',
      techSpecs: ['Full-Grain Leather Upper', 'Encapsulated Air Unit', 'Rubber Pivot Outsole'],
      deliveryPromise: 'Free Shipping & Returns',
      returnPolicy: '60-Day Trial',
    },
  },
  {
    id: 'puma',
    name: 'AeroCat',
    subName: 'RS-X',
    tagline: 'Unleash the speed.',
    description: 'Vintage aesthetics powered by modern running-system cushioning. Born in the archives, built for today.',
    folderPath: 'puma',
    frameCount: 149,
    themeColor: '#3b82f6',
    accentColor: '#6366f1',
    gradient: 'from-blue-500 to-indigo-600',
    gradientText: 'from-blue-400 to-indigo-400',
    features: ['RS Tech', 'Mesh & Suede', 'Retro Design', 'Foam Midsole'],
    stats: [
      { label: 'Weight', val: '13.2oz' },
      { label: 'Drop', val: '6mm' },
      { label: 'Fit', val: 'Standard' },
    ],
    hotspots: [
      { label: 'RS Tech', desc: 'Running System compound for cushioning', frameRange: [0, 50] },
      { label: 'Suede Panel', desc: 'Premium suede overlays for retro feel', frameRange: [55, 110] },
      { label: 'Rubber Cup', desc: 'Cupsole for durable grip', frameRange: [115, 149] },
    ],
    section1: { title: 'Unleash speed.', subtitle: 'Inspired by the fastest on earth.' },
    section2: { title: 'Retro revival.', subtitle: 'Classic lines, modern comfort.' },
    section3: { title: 'RS system.', subtitle: 'Supreme cushioning technology.' },
    section4: { title: 'Prowl the streets.', subtitle: 'Stand out from the pack.' },
    detailsSection: {
      title: 'Archival Design',
      description: 'Drawn from our 80s running archives and rebuilt from the ground up — mesh and suede upper, RS foam midsole, and cupsole rubber outsole.',
    },
    innovationSection: {
      title: 'RS\nTechnology',
      description: 'Proprietary Running System compound delivers high-quality cushioning from forefoot to heel — the same tech worn by legends, now available to all.',
    },
    buyNowSection: {
      price: '$130.00',
      unit: 'USD',
      techSpecs: ['Mesh & Suede Upper', 'PU RS Midsole', 'Rubber Cupsole'],
      deliveryPromise: 'Free Shipping & Returns',
      returnPolicy: '60-Day Trial',
    },
  },
  {
    id: 'converse',
    name: 'AeroChuck',
    subName: '70 Hi',
    tagline: 'An icon, forever.',
    description: 'From basketball courts to concert stages — thicker canvas, higher foxing, OrthoLite cushioning.',
    folderPath: 'converse',
    frameCount: 213,
    themeColor: '#f59e0b',
    accentColor: '#ef4444',
    gradient: 'from-amber-500 to-red-500',
    gradientText: 'from-amber-400 to-red-400',
    features: ['Canvas Upper', 'Rubber Toe Cap', 'OrthoLite Insole', 'Metal Eyelets'],
    stats: [
      { label: 'Weight', val: '15.4oz' },
      { label: 'Drop', val: '0mm' },
      { label: 'Fit', val: 'Classic' },
    ],
    hotspots: [
      { label: 'Canvas', desc: 'Thicker canvas for durability and structure', frameRange: [0, 70] },
      { label: 'Foxing', desc: 'High rubber sidewall for iconic silhouette', frameRange: [80, 150] },
      { label: 'OrthoLite', desc: 'Upgraded insole for all-day comfort', frameRange: [160, 213] },
    ],
    section1: { title: 'A timeless icon.', subtitle: 'Recognized everywhere.' },
    section2: { title: 'Built to last.', subtitle: 'Durable canvas and rubber.' },
    section3: { title: 'Modern comfort.', subtitle: 'Upgraded for all-day wear.' },
    section4: { title: 'Make it yours.', subtitle: 'A blank canvas for your journey.' },
    detailsSection: {
      title: 'Cultural Staple',
      description: 'From basketball courts to punk rock stages — thicker canvas, higher rubber foxing, and OrthoLite cushioning make this icon better than ever.',
    },
    innovationSection: {
      title: 'Subtle\nUpgrades',
      description: 'Heavier canvas, reinforced stitching, metal eyelets, and an OrthoLite footbed — all the details that turn a good shoe into a great one.',
    },
    buyNowSection: {
      price: '$110.00',
      unit: 'USD',
      techSpecs: ['Heavyweight Canvas Upper', 'Rubber Cupsole', 'OrthoLite Insole'],
      deliveryPromise: 'Free Shipping & Returns',
      returnPolicy: '60-Day Trial',
    },
  },
]
