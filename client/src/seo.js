export const organizationSchema = (brand) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: brand.name,
  description: 'Construction, renovation, entretien general, gros oeuvre, second oeuvre et finitions.',
  areaServed: brand.zones,
  telephone: brand.phone,
  email: brand.email,
  sameAs: [brand.facebook].filter(Boolean)
});
