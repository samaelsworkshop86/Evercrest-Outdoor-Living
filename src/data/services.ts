import type { AssetKey } from './assets';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  fullDescription: string;
  highlights: string[];
  benefits: string[];
  assetKey: AssetKey;
}

export const FEATURED_HOME_SERVICES: ServiceItem[] = [
  {
    id: 'landscape-design',
    number: '01',
    title: 'Landscape Design',
    shortTitle: 'Landscape Design',
    summary:
      'Master site planning that harmonizes architectural sightlines, natural grades, and botanical seasons into one cohesive property vision.',
    fullDescription:
      'Every enduring outdoor environment begins on paper. We study sun orientation, drainage topography, interior window views, and architectural proportions to craft scaled master plans covering layout geometry, specimen placement, and hardscape material palettes.',
    highlights: ['Site & Grade Layout', 'Botanical Plant Selection', 'Four-Season Garden Design', 'Phased Outdoor Planning'],
    benefits: [
      'Prevents costly installation guesswork with clear spatial scaling',
      'Balances shade, privacy screening, and year-round foliage color',
      'Aligns exterior textures directly with your home’s architecture',
    ],
    assetKey: 'stonePath',
  },
  {
    id: 'garden-installation',
    number: '02',
    title: 'Garden Installation',
    shortTitle: 'Garden Installation',
    summary:
      'Layered perennial borders, specimen evergreens, enriched planting beds, and full front-or-backyard botanical renovations.',
    fullDescription:
      'Healthy gardens depend on what lies beneath the surface. Our crews excavate compacted soils, amend beds with rich organic compost, sculpt clean stone or spade-cut edges, and install nursery-selected shrubs, perennials, and ornamental trees at proper spacing for mature growth.',
    highlights: ['Curated Flower Beds', 'Evergreen & Flowering Shrubs', 'Triple-Shredded Mulching', 'Complete Bed Renovations'],
    benefits: [
      'Deep root-zone soil preparation accelerates plant establishment',
      'Thoughtful bloom succession delivers color from spring through autumn',
      'Natural hardwood mulch conserves moisture and suppresses weeds',
    ],
    assetKey: 'crewPlanting',
  },
  {
    id: 'lawn-care',
    number: '03',
    title: 'Lawn Care & Maintenance',
    shortTitle: 'Lawn Care & Maintenance',
    summary:
      'Crisp turf mowing, precision bed edging, hedge shaping, seasonal cleanups, and full sod installation for thick, uniform lawns.',
    fullDescription:
      'A manicured lawn frames every architectural element on a property. Whether establishing a brand-new turf expanse with laser-graded soil and dense sod or maintaining established grounds through calibrated mowing, clean bed edging, and seasonal pruning, we preserve pristine curb appeal.',
    highlights: ['Precision Mowing & Striping', 'Crisp Perimeter Edging', 'Spring & Fall Cleanups', 'Sod & Turf Improvement'],
    benefits: [
      'Consistent blade height strengthens turf density and root depth',
      'Timely hedge shearing keeps formal geometry clean without stressing plants',
      'Seasonal debris clearing protects turf health over winter months',
    ],
    assetKey: 'lawnMowing',
  },
  {
    id: 'patios-hardscaping',
    number: '04',
    title: 'Patios & Hardscaping',
    shortTitle: 'Patios & Hardscaping',
    summary:
      'Architectural flagstone terraces, permeable paver courtyards, and natural stone walkways engineered for lasting level stability.',
    fullDescription:
      'Hardscaping creates the outdoor rooms where life unfolds. We construct natural bluestone, limestone, and architectural paver patios atop deep, compacted open-graded bases with subtle pitch for positive drainage—ensuring walkways and dining terraces remain true through freeze-thaw cycles.',
    highlights: ['Natural Stone Patios', 'Stepping & Paver Walkways', 'Poolside Terracing', 'Precision Joint Finishing'],
    benefits: [
      'Open-graded aggregate bases resist settling and frost heave',
      'Slip-resistant stone textures suit dining, fire, and poolside zones',
      'Clean border bands define outdoor circulation naturally',
    ],
    assetKey: 'patioDining',
  },
  {
    id: 'retaining-walls',
    number: '05',
    title: 'Retaining Walls & Stonework',
    shortTitle: 'Retaining Walls & Stonework',
    summary:
      'Structural stacked-stone retaining walls, terraced steps, seat walls, and integrated waterfall stonework that sculpt sloped terrain.',
    fullDescription:
      'Sloped yards hold extraordinary potential when terraced with structural masonry. From dry-stack natural stone walls and illuminated bluestone risers to integrated spillway water features, our stonework transforms steep grades into usable garden tiers and sheltered gathering lounges.',
    highlights: ['Structural Retaining Walls', 'Terraced Stone Staircases', 'Natural Boulder Placement', 'Spillway Water Features'],
    benefits: [
      'Geogrid reinforcement and perforated drainage protect wall longevity',
      'Unlocks flat, functional patio space on sloped residential lots',
      'Seat-height walls double as permanent architectural perimeter seating',
    ],
    assetKey: 'retainingWaterfall',
  },
  {
    id: 'outdoor-living',
    number: '06',
    title: 'Outdoor Living Spaces',
    shortTitle: 'Outdoor Living Spaces',
    summary:
      'Custom timber pergolas, stone fireplaces, sunken fire-pit lounges, and alfresco dining environments designed for year-round gathering.',
    fullDescription:
      'We extend the warmth and comfort of your interior living room outdoors. Whether anchored by a custom masonry fireplace under a cedar pergola, a built-in fire pit with Adirondack seating, or a poolside lounge pavilion, every element is proportioned for effortless hosting.',
    highlights: ['Custom Pergolas & Pavilions', 'Fire Pits & Stone Fireplaces', 'Alfresco Dining Zones', 'Built-In Lounge Seating'],
    benefits: [
      'Overhead shelter and radiant fire warmth extend your outdoor season',
      'Integrated task and ambient lighting transitions smoothly into evening',
      'Durable weather-tested materials age gracefully with minimal upkeep',
    ],
    assetKey: 'pergolaFireplace',
  },
];

