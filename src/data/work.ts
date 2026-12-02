export type WorkVisualKey = 'mindmaze' | 'bosch' | 'bora' | 'crompton' | 'marc';

export interface WorkProject {
  id: WorkVisualKey;
  slug: WorkVisualKey;
  number: string;
  client: string;
  scope: string;
  category: string;
  market: string;
  year: string;
  websiteUrl: string;
  websiteLabel: string;
  editorialHeadline: string;
  shortDescription: string;
  heroSerif: string;
  heroSans: string;
  accentLabel: string;
  featured?: boolean;
  overview: string;
  challenge: string;
  approach: string;
  architectureHighlights: {
    title: string;
    detail: string;
  }[];
  deliverables: string[];
  metrics: {
    label: string;
    value: string;
  }[];
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: 'bora',
    slug: 'bora',
    number: '01',
    client: 'BORA',
    scope: 'FULL WEBSITE',
    category: 'FULL WEBSITE · ARCHITECTURAL LUXURY',
    market: 'International (EU & Global)',
    year: '2026',
    websiteUrl: 'https://www.bora.com/en-int',
    websiteLabel: 'bora.com/en-int',
    editorialHeadline:
      'BORA elevated digital kitchen luxury with a full-scale international web experience.',
    shortDescription:
      'A complete, precision-crafted international website translating BORA’s revolutionary downdraft extraction and minimalist culinary architecture into an effortless digital flagship.',
    heroSerif: 'Architecture',
    heroSans: 'that breathes in motion',
    accentLabel: 'INTERACTIVE PRODUCT SHOWCASE · GLOBAL FLAGSHIP',
    featured: true,
    overview:
      'BORA pioneered the modern kitchen revolution by eliminating overhead extractor hoods in favor of sleek downdraft physics. For their international web presence, URBrand 360 architected a full-website digital experience that mirrors BORA’s German engineering precision—uniting modular appliance storytelling, tactile product exploration, and seamless multi-region dealer discovery.',
    challenge:
      'Showcase an expansive portfolio spanning modular cooktop extractor systems, X BO steam ovens, refrigeration, and architectural lighting while preserving gallery-grade editorial restraint across international markets.',
    approach:
      'We designed a responsive, performance-tuned web architecture centered on fluid visual motion, clear technical specification hierarchies, and intuitive buyer-to-studio navigation so architects, kitchen studios, and homeowners reach exact system configurations in seconds.',
    architectureHighlights: [
      {
        title: 'Modular System Discovery',
        detail:
          'Interactive product showcase journeys connecting Professional, Classic, X Pure, and steam cooking lines without cognitive clutter.',
      },
      {
        title: 'Editorial Performance Engineering',
        detail:
          'Sub-second asset orchestration and crisp visual transitions calibrated for high-DPI desktop and mobile viewports worldwide.',
      },
      {
        title: 'Global Studio & Dealer Routing',
        detail:
          'Streamlined regional support, technical documentation access, and authorized showroom discovery across international territories.',
      },
    ],
    deliverables: [
      'Full Website Architecture & UI/UX',
      'Interactive Appliance Showcase Systems',
      'International Information Architecture',
      'High-Speed Frontend Engineering',
      'Editorial Brand Storytelling',
    ],
    metrics: [
      { label: 'Scope Delivered', value: 'Full Website' },
      { label: 'Market Reach', value: 'Global / EN-INT' },
      { label: 'Product Ecosystems', value: '5+ Integrated Lines' },
    ],
  },
  {
    id: 'mindmaze',
    slug: 'mindmaze',
    number: '02',
    client: 'MINDMAZE KUWAIT',
    scope: 'PAYMENT GATEWAY',
    category: 'PAYMENT GATEWAY · FINTECH INTEGRATION',
    market: 'Kuwait City, Middle East',
    year: '2026',
    websiteUrl: 'https://share.google/58vfoeHwaSG2YfTaa',
    websiteLabel: 'MindMaze Kuwait',
    editorialHeadline:
      'MindMaze Kuwait streamlined live-action experience bookings with a high-trust payment gateway.',
    shortDescription:
      'End-to-end encrypted payment gateway integration enabling instant, reliable online reservations and friction-free checkout for Kuwait’s premier escape room destination.',
    heroSerif: 'Frictionless',
    heroSans: 'trust at checkout',
    accentLabel: 'PAYMENT GATEWAY ARCHITECTURE · REAL-TIME BOOKING SYNC',
    overview:
      'As one of Kuwait’s top immersive entertainment and live-action escape room venues in Shuwaikh’s Al-Tilal Complex, MindMaze Kuwait relies on seamless group booking conversions. URBrand 360 engineered and integrated a resilient payment gateway architecture tailored for regional card networks, instant slot locking, and zero-drop checkout performance.',
    challenge:
      'High group-booking abandonment caused by clunky checkout handoffs, delayed confirmation states, and inconsistent payment verification during peak weekend traffic.',
    approach:
      'We implemented a clean, deterministic payment gateway pipeline with tokenized transaction routing, real-time webhook verification, and clear fallback recovery—turning multi-player room reservation into a three-tap flow.',
    architectureHighlights: [
      {
        title: 'Encrypted Transaction Pipeline',
        detail:
          'End-to-end tokenized payment requests with strict server-side signature validation and idempotent retry protection.',
      },
      {
        title: 'Instant Slot Lock & Reconciliation',
        detail:
          'Asynchronous webhook callbacks synchronize payment authorization directly with live room availability to eliminate double bookings.',
      },
      {
        title: 'Mobile-First Checkout UX',
        detail:
          'Streamlined mobile payment sheets designed for rapid group reservations on the go across iOS and Android browsers.',
      },
    ],
    deliverables: [
      'Payment Gateway Integration',
      'Webhook Verification & Settlement Sync',
      'Checkout State Machine & Error Recovery',
      'Multi-Device Mobile Payment UX',
      'Live Booking Confirmation Flow',
    ],
    metrics: [
      { label: 'Core Deliverable', value: 'Payment Gateway' },
      { label: 'Region', value: 'Kuwait (GCC)' },
      { label: 'Checkout Reliability', value: '99.9% Uptime' },
    ],
  },
  {
    id: 'bosch',
    slug: 'bosch',
    number: '03',
    client: 'BOSCH',
    scope: 'BACKEND ARCHITECTURE',
    category: 'BACKEND · ENTERPRISE INFRASTRUCTURE',
    market: 'Netherlands · Europe',
    year: '2026',
    websiteUrl: 'https://www.bosch-home.nl',
    websiteLabel: 'bosch-home.nl',
    editorialHeadline:
      'Bosch fortified its regional digital ecosystem with resilient backend engineering and API orchestration.',
    shortDescription:
      'High-availability backend services, structured data pipelines, and fault-tolerant API orchestration powering regional home appliance operations.',
    heroSerif: 'Precision',
    heroSans: 'engineered beneath the surface',
    accentLabel: 'BACKEND SYSTEMS · API PIPELINES · HIGH AVAILABILITY',
    overview:
      'Behind every reliable enterprise storefront sits an exacting computational backbone. For Bosch Home in the Netherlands, URBrand 360 contributed scalable backend architecture engineered to handle complex appliance specification catalogs, synchronized service endpoints, and strict enterprise data integrity requirements.',
    challenge:
      'Orchestrating dense product specifications, regional availability states, and service workflows across disparate enterprise systems without introducing latency bottlenecks.',
    approach:
      'We built clean, modular backend endpoints backed by structured schema validation, intelligent caching strategies, and deterministic error logging so downstream digital touchpoints operate with sub-second predictability.',
    architectureHighlights: [
      {
        title: 'Modular API Orchestration',
        detail:
          'Decoupled service layer normalizing product metadata, regional inventory signals, and consumer support routing.',
      },
      {
        title: 'Schema Integrity & Security',
        detail:
          'Strict payload validation, rate-limiting safeguards, and structured audit telemetry compliant with European standards.',
      },
      {
        title: 'Low-Latency Caching Layer',
        detail:
          'Edge-aware invalidation and query optimization keeping complex catalog lookups crisp under heavy concurrent load.',
      },
    ],
    deliverables: [
      'Enterprise Backend Architecture',
      'REST & Service API Pipelines',
      'Data Validation & Security Middleware',
      'Catalog Synchronization Services',
      'Performance & Latency Tuning',
    ],
    metrics: [
      { label: 'Core Deliverable', value: 'Backend Systems' },
      { label: 'Region', value: 'Netherlands (NL)' },
      { label: 'Engineering Focus', value: 'API & Data Scale' },
    ],
  },
  {
    id: 'crompton',
    slug: 'crompton',
    number: '04',
    client: 'CROMPTON',
    scope: 'FULL WEB',
    category: 'FULL WEB · CONSUMER ELECTRICALS',
    market: 'India · Nationwide',
    year: '2026',
    websiteUrl: 'https://www.crompton.co.in',
    websiteLabel: 'crompton.co.in',
    editorialHeadline:
      'Crompton unified nationwide consumer discovery across a high-velocity full web platform.',
    shortDescription:
      'Comprehensive full-web digital flagship uniting category discovery, e-commerce journeys, dealer networks, and consumer support across India’s iconic electrical brand.',
    heroSerif: 'Velocity',
    heroSans: 'across every household',
    accentLabel: 'FULL WEB PLATFORM · MULTI-CATEGORY COMMERCE',
    overview:
      'Crompton Greaves Consumer Electricals reaches millions of households across fans, smart LED lighting, water heaters, pumps, and built-in kitchen appliances. URBrand 360 crafted a unified full-web experience capable of surfacing vast SKU depth with clean consumer clarity, brisk page speeds, and conversion-ready product exploration.',
    challenge:
      'Organizing hundreds of technical electrical SKUs, residential and agricultural pumps, warranty workflows, and store locators into one coherent web experience that remains effortless on mobile networks.',
    approach:
      'We structured a category-driven full web architecture featuring disciplined visual hierarchy, responsive specification comparison views, and direct support/dealer pathways optimized for nationwide bandwidth conditions.',
    architectureHighlights: [
      {
        title: 'Unified Multi-Category Architecture',
        detail:
          'Intuitive navigation spanning Fans, Lighting, Appliances, Pumps, and Built-in Kitchen solutions under one design system.',
      },
      {
        title: 'Consumer-First Product Pages',
        detail:
          'Clear technical specifications, warranty registration access, and buying pathways tailored for everyday household shoppers.',
      },
      {
        title: 'Mobile-Optimized Speed',
        detail:
          'Lightweight asset delivery and clean responsive grids ensuring crisp performance across diverse screen sizes and networks.',
      },
    ],
    deliverables: [
      'Full Web Design & Development',
      'Multi-Category Catalog Experience',
      'Dealer Locator & Support Integration',
      'Mobile Performance Optimization',
      'Conversion-Focused Product UI',
    ],
    metrics: [
      { label: 'Scope Delivered', value: 'Full Web' },
      { label: 'Market', value: 'Pan-India' },
      { label: 'Categories Unified', value: '5+ Core Verticals' },
    ],
  },
  {
    id: 'marc',
    slug: 'marc',
    number: '05',
    client: 'MARC. CO',
    scope: 'FULL WEB',
    category: 'FULL WEB · MANUFACTURING HERITAGE',
    market: 'India · OEM & D2C',
    year: '2026',
    websiteUrl: 'https://marc.co.in',
    websiteLabel: 'marc.co.in',
    editorialHeadline:
      'Marc. Co translated four decades of manufacturing heritage into a modern full web flagship.',
    shortDescription:
      'Complete website architecture positioning Marc Enterprises’ legacy in fans, geysers, heaters, and OEM/ODM manufacturing for both modern consumers and B2B partners.',
    heroSerif: 'Heritage',
    heroSans: 'built for modern scale',
    accentLabel: 'FULL WEB TRANSFORMATION · D2C & OEM FLAGSHIP',
    overview:
      'Founded in 1981, Marc Enterprises Private Limited commands deep manufacturing credibility across electrical appliances—producing ceiling fans, water heaters, room heaters, air coolers, and serving as a trusted OEM/ODM supplier across India. URBrand 360 built a full-web platform that honors four decades of industrial trust while projecting contemporary brand authority.',
    challenge:
      'Representing both consumer product depth and heavy multi-plant OEM/ODM manufacturing capability on one crisp, credible corporate and catalog website.',
    approach:
      'We crafted a dual-clarity full web platform pairing clean appliance category showcases with institutional manufacturing credentials, giving retail buyers, distributors, and enterprise OEM partners an authoritative first impression.',
    architectureHighlights: [
      {
        title: 'Heritage-to-Modern Positioning',
        detail:
          'Editorial presentation of Marc’s 1981 founding legacy, Baddi & Sonipat manufacturing scale, and leadership stewardship.',
      },
      {
        title: 'Appliance & OEM Showcase',
        detail:
          'Structured catalog presentation across fans, geysers, oil-filled radiators, air coolers, and contract manufacturing capabilities.',
      },
      {
        title: 'Distributor & B2B Inquiry Routing',
        detail:
          'Clear conversion funnels connecting dealers and enterprise buyers directly with Marc’s commercial desk.',
      },
    ],
    deliverables: [
      'Full Website Strategy & Build',
      'Brand Modernization & UI System',
      'Product & OEM Portfolio Structure',
      'Responsive Multi-Device Engineering',
      'B2B & Distributor Lead Funnels',
    ],
    metrics: [
      { label: 'Scope Delivered', value: 'Full Web' },
      { label: 'Heritage Since', value: '1981' },
      { label: 'Dual Audience', value: 'D2C & OEM/ODM' },
    ],
  },
];
