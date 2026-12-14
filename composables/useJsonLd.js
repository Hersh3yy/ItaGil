// Structured data (schema.org JSON-LD) for search engines: who Itamar is, and
// each project as an artwork by him.
export const usePersonSchema = () => {
  const { siteUrl } = useRuntimeConfig().public
  return {
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Itamar Gilboa',
    url: siteUrl,
    jobTitle: 'Artist',
    workLocation: { '@type': 'Place', name: 'Amsterdam' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Gerrit Rietveld Academie' },
    sameAs: [
      'https://instagram.com/itamargilboa/',
      'http://nl.linkedin.com/pub/itamar-gilboa/16/b22/7a3',
      'https://vimeo.com/user4537372',
      'https://www.facebook.com/igilboa'
    ]
  }
}

// `schema` may be a getter, so it follows the fetched content.
export const useJsonLd = (schema) => {
  useHead({
    script: [{
      key: 'json-ld',
      type: 'application/ld+json',
      // \u003c keeps a "</script>" inside the content from closing the tag.
      innerHTML: () => JSON.stringify({ '@context': 'https://schema.org', ...toValue(schema) }).replace(/</g, '\\u003c')
    }]
  })
}
