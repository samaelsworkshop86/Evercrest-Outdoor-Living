export interface SiteAsset {
  id: string;
  src: string;
  alt: string;
  cropClass?: string;
}

export type AssetKey =
  | 'logo'
  | 'heroTerraced'
  | 'stonePath'
  | 'crewPlanting'
  | 'modernLawn'
  | 'plantingCloseup'
  | 'poolPatio'
  | 'pergolaFireplace'
  | 'patioDining'
  | 'retainingWaterfall'
  | 'lawnMowing'
  | 'crewSod'
  | 'hedgeTrimming'
  | 'crewPavers'
  | 'waterfallPond';

export const SITE_ASSETS: Record<AssetKey, SiteAsset> = {
  logo: {
    id: 'logo',
    src: './assets/aistudio/logo-evercrest_1cea5996.jpg',
    alt: 'Evercrest Outdoor Living gold leaf emblem and wordmark',
  },
  heroTerraced: {
    id: 'heroTerraced',
    src: './assets/aistudio/hero-terraced-patio-firepit_583df137.jpg',
    alt: 'Multi-level terraced natural stone patio with illuminated steps, retaining walls, lush borders, and a warm fire pit at dusk',
  },
  stonePath: {
    id: 'stonePath',
    src: './assets/aistudio/stone-path-luxury-home_514c7aaf.jpg',
    alt: 'Large natural flagstone walkway winding beside a boulder stream and perennial garden toward a craftsman residence at sunset',
  },
  crewPlanting: {
    id: 'crewPlanting',
    src: './assets/aistudio/crew-planting-garden_a36b1ed4.jpg',
    alt: 'Demonstration landscape installation team planting hydrangeas, lavender, and hostas in sculpted mulched beds',
  },
  modernLawn: {
    id: 'modernLawn',
    src: './assets/aistudio/modern-home-lawn-garden_f8458f1b.jpg',
    alt: 'Contemporary residence framed by a manicured emerald lawn, sculpted boxwood hedges, and colorful perennial borders in golden light',
  },
  plantingCloseup: {
    id: 'plantingCloseup',
    src: './assets/aistudio/landscaper-planting-closeup_665e56ce.jpg',
    alt: 'Landscape craftsman kneeling along stone bed edging to plant evergreen shrubs in rich dark topsoil',
  },
  poolPatio: {
    id: 'poolPatio',
    src: './assets/aistudio/pool-patio-outdoor-living_49c31964.jpg',
    alt: 'Architectural poolside courtyard featuring a recessed fire-table lounge, covered pergola dining area, and warm step lighting',
  },
  pergolaFireplace: {
    id: 'pergolaFireplace',
    src: './assets/aistudio/pergola-fireplace_1d37abbe.jpg',
    alt: 'Custom timber pergola with warm overhead string lighting beside an outdoor stacked-stone fireplace and lounge seating',
    cropClass: 'scale-[1.07] object-bottom',
  },
  patioDining: {
    id: 'patioDining',
    src: './assets/aistudio/patio-dining_a53e96e7.jpg',
    alt: 'Flagstone dining terrace with market umbrella, cushioned seating, exterior lanterns, and manicured container plantings',
    cropClass: 'scale-[1.08] object-top',
  },
  retainingWaterfall: {
    id: 'retainingWaterfall',
    src: './assets/aistudio/retaining-wall-waterfall_b838e822.jpg',
    alt: 'Tiered stacked-stone retaining wall featuring an integrated illuminated waterfall spillway and ornamental grasses',
  },
  lawnMowing: {
    id: 'lawnMowing',
    src: './assets/aistudio/lawn-mowing_58de50e4.jpg',
    alt: 'Precision turf mowing across a lush residential lawn during warm morning light',
    cropClass: 'scale-[1.07] object-bottom',
  },
  crewSod: {
    id: 'crewSod',
    src: './assets/aistudio/crew-installing-sod_4e7d4852.jpg',
    alt: 'Demonstration turf specialists unrolling and seaming fresh dense sod across a prepared lawn grade',
    cropClass: 'scale-[1.07] object-top',
  },
  hedgeTrimming: {
    id: 'hedgeTrimming',
    src: './assets/aistudio/collage2-r2c4_1e84be87.jpg',
    alt: 'Horticultural technician shaping a dense evergreen privacy hedge with precision shears',
    cropClass: 'scale-[1.24] origin-bottom object-center',
  },
  crewPavers: {
    id: 'crewPavers',
    src: './assets/aistudio/collage2-r3c3_b42cebd4.jpg',
    alt: 'Hardscape masonry crew fitting interlocking natural stone pavers and dry-stack block edging',
    cropClass: 'scale-[1.06] object-center',
  },
  waterfallPond: {
    id: 'waterfallPond',
    src: './assets/aistudio/collage2-r4c2_35441a3e.jpg',
    alt: 'Natural boulder waterfall cascading into a tranquil illuminated garden pond surrounded by lush ferns and shrubs',
    cropClass: 'scale-[1.16] origin-bottom-left object-center',
  },
};
