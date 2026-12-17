export type PageRoute = '/' | '/services' | '/our-work' | '/about-contact';

export interface NavItem {
  label: string;
  route: PageRoute;
  title: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Home',
    route: '/',
    title: 'Evercrest Outdoor Living | Your Outdoors. Reimagined.',
    description:
      'Thoughtfully designed landscapes, patios, gardens, stonework, and outdoor living spaces by Evercrest Outdoor Living.',
  },
  {
    label: 'Services',
    route: '/services',
    title: 'Landscaping Services | Evercrest Outdoor Living',
    description:
      'Explore bespoke landscape design, garden installation, lawn care, hardscaping, outdoor living structures, and architectural lighting.',
  },
  {
    label: 'Our Work',
    route: '/our-work',
    title: 'Our Work & Portfolio Gallery | Evercrest Outdoor Living',
    description:
      'Browse demonstration outdoor transformations including terraced patios, retaining walls, custom pergolas, water features, and garden plantings.',
  },
  {
    label: 'About & Contact',
    route: '/about-contact',
    title: 'About & Request a Free Estimate | Evercrest Outdoor Living',
    description:
      'Learn about Evercrest Outdoor Living’s craftsmanship standards, five-step process, and submit a demonstration estimate request.',
  },
];
