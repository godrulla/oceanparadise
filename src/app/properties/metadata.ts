import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: pageMetadata.properties.title,
  description: pageMetadata.properties.description,
  keywords: pageMetadata.properties.keywords.join(', '),
  openGraph: {
    title: pageMetadata.properties.title,
    description: pageMetadata.properties.description,
    images: ['/properties-og.jpg'],
  },
  alternates: {
    canonical: 'https://oceanparadise.do/properties',
    languages: {
      'en-US': '/en/properties',
      'es-DO': '/es/propiedades',
    },
  },
};