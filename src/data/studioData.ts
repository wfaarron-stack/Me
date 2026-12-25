import type {
  Capability,
  Project,
  StudioMetric,
  Testimonial,
} from '../types/portfolio';

export const STUDIO_EMAIL = 'hello@funicula.studio';

export const HERO_IMAGE = {
  url: '/src/assets/images/hero_funicula_studio_1798171525284.jpg',
  alt: 'Architect working at a pale oak drafting table inside Funicula studio in Zurich surrounded by daylight windows and monograph proofs',
};

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: '42',
    label: 'Shipped Launches',
    detail: 'Across Europe, North America, and Japan since 2017',
  },
  {
    value: '14',
    label: 'Design Awards',
    detail: 'Swiss Design Awards, TDC, and Red Dot recognitions',
  },
  {
    value: '9 yrs',
    label: 'Independent Practice',
    detail: 'Partner-led multidisciplinary direction with zero handoffs',
  },
  {
    value: 'Q1 2027',
    label: 'Next Availability',
    detail: 'Accepting two new flagship commissions for spring',
  },
];

export const MARQUEE_ITEMS: string[] = [
  'Brand Systems',
  'Digital Products',
  'Editorial Photography',
  'Exhibition Design',
  'Wayfinding Architecture',
  'Printed Monographs',
  'Design Direction',
];

