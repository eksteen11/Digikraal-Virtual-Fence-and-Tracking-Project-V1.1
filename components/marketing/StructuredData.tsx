import { Product, Organization, WebSite } from '@/types/seo';

interface StructuredDataProps {
  type: 'organization' | 'website' | 'product';
  data: Organization | WebSite | Product;
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  const getStructuredData = () => {
    switch (type) {
      case 'organization':
        return {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          ...data,
        };
      case 'website':
        return {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          ...data,
        };
      case 'product':
        return {
          '@context': 'https://schema.org',
          '@type': 'Product',
          ...data,
        };
      default:
        return null;
    }
  };

  const structuredData = getStructuredData();

  if (!structuredData) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}


