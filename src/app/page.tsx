import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import HomePage from './HomePage';

export const metadata: Metadata = {
  title: pageMetadata.home.title,
  description: pageMetadata.home.description,
  keywords: pageMetadata.home.keywords.join(', '),
  openGraph: {
    title: pageMetadata.home.title,
    description: pageMetadata.home.description,
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://oceanparadise.do/',
    languages: {
      'en-US': '/en',
      'es-DO': '/es',
    },
  },
};

export default function Page() {
  return <HomePage />;
}