export const PROJECTS: Project[] = [
  {
    id: 'titlis-bahn',
    index: '01',
    title: 'Bergbahn Wayfinding & Identity',
    client: 'Alpine Transit Consortium',
    discipline: 'Spatial',
    year: '2026',
    location: 'Engelberg, Switzerland',
    role: 'Lead Creative & Spatial Direction',
    deliverables: [
      'Architectural Wayfinding',
      'Station Signage System',
      'Visual Identity',
      'Timetable Typography',
    ],
    summary:
      'A serene architectural signage and visual identity program guiding 640,000 annual alpine riders across three high-altitude funicular terminals.',
    challenge:
      'Seasonal glare, dense multilingual crowds, and legacy signage from four different decades created hesitation at peak boarding intervals.',
    approach:
      'We pared the visual language back to raw cast-concrete alignment, custom high-contrast numerals, and a single cobalt directional stripe visible across mist and snow.',
    outcome:
      'Average platform transfer time dropped measurably during the winter launch season while visitor clarity ratings reached record highs.',
    metricValue: '−28%',
    metricLabel: 'Platform boarding friction across 3 winter terminals',
    imageUrl: '/src/assets/images/work_alpine_funicular_1798171525800.jpg',
    imageAlt:
      'Contemporary white concrete Swiss alpine funicular station with steel rails and a cobalt blue directional stripe',
    featuredSpan: 'wide',
    fallbackAccent: '#2563EB',
  },
  {
    id: 'lindel-paper',
    index: '02',
    title: 'Lindel Press Brand System',
    client: 'Lindel Verlag',
    discipline: 'Identity',
    year: '2026',
    location: 'Basel, Switzerland',
    role: 'Identity Design & Print Production',
    deliverables: [
      'Wordmark & Monogram',
      'Stationery Suite',
      'Binding Specifications',
      'Editorial Grid System',
    ],
    summary:
      'Tactile blind-debossed stationery and flexible book-series architecture for an independent architectural publisher in Basel.',
    challenge:
      'The press needed a cohesive identity quiet enough to defer to guest photographers while remaining unmistakably recognizable across bookshop tables.',
    approach:
      'Built around uncoated cotton stocks, deep charcoal linen covers, a subtle geometric blind-debossed mark, and a narrow cobalt ribbon signature.',
    outcome:
      'The redesigned series expanded European museum bookshop distribution and lifted direct collector subscriptions over two quarters.',
    metricValue: '+165%',
    metricLabel: 'Direct print subscriptions within 6 months',
    imageUrl: '/src/assets/images/work_stationery_identity_1798171527724.jpg',
    imageAlt:
      'Overhead flat-lay of uncoated matte white stationery folders, debossed cards, and charcoal linen notebook with cobalt ribbon',
    featuredSpan: 'standard',
    fallbackAccent: '#374151',
  },
  {
    id: 'takt-controller',
    index: '03',
    title: 'Takt Audio Interface',
    client: 'Takt Acoustics GmbH',
    discipline: 'Digital',
    year: '2025',
    location: 'Berlin, Germany',
    role: 'Product Design & Interaction Direction',
    deliverables: [
      'Hardware UI System',
      'Rotary Motion Spec',
      'Companion Web App',
      'Design Tokens',
    ],
    summary:
      'Calm glass-surface display software and physical dial choreography for a precision desktop studio monitor controller.',
    challenge:
      'Audio engineers faced dense, glowing multi-screen consoles that fatigued focus during eight-hour mastering sessions.',
    approach:
      'We paired tactile anodized aluminum detents with a restrained monochrome luminance scale, surfacing numeric levels only when actively adjusted.',
    outcome:
      'First production run sold out prior to retail launch with critical praise for ergonomic restraint and zero-latency visual feedback.',
    metricValue: '4,200',
    metricLabel: 'Units pre-ordered in initial 10-day release',
    imageUrl: '/src/assets/images/work_digital_hardware_1798171529146.jpg',
    imageAlt:
      'Matte silver anodized aluminum rotary dial beside a frameless frosted glass tablet on a concrete plinth',
    featuredSpan: 'standard',
    fallbackAccent: '#475569',
  },
  {
    id: 'form-shadow',
    index: '04',
    title: 'Concrete & Quietude Monograph',
    client: 'Kunsthalle Nord',
    discipline: 'Photography',
    year: '2025',
    location: 'Copenhagen, Denmark',
    role: 'Art Direction & Editorial Photography',
    deliverables: [
      '48-Plate Photo Essay',
      '224-Page Hardcover',
      'Duotone Color Grading',
      'Launch Exhibition Prints',
    ],
    summary:
      'A commissioned monochrome architectural study examining how north-facing skylights sculpt raw poured concrete across four seasons.',
    challenge:
      'Translate subtle tonal shifts from winter dusk to summer noon onto uncoated archival stock without muddying deep shadows.',
    approach:
      'Photographed on medium-format monochrome film over eleven months and printed using a custom cool-neutral duotone ink curve.',
    outcome:
      'First edition of 2,500 numbered copies entered the permanent reading rooms of twelve international architecture schools.',
    metricValue: '2,500',
    metricLabel: 'First-edition numbered copies sold out in 9 weeks',
    imageUrl: '/src/assets/images/work_monograph_book_1798171529014.jpg',
    imageAlt:
      'Hardcover minimalist architecture photography monograph open on a pale gallery pedestal showing black-and-white shadow studies',
    featuredSpan: 'standard',
    fallbackAccent: '#1F2937',
  },
  {
    id: 'halle-vessels',
    index: '05',
    title: 'Still Vessels Pavilion',
    client: 'Galerie Soren',
    discipline: 'Spatial',
    year: '2025',
    location: 'Vienna, Austria',
    role: 'Exhibition Architecture & Lighting',
    deliverables: [
      'Spatial Floorplan',
      'Limestone Plinth Fabrication',
      'Daylight Choreography',
      'Visitor Guide',
    ],
    summary:
      'Minimalist gallery scenography framing forty wheel-thrown matte stoneware vessels under diffused skylight geometry.',
    challenge:
      'Balance quiet solitary contemplation for delicate ceramics while guiding steady weekend gallery attendance without stanchions or clutter.',
    approach:
      'Anchored the long axial room with two monolithic low stone plinths positioned strictly along natural skylight falloff lines.',
    outcome:
      'Extended show run by four additional weeks after becoming the gallery’s most attended autumn program in a decade.',
    metricValue: '19,400',
    metricLabel: 'Exhibition visitors across a 12-week run',
    imageUrl: '/src/assets/images/work_gallery_spatial_1798171530231.jpg',
    imageAlt:
      'Minimalist white art gallery with poured terrazzo floor, skylight sunbeams, and two stone plinths holding matte ceramic vessels',
    featuredSpan: 'standard',
    fallbackAccent: '#64748B',
  },
  {
    id: 'raster-archive',
    index: '06',
    title: 'Raster Index Web Archive',
    client: 'Archive of Graphic Systems',
    discipline: 'Digital',
    year: '2024',
    location: 'Zurich, Switzerland',
    role: 'Creative Direction & Frontend Systems',
    deliverables: [
      'Interactive Catalogue',
      'Filter & Citation Engine',
      'Editorial Poster System',
      'Accessibility Audit',
    ],
    summary:
      'An open-access typographic archive indexing seven decades of European transit posters, timetables, and civic grid systems.',
    challenge:
      'Make 14,000 scanned archival plates fast to browse, compare, and cite on everyday laptop screens without visual clutter.',
    approach:
      'Engineered a crisp Swiss modular grid with instant keyboard traversal, zero-pill metadata rows, and pure typographic scale cues.',
    outcome:
      'Now used daily by design educators and researchers across twenty-eight universities with sub-second catalog filtering.',
    metricValue: '14,000+',
    metricLabel: 'Indexed posters browsed by 28 partner universities',
    imageAlt:
      'Minimalist Swiss typographic grid poster composition with cobalt geometric proportion marks',
    graphicPoster: 'grid-archive',
    featuredSpan: 'standard',
    fallbackAccent: '#2563EB',
  },
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'brand-identity',
    index: '01.',
    title: 'Brand & Visual Identity',
    summary:
      'Timeless wordmarks, typographic systems, print stationery, and living guidelines built to hold clarity across physical and digital surfaces.',
    timeline: '6–10 weeks',
    deliverables: [
      'Positioning & Visual Audit',
      'Primary Wordmark & Grid System',
      'Color, Type & Material Specifications',
      'Comprehensive Identity Manual',
    ],
  },
  {
    id: 'digital-products',
    index: '02.',
    title: 'Web & Interactive Products',
    summary:
      'Fast, editorial websites, interactive archives, and calm product interfaces engineered with typographic precision and accessible motion.',
    timeline: '8–14 weeks',
    deliverables: [
      'Information Architecture & UX Flows',
      'Interactive Prototypes & Design Systems',
      'Responsive Frontend Implementation',
      'Performance & Accessibility Review',
    ],
  },
  {
    id: 'art-direction',
    index: '03.',
    title: 'Art Direction & Photography',
    summary:
      'Architectural, studio, and documentary photography commissions shaped by natural light, disciplined framing, and cohesive color grading.',
    timeline: '3–6 weeks',
    deliverables: [
      'Location Scouting & Lighting Direction',
      'On-Set Photographic Production',
      'Tonal Grading & Print Pre-Press',
      'Editorial Licensing Package',
    ],
  },
  {
    id: 'print-spatial',
    index: '04.',
    title: 'Print & Spatial Monographs',
    summary:
      'Exhibition scenography, civic wayfinding systems, and archival hardcover publications crafted alongside master printers and fabricators.',
    timeline: '10–20 weeks',
    deliverables: [
      'Spatial Floorplans & Signage Schedules',
      'Material & Paper Stock Curation',
      'Typesetting & Press Supervision',
      'Fabrication Quality Oversight',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Funicula stripped away decades of visual noise across our alpine terminals. Passengers orient themselves intuitively on arrival, and our operations team saw boarding hesitation fall almost immediately.',
    author: 'Martin Keller',
    role: 'Director of Passenger Experience',
    organization: 'Alpine Transit Consortium',
    outcome: '−28% platform boarding friction',
  },
  {
    id: 't2',
    quote:
      'Rarely do you find a partner equally exacting with uncoated cotton stocks and responsive browser typography. Their work gave our press a quiet authority that resonated instantly with collectors.',
    author: 'Elena Hartmann',
    role: 'Managing Publisher',
    organization: 'Lindel Verlag, Basel',
    outcome: '+165% direct print subscriptions',
  },
];

