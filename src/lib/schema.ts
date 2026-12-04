import { SITE, OFFICES, AREAS_SERVED } from '../data/site';

const ORG_ID = `${SITE.url}/#organization`;

const address = (o: (typeof OFFICES)[number]) => ({
  '@type': 'PostalAddress',
  streetAddress: o.street,
  addressLocality: o.city,
  addressRegion: o.state,
  postalCode: o.zip,
  addressCountry: 'US',
});

const hours = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: SITE.hoursSpec.days,
  opens: SITE.hoursSpec.opens,
  closes: SITE.hoursSpec.closes,
};

/** Site-wide graph: firm + each office as its own LegalService location + WebSite. */
export function siteGraph(logoUrl: string, imageUrl: string) {
  return [
    {
      '@type': ['LegalService', 'Organization'],
      '@id': ORG_ID,
      name: SITE.name,
      alternateName: SITE.shortName,
      slogan: SITE.tagline,
      url: SITE.url,
      logo: { '@type': 'ImageObject', url: logoUrl },
      image: imageUrl,
      telephone: SITE.phone,
      email: SITE.email,
      foundingDate: SITE.founded,
      priceRange: '$$',
      description: SITE.defaultDescription,
      address: address(OFFICES[0]),
      areaServed: [{ '@type': 'State', name: 'Maryland' }, ...AREAS_SERVED.map((name) => ({ '@type': 'AdministrativeArea', name: `${name}, MD` }))],
      knowsAbout: ['Child custody', 'Child custody modification', 'Divorce', 'Alimony', 'Equitable distribution', 'Parenting plans', 'Maryland family law'],
      openingHoursSpecification: hours,
      department: OFFICES.map((o) => ({ '@id': `${SITE.url}/#office-${o.id}` })),
      parentOrganization: { '@type': 'LegalService', name: SITE.parentBrand.name, url: SITE.parentBrand.url },
      sameAs: SITE.sameAs,
    },
    ...OFFICES.map((o) => ({
      '@type': 'LegalService',
      '@id': `${SITE.url}/#office-${o.id}`,
      name: `${SITE.name} — ${o.city}`,
      url: `${SITE.url}/contact`,
      telephone: o.phone,
      image: imageUrl,
      priceRange: '$$',
      address: address(o),
      openingHoursSpecification: hours,
      hasMap: o.maps,
      parentOrganization: { '@id': ORG_ID },
    })),
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-US',
    },
  ];
}

export function breadcrumbs(items: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.href, SITE.url).href.replace(/\/$/, it.href === '/' ? '/' : ''),
    })),
  };
}

export function faqPage(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function serviceSchema(s: { name: string; description: string; slug: string }) {
  return {
    '@type': 'Service',
    '@id': `${SITE.url}/${s.slug}#service`,
    name: `${s.name} — Maryland`,
    serviceType: s.name,
    description: s.description,
    url: `${SITE.url}/${s.slug}`,
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'State', name: 'Maryland' },
  };
}

export const orgRef = { '@id': ORG_ID };
