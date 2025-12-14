// Structured data for SEO (JSON-LD)

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Digikraal',
    description: 'Digital Infrastructure for African Livestock - Live tracking, virtual fencing, theft prevention, and health intelligence for livestock management across South Africa.',
    url: 'https://digikraal.com',
    logo: 'https://digikraal.com/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+27-12-345-6789',
      contactType: 'Customer Service',
      email: 'info@digikraal.com',
      areaServed: 'ZA',
      availableLanguage: 'en',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pretoria',
      addressCountry: 'ZA',
    },
    sameAs: [
      'https://www.facebook.com/digikraal',
      'https://www.twitter.com/digikraal',
      'https://www.linkedin.com/company/digikraal',
    ],
  };
}

export function generateProductSchema(productName: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: productName,
    description: description,
    brand: {
      '@type': 'Brand',
      name: 'Digikraal',
    },
    category: 'Livestock Tracking Equipment',
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'ZAR',
    },
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Digikraal',
    url: 'https://digikraal.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://digikraal.com/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
}