export const BUDGET_OPTIONS = [
  '$15k – $30k',
  '$30k – $60k',
  '$60k – $100k',
  '$100k+',
  'Advisory / Undecided',
];

export const DISCIPLINE_FILTERS: { value: string; label: string }[] = [
  { value: 'All', label: 'All Work' },
  { value: 'Identity', label: 'Identity' },
  { value: 'Digital', label: 'Digital' },
  { value: 'Photography', label: 'Photography' },
  { value: 'Spatial', label: 'Spatial' },
];

export const SCOPE_DISCIPLINES = [
  {
    id: 'Identity' as const,
    label: 'Brand Identity',
    description: 'Wordmark, grid, type, stationery & guidelines',
    baseCost: 18000,
    baseWeeks: 5,
  },
  {
    id: 'Digital' as const,
    label: 'Web & Digital',
    description: 'Design system, UX flows & responsive build',
    baseCost: 24000,
    baseWeeks: 6,
  },
  {
    id: 'Photography' as const,
    label: 'Art Direction & Photo',
    description: 'Editorial shoot, grading & archival plates',
    baseCost: 12000,
    baseWeeks: 3,
  },
  {
    id: 'Spatial' as const,
    label: 'Print & Spatial',
    description: 'Wayfinding, exhibition plinths & monographs',
    baseCost: 20000,
    baseWeeks: 6,
  },
];

export const SCOPE_SCALES = [
  {
    id: 'focused' as const,
    label: 'Focused',
    detail: 'Single core deliverable or launch refresh',
    costMultiplier: 0.8,
    timeMultiplier: 0.85,
  },
  {
    id: 'standard' as const,
    label: 'Standard',
    detail: 'Full end-to-end commissioning scope',
    costMultiplier: 1.0,
    timeMultiplier: 1.0,
  },
  {
    id: 'flagship' as const,
    label: 'Flagship',
    detail: 'Multi-region system with extended rollouts',
    costMultiplier: 1.45,
    timeMultiplier: 1.3,
  },
];

export const SCOPE_ADDONS = [
  {
    id: 'custom-type',
    label: 'Custom Icon & Display Mark Suite',
    detail: 'Bespoke vector marks and optical sizing',
    cost: 7500,
    weeks: 2,
  },
  {
    id: 'handoff-workshop',
    label: 'Team Handoff & Governance Workshop',
    detail: 'Recorded walkthrough and live Q&A session',
    cost: 4000,
    weeks: 1,
  },
  {
    id: 'press-supervision',
    label: 'On-Site Press or Fabrication Review',
    detail: 'Direct material proofing with vendor partners',
    cost: 6000,
    weeks: 2,
  },
];

