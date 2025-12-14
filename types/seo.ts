export interface Organization {
  name: string;
  url: string;
  logo?: string;
  contactPoint?: {
    '@type': string;
    telephone: string;
    contactType: string;
    email?: string;
  };
  address?: {
    '@type': string;
    addressCountry: string;
    addressLocality: string;
  };
  sameAs?: string[];
}

export interface WebSite {
  name: string;
  url: string;
  potentialAction?: {
    '@type': string;
    target: string;
    'query-input': string;
  };
}

export interface Product {
  name: string;
  description: string;
  brand?: {
    '@type': string;
    name: string;
  };
  offers?: {
    '@type': string;
    availability: string;
    priceCurrency: string;
  };
  aggregateRating?: {
    '@type': string;
    ratingValue: string;
    reviewCount: string;
  };
}


