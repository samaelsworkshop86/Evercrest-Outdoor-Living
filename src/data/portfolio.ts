import type { AssetKey } from './assets';

export type PortfolioCategory =
  | 'All Projects'
  | 'Residential Landscaping'
  | 'Garden Design'
  | 'Hardscaping'
  | 'Patios & Outdoor Living'
  | 'Lawn Transformations'
  | 'Landscape Lighting';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  'Residential Landscaping',
  'Garden Design',
  'Hardscaping',
  'Patios & Outdoor Living',
  'Lawn Transformations',
  'Landscape Lighting',
];

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Projects'>;
  secondaryCategories?: Exclude<PortfolioCategory, 'All Projects'>[];
  shortDescription: string;
  fullDescription: string;
  workPerformed: string[];
  designDetails: {
    label: string;
    value: string;
  }[];
  assetKey: AssetKey;
  additionalAssetKeys: AssetKey[];
  featuredOnHome?: boolean;
  aspectHint?: 'tall' | 'wide' | 'square';
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'terraced-firepit-sanctuary',
    title: 'Terraced Bluestone Patio & Fire Pit',
    category: 'Patios & Outdoor Living',
    secondaryCategories: ['Hardscaping', 'Landscape Lighting'],
    shortDescription:
      'Demonstration showcase of multi-tier stone retaining walls, illuminated bluestone risers, and a circular sunken fire-pit terrace.',
    fullDescription:
      'This demonstration concept illustrates how a sloped rear yard can be sculpted into layered outdoor rooms. Dry-stacked retaining walls retain lush hydrangea and evergreen terraces while wide bluestone stairs guide guests down to a generous paver patio anchored by a natural stone fire pit.',
    workPerformed: [
      'Multi-tier structural retaining walls with concealed drainage',
      'Custom bluestone stair treads with recessed brass riser lights',
      'Circular stone fire pit on full-range thermal paver patio',
      'Perimeter perennial and hydrangea planting beds',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Primary Stone', value: 'Full-Range Bluestone & Quarry Block' },
      { label: 'Lighting Tone', value: '2700K Warm Architectural Brass' },
    ],
    assetKey: 'heroTerraced',
    additionalAssetKeys: ['retainingWaterfall', 'crewPavers'],
    featuredOnHome: true,
    aspectHint: 'wide',
  },
  {
    id: 'poolside-courtyard-pavilion',
    title: 'Architectural Poolside Courtyard & Lounge',
    category: 'Patios & Outdoor Living',
    secondaryCategories: ['Residential Landscaping', 'Landscape Lighting'],
    shortDescription:
      'Demonstration showcase pairing a linear lap pool, recessed fire-table lounge, and covered dining pergola with subtle step lighting.',
    fullDescription:
      'Designed around clean contemporary lines, this demonstration estate courtyard balances open lounging space with framed garden greenery. Large-format limestone paving flows seamlessly from the poolside deck to an intimate fire lounge and sheltered dining pavilion.',
    workPerformed: [
      'Large-format limestone terrace and raised garden step risers',
      'Custom dark-steel and timber dining pavilion over dry-stack wall',
      'Recessed gas fire-table seating zone with perimeter planters',
      'Frameless glass pool barrier and layered evergreen privacy beds',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Paving Palette', value: 'Honed Neutral Limestone' },
      { label: 'Planting Style', value: 'Architectural Olive, Fern & Hosta' },
    ],
    assetKey: 'poolPatio',
    additionalAssetKeys: ['modernLawn', 'patioDining'],
    featuredOnHome: true,
    aspectHint: 'tall',
  },
  {
    id: 'creekside-flagstone-approach',
    title: 'Creekside Flagstone Entry & Perennial Walk',
    category: 'Residential Landscaping',
    secondaryCategories: ['Garden Design', 'Hardscaping'],
    shortDescription:
      'Demonstration front approach weaving oversized flagstone slabs beside a natural boulder streambed and vibrant meadow plantings.',
    fullDescription:
      'Rather than a conventional straight concrete path, this demonstration entry guides visitors along monumental irregular flagstones set in fine turf ribbons alongside a dry-laid boulder water channel and layered ornamental grasses.',
    workPerformed: [
      'Oversized irregular flagstone stepping walkway with turf joints',
      'Natural mossy boulder streambed and recirculating cascade',
      'Pollinator-friendly perennial, salvia, and ornamental grass borders',
      'Specimen deciduous canopy trees framing sunset sightlines',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Walkway Format', value: 'Monumental Natural Flagstone' },
      { label: 'Garden Focus', value: 'Four-Season Meadow Texture' },
    ],
    assetKey: 'stonePath',
    additionalAssetKeys: ['waterfallPond', 'crewPlanting'],
    featuredOnHome: true,
    aspectHint: 'wide',
  },
  {
    id: 'modern-estate-boxwood-lawn',
    title: 'Contemporary Estate Lawn & Boxwood Parterre',
    category: 'Lawn Transformations',
    secondaryCategories: ['Garden Design', 'Residential Landscaping'],
    shortDescription:
      'Demonstration residence framed by sculpted evergreen hedges, vibrant perennial borders, and an expansive manicured lawn.',
    fullDescription:
      'This demonstration property illustrates how crisp geometric greenery softens minimalist architecture. Tiered boxwood hedging establishes serene foreground structure while bright dahlia, rose, and perennial ribbons soften the outer edges.',
    workPerformed: [
      'Laser-graded fine turf lawn establishment and border edging',
      'Multi-tier boxwood hedge architecture and dome topiary accents',
      'Layered seasonal color borders framing central lawn vista',
      'Architectural stone terrace steps connecting interior to lawn',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Turf Finish', value: 'Dense Fine-Fescue / Rye Blend' },
      { label: 'Hedge Structure', value: 'Sculpted Evergreen Boxwood' },
    ],
    assetKey: 'modernLawn',
    additionalAssetKeys: ['hedgeTrimming', 'crewSod'],
    featuredOnHome: true,
    aspectHint: 'square',
  },
  {
    id: 'timber-pergola-hearth-lounge',
    title: 'Cedar Pergola & Stacked-Stone Fireplace',
    category: 'Patios & Outdoor Living',
    secondaryCategories: ['Landscape Lighting', 'Hardscaping'],
    shortDescription:
      'Demonstration outdoor living room anchored by a custom timber pergola, warm bistro string lighting, and wood-burning hearth.',
    fullDescription:
      'Built for evening conversation across three seasons, this demonstration lounge combines overhead timber shade beams with a full-height stacked-stone chimney fireplace and natural irregular flagstone flooring.',
    workPerformed: [
      'Custom stained timber pergola with integrated warm café lighting',
      'Full-height natural stacked-stone fireplace with bluestone hearth',
      'Irregular natural flagstone terrace and container herb accents',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Structure', value: 'Heavy Timber Overhead Pergola' },
      { label: 'Focal Point', value: 'Masonry Outdoor Fireplace' },
    ],
    assetKey: 'pergolaFireplace',
    additionalAssetKeys: ['patioDining', 'heroTerraced'],
    aspectHint: 'wide',
  },
  {
    id: 'illuminated-retaining-waterfall',
    title: 'Illuminated Retaining Wall & Spillway',
    category: 'Hardscaping',
    secondaryCategories: ['Landscape Lighting'],
    shortDescription:
      'Demonstration stacked-stone retaining wall integrating a sleek sheet waterfall spillway and warm architectural uplighting.',
    fullDescription:
      'Combining structural grade retention with tranquil water acoustics, this demonstration wall uses crisp architectural stone courses, a recessed stainless spillway, ornamental maiden grasses, and calibrated wall-wash uplights.',
    workPerformed: [
      'Structural stacked-stone retaining wall with bluestone cap',
      'Recessed sheet-flow waterfall spillway and basin reservoir',
      'Low-voltage directional uplighting on grasses and masonry',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Masonry', value: 'Split-Face Natural Stone & Bluestone Cap' },
      { label: 'Feature', value: 'Illuminated Linear Spillway' },
    ],
    assetKey: 'retainingWaterfall',
    additionalAssetKeys: ['waterfallPond', 'heroTerraced'],
    aspectHint: 'wide',
  },
  {
    id: 'al-fresco-flagstone-terrace',
    title: 'Al Fresco Dining Terrace & Entry Steps',
    category: 'Patios & Outdoor Living',
    secondaryCategories: ['Hardscaping'],
    shortDescription:
      'Demonstration stone dining terrace outside glass french doors with warm exterior wall sconces and manicured container foliage.',
    fullDescription:
      'Positioned steps from the kitchen, this demonstration dining courtyard extends interior hospitality onto wide-format square and rectangular bluestone pavers accented with boxwood planters and gentle step lighting.',
    workPerformed: [
      'Thermal bluestone dining terrace with soldier-course border',
      'Wide stone threshold steps with under-tread LED wash',
      'Specimen topiary container plantings and perimeter shrubs',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Use Case', value: 'Six-to-Eight Seat Outdoor Dining' },
      { label: 'Material', value: 'Dimensional Thermal Bluestone' },
    ],
    assetKey: 'patioDining',
    additionalAssetKeys: ['pergolaFireplace', 'poolPatio'],
    aspectHint: 'square',
  },
  {
    id: 'hydrangea-lavender-front-beds',
    title: 'Hydrangea & Lavender Front Foundation Beds',
    category: 'Garden Design',
    secondaryCategories: ['Residential Landscaping'],
    shortDescription:
      'Demonstration crew installation featuring sweeping mulched front beds layered with hydrangeas, English lavender, and variegated hostas.',
    fullDescription:
      'Illustrating our botanical installation craft, this demonstration front-yard renovation replaces sparse turf edges with deeply amended dark hardwood mulch beds populated by pollinator-rich lavender, blue mophead hydrangeas, and lush foliage textures.',
    workPerformed: [
      'Curvilinear bed excavation and compost soil conditioning',
      'Layered planting of hydrangea, lavender, and variegated hosta',
      'Triple-shredded dark hardwood mulch finish and crisp spade edging',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Key Flora', value: 'Hydrangea · Lavender · Hosta' },
      { label: 'Bed Finish', value: 'Compost-Amended Dark Mulch' },
    ],
    assetKey: 'crewPlanting',
    additionalAssetKeys: ['plantingCloseup', 'stonePath'],
    aspectHint: 'square',
  },
  {
    id: 'natural-boulder-pond-cascade',
    title: 'Naturalistic Boulder Pond & Twin Cascade',
    category: 'Landscape Lighting',
    secondaryCategories: ['Garden Design', 'Hardscaping'],
    shortDescription:
      'Demonstration two-tier granite boulder waterfall feeding a tranquil illuminated garden pond framed by maples and ferns.',
    fullDescription:
      'Designed as a quiet backyard focal point, this demonstration water garden layers weathered granite boulders to form twin natural cascades, accented with warm underwater and path lighting for serene evening reflection.',
    workPerformed: [
      'Two-tier naturalistic boulder waterfall construction',
      'Skimmer filtration pond basin with natural gravel shelf',
      'Submersible and shoreline brass accent lighting',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Stonework', value: 'Weathered Fieldstone & Granite Boulders' },
      { label: 'Illumination', value: 'Submerged & Path Brass Fixtures' },
    ],
    assetKey: 'waterfallPond',
    additionalAssetKeys: ['retainingWaterfall', 'stonePath'],
    aspectHint: 'wide',
  },
  {
    id: 'fresh-sod-lawn-renovation',
    title: 'Precision Grade & Instant Sod Installation',
    category: 'Lawn Transformations',
    secondaryCategories: ['Residential Landscaping'],
    shortDescription:
      'Demonstration full turf replacement showing fine-graded topsoil preparation and tight staggered sod seams.',
    fullDescription:
      'Establishing a healthy lawn starts with soil preparation. This demonstration project depicts laser-leveled topsoil conditioning, starter root nourishment, and tight staggered-joint turf rolling for immediate green coverage.',
    workPerformed: [
      'Sub-grade leveling and organic topsoil incorporation',
      'Staggered-seam nursery sod installation and rolling',
      'Initial deep irrigation calibration and edge trimming',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Method', value: 'Staggered Seam Turf Rolling' },
      { label: 'Prep', value: 'Screen-Topped Loam Base' },
    ],
    assetKey: 'crewSod',
    additionalAssetKeys: ['lawnMowing', 'modernLawn'],
    aspectHint: 'square',
  },
  {
    id: 'paver-masonry-craft-installation',
    title: 'Custom Stone Paver & Border Masonry',
    category: 'Hardscaping',
    secondaryCategories: ['Patios & Outdoor Living'],
    shortDescription:
      'Demonstration hardscape craftsmanship showing compacted aggregate base preparation and hand-fitted cut stone pavers.',
    fullDescription:
      'Longevity in hardscaping lives in base engineering and tight stone cuts. This demonstration installation highlights multi-person masonry coordination, level string-line alignment, and precision edge restraints.',
    workPerformed: [
      'Excavation and multi-lift compacted crushed-stone base',
      'String-line screeded bedding layer and hand-fitted stone blocks',
      'Polymeric joint stabilization and perimeter soldier curbing',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Foundation', value: 'Compacted Open-Graded Aggregate' },
      { label: 'Technique', value: 'Hand-Fitted Natural & Cut Stone' },
    ],
    assetKey: 'crewPavers',
    additionalAssetKeys: ['heroTerraced', 'patioDining'],
    aspectHint: 'wide',
  },
  {
    id: 'evergreen-border-soil-craft',
    title: 'Specimen Shrub Planting & Bed Edging',
    category: 'Garden Design',
    secondaryCategories: ['Residential Landscaping'],
    shortDescription:
      'Demonstration detail of careful hand-planting into enriched organic beds bordered by clean stone walkway edges.',
    fullDescription:
      'Focused on botanical longevity, this demonstration installation illustrates proper root-ball depth, generous bed conditioning, and clean transitions between planted borders and stone garden paths.',
    workPerformed: [
      'Deep soil aeration and organic compost blending',
      'Precision root-flare elevation planting of evergreen shrubs',
      'Clean stone border integration along garden walkway',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Focus', value: 'Root-Zone Conditioning & Spacing' },
      { label: 'Border', value: 'Flush Stone Walkway Edge' },
    ],
    assetKey: 'plantingCloseup',
    additionalAssetKeys: ['crewPlanting', 'modernLawn'],
    aspectHint: 'square',
  },
  {
    id: 'estate-hedge-sculpting',
    title: 'Architectural Hedge Shaping & Privacy Screen',
    category: 'Lawn Transformations',
    secondaryCategories: ['Garden Design'],
    shortDescription:
      'Demonstration fine horticultural shearing maintaining dense, sunlit evergreen privacy hedges with clean sightlines.',
    fullDescription:
      'Mature privacy hedges require disciplined seasonal shaping—tapering slightly wider at the base so sunlight reaches lower foliage while preserving crisp architectural lines along property boundaries.',
    workPerformed: [
      'Precision hand-shearing with tapered sunlight profile',
      'Selective interior thinning for healthy air circulation',
      'Clean debris collection and root-zone moisture check',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Discipline', value: 'Estate Horticultural Pruning' },
      { label: 'Profile', value: 'Tapered Dense Privacy Screen' },
    ],
    assetKey: 'hedgeTrimming',
    additionalAssetKeys: ['modernLawn', 'lawnMowing'],
    aspectHint: 'square',
  },
  {
    id: 'seasonal-turf-stewardship',
    title: 'Precision Morning Turf Care & Striping',
    category: 'Lawn Transformations',
    secondaryCategories: ['Residential Landscaping'],
    shortDescription:
      'Demonstration routine estate lawn stewardship featuring sharp-blade mowing, crisp patterns, and balanced turf health.',
    fullDescription:
      'Consistent mowing cadence with freshly sharpened blades prevents turf shredding and moisture loss. This demonstration maintenance pass maintains dense emerald cover across open residential grounds.',
    workPerformed: [
      'Calibrated deck-height mowing with alternating stripe direction',
      'String-trimming along stone walls and tree rings',
      'Hardscape blow-off leaving patios spotless after service',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Cadence', value: 'Seasonal Weekly Turf Stewardship' },
      { label: 'Finish', value: 'Clean Alternating Lawn Stripes' },
    ],
    assetKey: 'lawnMowing',
    additionalAssetKeys: ['crewSod', 'modernLawn'],
    aspectHint: 'wide',
  },
  {
    id: 'dusk-architectural-step-lighting',
    title: 'Dusk Architectural Step & Terrace Lighting',
    category: 'Landscape Lighting',
    secondaryCategories: ['Hardscaping', 'Patios & Outdoor Living'],
    shortDescription:
      'Demonstration evening illumination study layering warm step-tread LEDs, retaining-wall washes, and subtle path beacons.',
    fullDescription:
      'Focusing specifically on twilight illumination design, this demonstration showcases how understated 2700K fixtures highlight masonry texture, eliminate dark stair transitions, and create an inviting evening glow without light trespass.',
    workPerformed: [
      'Concealed under-cap step riser fixtures on multi-tier stairs',
      'Low-glare copper and brass path lights bordering curved beds',
      'Directional tree-canopy uplighting to frame perimeter woods',
    ],
    designDetails: [
      { label: 'Concept Type', value: 'Demonstration Showcase' },
      { label: 'Color Temp', value: '2700K Warm Architectural Glow' },
      { label: 'Control', value: 'Astronomical Dusk-to-Dawn Timer' },
    ],
    assetKey: 'heroTerraced',
    additionalAssetKeys: ['waterfallPond', 'poolPatio'],
    aspectHint: 'tall',
  },
];

