export const SITE = {
  name: 'Child Custody with a Plan',
  shortName: 'CCWAP',
  tagline: 'Where Child Custody Meets Strategy',
  url: 'https://childcustodywithaplan.com',
  parentBrand: { name: 'Divorce with a Plan', url: 'https://divorcewithaplan.com' },
  phone: '(240) 326-7712',
  phoneHref: 'tel:+12403267712',
  email: 'info@childcustodywithaplan.com',
  founded: '2013',
  hours: 'Mon–Fri, 9AM–9PM',
  hoursSpec: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '21:00' },
  defaultDescription:
    'Child Custody with a Plan — Maryland child custody and family law attorneys in Rockville and Baltimore. Strategic, compassionate representation for mothers and fathers. Call (240) 326-7712.',
  analytics: { ga4: 'G-FQG6FWWNSJ', clarity: 'wneexb12oa' },
  // Add the firm's real profiles here; they feed Organization.sameAs in the JSON-LD.
  sameAs: ['https://divorcewithaplan.com'] as string[],
};

export const OFFICES = [
  {
    id: 'rockville',
    name: 'Rockville Office',
    region: 'Montgomery County',
    street: '100 Park Ave Suite 205',
    city: 'Rockville',
    state: 'MD',
    zip: '20850',
    phone: '(240) 326-7712',
    maps: 'https://www.google.com/maps/search/?api=1&query=100+Park+Ave+Suite+205+Rockville+MD+20850',
  },
  {
    id: 'baltimore',
    name: 'Baltimore Office',
    region: 'Baltimore City',
    street: '1537 Light St Suite 100',
    city: 'Baltimore',
    state: 'MD',
    zip: '21230',
    phone: '(240) 326-7712',
    maps: 'https://www.google.com/maps/search/?api=1&query=1537+Light+St+Suite+100+Baltimore+MD+21230',
  },
] as const;

export const AREAS_SERVED = [
  'Montgomery County',
  'Baltimore City',
  'Baltimore County',
  'Howard County',
  "Prince George's County",
  'Anne Arundel County',
  'Frederick County',
  'Carroll County',
  'Harford County',
];

export const NAV = [
  { label: 'Child Custody', href: '/child-custody' },
  { label: 'Practice Areas', href: '/services' },
  { label: 'Attorneys', href: '/attorneys' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const BADGES = [
  { src: '/images/badges/Maryland-State-Bar-Association.png', alt: 'Maryland State Bar Association member' },
  { src: '/images/badges/Bar-Associations-of-Baltimore-City.png', alt: 'Bar Association of Baltimore City member' },
  { src: '/images/badges/Anne-Arundel-County-Bar-Association.png', alt: 'Anne Arundel County Bar Association member' },
  { src: '/images/badges/Alliance-of-Black-Women-Attorneys.png', alt: 'Alliance of Black Women Attorneys member' },
];

export const TESTIMONIALS = [
  {
    quote:
      'Having a plan from day one made all the difference. My attorney was strategic, prepared, and always one step ahead. I felt confident throughout the entire process.',
    who: 'Client, Montgomery County',
    matter: 'Child Custody Case',
  },
  {
    quote:
      'I was going through a high-asset divorce and needed someone who understood the complexities. The knowledge of business valuation and property division was exceptional.',
    who: 'Client, Baltimore',
    matter: 'High Net Worth Divorce',
  },
  {
    quote:
      'As a professional, I was worried about my reputation and career. My attorney handled everything with complete discretion and achieved an outcome I could not have imagined on my own.',
    who: 'Client, Rockville',
    matter: 'Divorce for Professionals',
  },
];

export const MATTER_TYPES = [
  'Child Custody',
  'Child Custody Modification',
  'Divorce',
  'Asset Division',
  'High Net Worth Divorce',
  'Spousal Support / Alimony',
  'Divorce Involving a Business',
  'Divorce for Professionals',
  'Other Family Law Matter',
];
