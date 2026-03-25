import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ - Dominican Republic Real Estate Investment Guide | Ocean Paradise',
  description: 'Comprehensive FAQ about buying property in Punta Cana, Dominican Republic. Learn about foreign ownership, taxes, CONFOTUR benefits, financing, and investment strategies.',
  keywords: [
    'Dominican Republic real estate FAQ',
    'Punta Cana property investment guide',
    'foreign ownership Dominican Republic',
    'CONFOTUR tax benefits',
    'Ocean Paradise FAQ',
    'Uvero Alto investment questions',
    'Dominican real estate process',
    'property taxes Dominican Republic',
    'condo investment Punta Cana',
    'real estate due diligence Dominican Republic'
  ].join(', '),
  openGraph: {
    title: 'Dominican Republic Real Estate Investment FAQ | Ocean Paradise',
    description: 'Get answers to the most common questions about investing in Dominican Republic real estate, from property taxes to rental yields.',
    type: 'website',
    images: ['/og-faq.jpg'],
    url: '/faq',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dominican Republic Real Estate Investment FAQ',
    description: 'Complete guide to buying property in Punta Cana with expert answers to investor questions.',
    images: ['/og-faq.jpg'],
  },
  alternates: {
    canonical: 'https://oceanparadise.do/faq',
    languages: {
      'en-US': '/en/faq',
      'es-DO': '/es/faq',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}