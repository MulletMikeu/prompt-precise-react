import { Head as Helmet } from 'vite-react-ssg';
import { AUTHOR, BUSINESS, BUSINESS_ID, ENTITY_STATEMENT, JAMES, SITE_URL, WEBSITE_ID } from '../data/siteData';

const ABOUT_URL = `${SITE_URL}/about`;

/**
 * Lean Person stubs for the owner and the crew leader, so LocalBusiness.founder and
 * .employee below point at nodes that actually exist in this @graph on every
 * page rather than at bare @ids nothing defines.
 *
 * Deliberately minimal — name, role, where to find them, who they work for.
 * The rich node (portrait, knowsAbout, bio) belongs on /about, which emits it
 * under the same @id; identical @ids are the same entity in JSON-LD, so the two
 * merge there. Keeping the site-wide copy thin also keeps these bytes off the
 * other 37 pages, which gain nothing from Michael's knowsAbout list.
 */
const personStub = (person: typeof AUTHOR | typeof JAMES) => ({
  '@type': 'Person',
  '@id': person.personId,
  name: person.name,
  jobTitle: person.role,
  url: ABOUT_URL,
  worksFor: { '@id': BUSINESS_ID },
});

/**
 * The single canonical LocalBusiness (#business) JSON-LD node plus the WebSite
 * (#website) node, rendered once via RootLayout so they appear on every page's
 * prerendered HTML. Sourced from siteData so NAP updates in ONE place and the
 * structured data follows automatically. Replaces the old hardcoded copy in
 * index.html. There must be exactly one of these per page.
 *
 * Both nodes ship in a single @graph rather than two <script> blocks so the
 * cross-references between them (WebSite.publisher -> #business) resolve inside
 * one document.
 *
 * NO aggregateRating. It used to live here, restating the Google rating on all
 * 35 pages. Google discards site-supplied ratings on LocalBusiness/Organization
 * as self-serving — it rendered no stars while carrying review-snippet policy
 * risk, including on /privacy-policy and /404. The real rating still reaches
 * visitors through <ReviewsSection/> and the GBP link. If star markup is ever
 * wanted back, it has to come from a third-party-attributed source, not from us.
 */
const businessSchema = {
  // NOT 'TreeService' — that type does not exist in the schema.org vocabulary
  // (https://schema.org/TreeService returns 404), which invalidated this node on
  // every page. HomeAndConstructionBusiness is the nearest real LocalBusiness
  // subtype; both are listed so consumers that only understand the base type
  // still resolve it.
  '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
  '@id': BUSINESS_ID,
  name: BUSINESS.name,
  legalName: BUSINESS.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image-v2.jpg`,
  // Opens with the owner-approved ENTITY_STATEMENT (D05-11), then the facts
  // the old description carried.
  description: `${ENTITY_STATEMENT} Veteran-owned. Tree removal, trimming, stump grinding and 24/7 emergency storm cleanup, fully insured with every machine individually covered.`,
  telephone: BUSINESS.phoneRaw,
  email: BUSINESS.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.state,
    postalCode: BUSINESS.address.zip,
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: BUSINESS.coordinates.lat,
    longitude: BUSINESS.coordinates.lng,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      // opens === closes === '00:00' is schema.org's encoding for "open all
      // day". The previous 00:00–23:59 literally asserted a one-minute daily
      // closure, contradicting BUSINESS.hours ("Open 24 Hours — 7 Days a Week").
      opens: '00:00',
      closes: '00:00',
    },
  ],
  priceRange: '$$$',
  foundingDate: String(BUSINESS.founded),
  // Michael is the single owner and founder; James (crew leader) is an
  // employee — owner ruling 2026-11-23. These are @id references, not inline copies — the nodes are in the same @graph below,
  // and the full versions are on /about under the same @ids.
  founder: { '@id': AUTHOR.personId },
  employee: [{ '@id': AUTHOR.personId }, { '@id': JAMES.personId }],
  areaServed: [
    { '@type': 'City', name: 'Jacksonville, NC' },
    { '@type': 'City', name: 'Maysville, NC' },
    { '@type': 'City', name: 'Hubert, NC' },
    { '@type': 'City', name: 'Richlands, NC' },
    { '@type': 'City', name: 'Beulaville, NC' },
    { '@type': 'City', name: 'Swansboro, NC' },
    { '@type': 'City', name: 'Sneads Ferry, NC' },
    { '@type': 'City', name: 'Camp Lejeune, NC' },
    { '@type': 'City', name: 'Holly Ridge, NC' },
    { '@type': 'City', name: 'Surf City, NC' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Tree Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tree Removal' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tree Trimming' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Stump Grinding' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Emergency Tree Service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Storm Cleanup' } },
      // Standing free offer, owner-approved 2026-11-23 (Ship P).
      { '@type': 'Offer', price: '0', priceCurrency: 'USD', itemOffered: { '@type': 'Service', name: 'Free Annual Tree Inspection' } },
    ],
  },
  // Organization completeness (Ship O): GBP, Facebook, YouTube and the four
  // directory profiles. Every URL is a final, browser-checked URL in siteData.
  sameAs: [
    BUSINESS.gbpUrl,
    BUSINESS.social.facebook,
    BUSINESS.social.youtube,
    BUSINESS.social.yelp,
    BUSINESS.social.bbb,
    BUSINESS.social.houzz,
    BUSINESS.social.nextdoor,
  ],
};

/**
 * The WebSite node. Added because MeetTheOwners' WebPage node already declared
 * `isPartOf: { '@id': '…/#website' }` against a node that did not exist
 * anywhere on the site — a dangling reference on /about. Now it resolves.
 *
 * No `potentialAction`/SearchAction: the site has no internal search, and
 * asserting one would be false (Google retired the sitelinks searchbox anyway).
 */
const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: BUSINESS.name,
  inLanguage: 'en-US',
  publisher: { '@id': BUSINESS_ID },
};

const graph = {
  '@context': 'https://schema.org',
  '@graph': [businessSchema, websiteSchema, personStub(AUTHOR), personStub(JAMES)],
};

export default function BusinessSchema() {
  // priceRange is unicode-escaped (see the .replace below): vite-react-ssg injects head content via
  // String.replace, where "$$" in the replacement collapses to "$". Any JSON-LD
  // value containing $$ / $& / $` / $' must be escaped the same way.
  const json = JSON.stringify(graph).replace(/\$/g, '\\u0024');
  return (
    <Helmet>
      <script type="application/ld+json">{json}</script>
      {/*
        Legacy geo meta, moved here out of index.html. They are barely read by
        search engines today, but while they existed they held a second,
        hardcoded copy of the coordinates that drifted from siteData — so if
        they ship at all, they ship from the same constant as the geo node
        above. geo.position uses a semicolon, ICBM a comma; that is the spec,
        not a typo.
      */}
      <meta
        name="geo.position"
        content={`${BUSINESS.coordinates.lat};${BUSINESS.coordinates.lng}`}
      />
      <meta
        name="ICBM"
        content={`${BUSINESS.coordinates.lat}, ${BUSINESS.coordinates.lng}`}
      />
    </Helmet>
  );
}
