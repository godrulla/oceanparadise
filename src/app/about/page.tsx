import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: pageMetadata.about.title,
  description: pageMetadata.about.description,
  keywords: pageMetadata.about.keywords.join(', '),
  openGraph: {
    title: pageMetadata.about.title,
    description: pageMetadata.about.description,
    images: ['/about-og.jpg'],
  },
  alternates: {
    canonical: 'https://oceanparadise.do/about',
    languages: {
      'en-US': '/en/about',
      'es-DO': '/es/acerca',
    },
  },
};

export default function AboutPage() {
  return <AboutClient />;
}