export const FULL_SERVICES_PAGE: ServiceItem[] = [
  FEATURED_HOME_SERVICES[0],
  FEATURED_HOME_SERVICES[1],
  FEATURED_HOME_SERVICES[2],
  {
    id: 'hardscaping',
    number: '04',
    title: 'Hardscaping & Stonework',
    shortTitle: 'Hardscaping',
    summary:
      'Patios, stone walkways, structural retaining walls, and custom masonry engineered from the sub-base upward.',
    fullDescription:
      'Hardscaping anchors the spatial rhythm of a landscape. Our masons build natural flagstone patios, meandering stepping-stone walkways, structural retaining walls, and terraced garden steps using deep compacted aggregate foundations and concealed drainage—delivering clean architectural geometry built for decades.',
    highlights: ['Custom Flagstone Patios', 'Curved Garden Walkways', 'Structural Retaining Walls', 'Hand-Set Natural Stone'],
    benefits: [
      'Engineered drainage prevents pooling and protects adjacent foundations',
      'Multi-level terracing turns challenging slopes into serene outdoor rooms',
      'Timeless natural stone palettes complement both modern and traditional homes',
    ],
    assetKey: 'crewPavers',
  },
  {
    ...FEATURED_HOME_SERVICES[5],
    number: '05',
  },
  {
    id: 'landscape-lighting',
    number: '06',
    title: 'Landscape Lighting',
    shortTitle: 'Landscape Lighting',
    summary:
      'Low-voltage architectural uplighting, recessed stair treads, path illumination, and warm garden accents that reveal your grounds after dusk.',
    fullDescription:
      'Thoughtful illumination transforms how a property feels from twilight onward. Using solid brass low-voltage fixtures with warm 2700K color temperatures, we layer recessed riser lights along stone steps, subtle path washes, water-feature uplighting, and canopy grazing without harsh glare.',
    highlights: ['Walkway & Step Riser Lights', 'Garden & Specimen Uplighting', 'Architectural Wall Washing', 'Water Feature Accents'],
    benefits: [
      'Enhances safe evening footing across terraced steps and stone paths',
      'Highlights stonework texture, specimen trees, and water movement at night',
      'Energy-efficient LED transformers with dusk-to-dawn astronomical timers',
    ],
    assetKey: 'heroTerraced',
  },
];
