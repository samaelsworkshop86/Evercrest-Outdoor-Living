export interface CompanyPillar {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  details: string;
}

export interface DemoTeamProfile {
  id: string;
  roleTitle: string;
  discipline: string;
  label: string;
  bio: string;
  assetKey: 'plantingCloseup' | 'hedgeTrimming' | 'crewPavers';
}

export const COMPANY_INFO = {
  name: 'Evercrest Outdoor Living',
  shortName: 'Evercrest',
  tagline: 'Transforming Landscapes. Elevating Living.',
  demoNotice:
    'Demonstration Showcase: Contact details, team profiles, and portfolio entries below are editable placeholders created for preview purposes.',
  contact: {
    phoneLabel: '(555) 014-8920 (Demo)',
    phoneHref: 'tel:+15550148920',
    emailLabel: 'hello@evercrest-demo.example',
    emailHref: 'mailto:hello@evercrest-demo.example',
    addressLabel: '420 Cedar Ridge Way, Demo District (Placeholder Studio)',
    hoursLabel: 'Mon – Fri · 8:00 AM – 6:00 PM (Demo Hours)',
  },
  socialPlaceholders: [
    { label: 'Instagram (Demo)', platform: 'Instagram' },
    { label: 'Pinterest (Demo)', platform: 'Pinterest' },
    { label: 'Houzz (Demo)', platform: 'Houzz' },
  ],
} as const;

export const WHY_CHOOSE_PILLARS: CompanyPillar[] = [
  {
    number: '01',
    title: 'Architectural Craftsmanship',
    description:
      'Every terrace, retaining wall, and garden edge is built on properly compacted bases, drainage engineering, and hand-fitted stonework made to endure decades of seasons.',
  },
  {
    number: '02',
    title: 'Uncompromising Attention to Detail',
    description:
      'From laser-leveled paver joints and hidden low-voltage wiring to crisp bed lines, we finish the unseen details as carefully as the focal views.',
  },
  {
    number: '03',
    title: 'Personalized Landscape Designs',
    description:
      'No cookie-cutter templates. Each master plan responds directly to your home’s architecture, sun exposure, soil profile, and how your household gathers outdoors.',
  },
  {
    number: '04',
    title: 'Reliable Project Management',
    description:
      'Clear schedules, clean daily job-site standards, and consistent milestone communication keep every phase moving smoothly from excavation to final planting.',
  },
  {
    number: '05',
    title: 'Enduring Quality Materials',
    description:
      'We specify natural quarried stone, regionally hardy nursery stock, commercial-grade brass lighting, and breathable soils built for long-term vitality.',
  },
  {
    number: '06',
    title: 'Customer-Focused Stewardship',
    description:
      'Our work continues after installation with clear care guidance and responsive seasonal support so your landscape matures gracefully year after year.',
  },
];

export const PROCESS_TIMELINE: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery',
    summary: 'Site walk, goals & architectural alignment',
    details:
      'We evaluate grades, drainage patterns, existing canopy, sun angles, and how you want to use your grounds across every season.',
  },
  {
    step: '02',
    title: 'Consultation',
    summary: 'Material palette, scope & budget clarity',
    details:
      'Together we review natural stone samples, planting moods, lighting concepts, and phased investment options tailored to your property.',
  },
  {
    step: '03',
    title: 'Planning',
    summary: 'Scaled master plan & engineering details',
    details:
      'Our design plan maps precise elevations, hardscape geometry, botanical schedules, and irrigation or low-voltage routing before ground is broken.',
  },
  {
    step: '04',
    title: 'Execution',
    summary: 'Disciplined craftsmanship on site',
    details:
      'Dedicated hardscape masons and horticultural crews build from the ground up—base preparation, stone setting, soil conditioning, and specimen planting.',
  },
  {
    step: '05',
    title: 'Completion',
    summary: 'Final walkthrough & seasonal care guide',
    details:
      'We test every lighting zone, inspect finishes together at dusk if illuminated, and deliver a practical care roadmap for enduring performance.',
  },
];

export const DEMO_TEAM_PROFILES: DemoTeamProfile[] = [
  {
    id: 'demo-design-lead',
    roleTitle: 'Horticultural & Planting Lead',
    discipline: 'Soil Conditioning · Perennial & Specimen Planting',
    label: 'Demonstration Role Profile',
    bio: 'Represents the planting craftsmanship standards illustrated in our showcase—focused on root-zone preparation, native layering, and four-season botanical structure.',
    assetKey: 'plantingCloseup',
  },
  {
    id: 'demo-stewardship-lead',
    roleTitle: 'Estate Turf & Hedge Specialist',
    discipline: 'Fine Pruning · Turf Renovation & Seasonal Care',
    label: 'Demonstration Role Profile',
    bio: 'Represents precision groundskeeping practices—clean sightline shearing, balanced soil nutrition, and calibrated mowing heights for dense, resilient lawns.',
    assetKey: 'hedgeTrimming',
  },
  {
    id: 'demo-hardscape-lead',
    roleTitle: 'Master Hardscape & Stone Mason',
    discipline: 'Natural Flagstone · Retaining Walls & Terracing',
    label: 'Demonstration Role Profile',
    bio: 'Represents structural stonework standards—deep aggregate base engineering, tight joint tolerances, and custom fire-feature and stair fabrication.',
    assetKey: 'crewPavers',
  },
];
