// Partners shown at the end of the Services page. While the list is empty,
// the section is hidden on the published site.
//   name: always needed
//   logo: optional, a file in public/partners: '/partners/name.webp'
//   url:  optional, the partner's site
// Example: { name: 'Firma', logo: '/partners/firma.webp', url: 'https://example.com' }
const partners = [];

// Samples for seeing the layout with `npm start`; never part of the published site
const samples = import.meta.env.DEV ? [1, 2, 3, 4].map((n) => ({ name: `Partener ${n}` })) : [];

export default partners.length > 0 ? partners : samples;
