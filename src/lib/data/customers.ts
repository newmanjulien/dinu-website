export const CUSTOMER_BRANDS = [
  {
    id: 'rippling',
    name: 'Rippling',
    src: '/logos/rippling.svg',
    width: 127,
    height: 18
  },
  {
    id: 'ramp',
    name: 'Ramp',
    src: '/logos/ramp.svg',
    width: 71,
    height: 20
  },
  {
    id: 'replit',
    name: 'Replit',
    src: '/logos/replit.svg',
    width: 71,
    height: 21
  },
  {
    id: 'supabase',
    name: 'Supabase',
    src: '/logos/supabase.svg',
    width: 581,
    height: 113
  },
  {
    id: 'posthog',
    name: 'PostHog',
    src: '/logos/posthog.svg',
    width: 160,
    height: 28
  },
  {
    id: 'retool',
    name: 'Retool',
    src: '/logos/retool.svg',
    width: 87,
    height: 17
  },
  {
    id: 'revenuecat',
    name: 'RevenueCat',
    src: '/logos/revenuecat.svg',
    width: 138,
    height: 40
  },
  {
    id: 'lattice',
    name: 'Lattice',
    src: '/logos/lattice.svg',
    width: 112,
    height: 21
  },
  {
    id: 'zip',
    name: 'Zip',
    src: '/logos/zip.svg',
    width: 54,
    height: 37
  },
  {
    id: 'webflow',
    name: 'Webflow',
    src: '/logos/webflow.svg',
    width: 108,
    height: 19
  },
  {
    id: 'algolia',
    name: 'Algolia',
    src: '/logos/algolia.svg',
    width: 2197,
    height: 501
  }
] as const;

type CustomerTestimonial = {
  brandId: (typeof CUSTOMER_BRANDS)[number]['id'];
  quote: string;
  name: string;
  role: string;
};

export const CUSTOMER_TESTIMONIALS = [
  {
    brandId: 'rippling',
    quote: 'Dinu lets our reps close +90% of deals without help from legal.',
    name: 'Christopher Haworth',
    role: 'VP of Sales'
  },
  {
    brandId: 'ramp',
    quote: 'Dinu cut our sales cycle by 30% and improved rep productivity by 10%.',
    name: 'Stephen Sunder',
    role: 'CRO'
  },
  {
    brandId: 'replit',
    quote: 'Dinu keeps deals moving and lets legal focus where it matters.',
    name: 'Ghazi Masood',
    role: 'CRO'
  }
] as const satisfies readonly CustomerTestimonial[];