export interface BeforeAfterPair {
  id: string;
  title: string;
  subtitle: string;
  beforeLabel: string;
  afterLabel: string;
  beforeAssetKey: AssetKey;
  afterAssetKey: AssetKey;
  caption: string;
}

export const HOME_BEFORE_AFTER: BeforeAfterPair = {
  id: 'home-turf-to-courtyard',
  title: 'From Fresh Grade to Finished Outdoor Sanctuary',
  subtitle: 'Demonstration imagery comparing site preparation against a completed terraced landscape.',
  beforeLabel: 'Site Preparation (Demo)',
  afterLabel: 'Completed Sanctuary (Demo)',
  beforeAssetKey: 'crewSod',
  afterAssetKey: 'heroTerraced',
  caption:
    'Demonstration Before & After: Drag the handle left or right to compare early turf/grade preparation with a finished multi-level stone patio and lighting concept.',
};

export const GALLERY_BEFORE_AFTERS: BeforeAfterPair[] = [
  {
    id: 'gallery-hardscape-transformation',
    title: 'Masonry Installation to Evening Terrace',
    subtitle: 'Demonstration hardscape build sequence',
    beforeLabel: 'Base & Paver Setting (Demo)',
    afterLabel: 'Finished Patio & Fire Pit (Demo)',
    beforeAssetKey: 'crewPavers',
    afterAssetKey: 'heroTerraced',
    caption:
      'Demonstration imagery illustrating structural stone setting transitioning into an illuminated terraced fire-pit patio.',
  },
  {
    id: 'gallery-garden-transformation',
    title: 'Fresh Bed Planting to Mature Estate Grounds',
    subtitle: 'Demonstration horticultural evolution',
    beforeLabel: 'Initial Bed Planting (Demo)',
    afterLabel: 'Established Lawn & Borders (Demo)',
    beforeAssetKey: 'crewPlanting',
    afterAssetKey: 'modernLawn',
    caption:
      'Demonstration imagery contrasting early perennial installation with mature sculpted hedges and manicured lawn.',
  },
];
