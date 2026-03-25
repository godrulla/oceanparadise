import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import LocationClient from './LocationClient';

export const metadata: Metadata = {
  title: pageMetadata.location.title,
  description: pageMetadata.location.description,
  keywords: pageMetadata.location.keywords.join(', '),
  openGraph: {
    title: pageMetadata.location.title,
    description: pageMetadata.location.description,
    images: ['/location-og.jpg'],
  },
  alternates: {
    canonical: 'https://oceanparadise.do/location',
    languages: {
      'en-US': '/en/location',
      'es-DO': '/es/ubicacion',
    },
  },
};

export default function LocationPage() {
  return <LocationClient />;
}