import { site } from '@/lib/site';

// Structured data that tells Google this is a local contractor: who, where, what, how to reach him.
// Test it at https://search.google.com/test/rich-results after deploying.
// Reviews are deliberately left out: Google ignores (and can penalise) reviews a business marks up on its own site.
const schema = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': `${site.url}/#business`,
  name: site.name,
  url: site.url,
  description: site.description,
  logo: `${site.url}/brand/png/dekker-primary-color.png`,
  image: [`${site.url}/og.jpg`, `${site.url}/photos/balcony-after.jpg`, `${site.url}/photos/addition-exterior.jpg`],
  telephone: '+1-519-375-7814',
  email: site.email,
  founder: { '@type': 'Person', name: site.owner, jobTitle: 'Owner & Master Carpenter' },
  address: { '@type': 'PostalAddress', addressLocality: 'Wiarton', addressRegion: 'ON', addressCountry: 'CA' },
  areaServed: [
    { '@type': 'City', name: 'Wiarton' },
    { '@type': 'City', name: 'Owen Sound' },
    { '@type': 'City', name: 'Sauble Beach' },
    { '@type': 'City', name: 'Southampton' },
    { '@type': 'City', name: "Lion's Head" },
    { '@type': 'AdministrativeArea', name: 'Grey County' },
    { '@type': 'AdministrativeArea', name: 'Bruce County' },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '07:00',
    closes: '17:00',
  },
  knowsAbout: ['Home additions', 'Renovations', 'Custom carpentry', 'Staircases', 'Cottage renovations', 'Finish carpentry'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: [
      'Additions & structural work',
      'Custom carpentry',
      'Home & cottage renovations',
      'Smaller jobs and repairs',
    ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  },
};

export default function BusinessSchema() {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
