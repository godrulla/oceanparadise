import { Metadata } from 'next';

export const siteConfig = {
  name: 'Ocean Paradise Beach Condos',
  nameSpanish: 'Ocean Paradise Condominios de Playa',
  description: 'Luxury beachfront condos in Uvero Alto, Punta Cana. Pre-construction investment opportunity with 468 exclusive units, private beach access, and world-class amenities.',
  descriptionSpanish: 'Condominios de lujo frente al mar en Uvero Alto, Punta Cana. Oportunidad de inversión en pre-construcción con 468 unidades exclusivas, acceso privado a la playa y amenidades de clase mundial.',
  url: 'https://oceanparadise.do',
  locale: 'en_US',
  localeAlternate: 'es_DO',
  defaultKeywords: {
    en: [
      'Uvero Alto condos',
      'Punta Cana beachfront property',
      'luxury beach condos Dominican Republic',
      'pre-construction condos Punta Cana',
      'beachfront investment property',
      'Uvero Alto real estate',
      'Punta Cana luxury condos',
      'Caribbean beachfront condos',
      'Dominican Republic property investment',
      'beach condos for sale Punta Cana'
    ],
    es: [
      'condominios Uvero Alto',
      'propiedad frente al mar Punta Cana',
      'condominios de playa República Dominicana',
      'condominios en pre-construcción Punta Cana',
      'inversión inmobiliaria playa',
      'bienes raíces Uvero Alto',
      'condominios de lujo Punta Cana',
      'condominios frente al mar Caribe',
      'inversión inmobiliaria República Dominicana',
      'condominios en venta playa Punta Cana'
    ]
  }
};

export function generateMetadata(
  title: string,
  description: string,
  keywords?: string[],
  openGraph?: Partial<Metadata['openGraph']>
): Metadata {
  const defaultTitle = `${title} | Ocean Paradise - Luxury Beachfront Condos Uvero Alto`;
  
  return {
    title: defaultTitle,
    description,
    keywords: keywords ? [...siteConfig.defaultKeywords.en, ...keywords].join(', ') : siteConfig.defaultKeywords.en.join(', '),
    authors: [{ name: 'Ocean Paradise Development' }],
    creator: 'Ocean Paradise',
    publisher: 'Ocean Paradise',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: '/',
      languages: {
        'en-US': '/en',
        'es-DO': '/es',
      },
    },
    openGraph: {
      title: defaultTitle,
      description,
      url: siteConfig.url,
      siteName: siteConfig.name,
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Ocean Paradise - Luxury Beachfront Condos in Uvero Alto, Punta Cana',
        },
      ],
      locale: 'en_US',
      alternateLocale: 'es_DO',
      type: 'website',
      ...openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title: defaultTitle,
      description,
      images: ['/og-image.jpg'],
      creator: '@oceanparadise',
      site: '@oceanparadise',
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
    verification: {
      google: 'google-site-verification-code',
      yandex: 'yandex-verification-code',
      yahoo: 'yahoo-verification-code',
    },
  };
}

export const pageMetadata = {
  home: {
    title: 'Ocean Paradise - Luxury Beachfront Condos in Uvero Alto, Punta Cana',
    titleSpanish: 'Ocean Paradise - Condominios de Lujo Frente al Mar en Uvero Alto, Punta Cana',
    description: 'Discover Ocean Paradise: 468 luxury beachfront condos in Uvero Alto, Punta Cana. Pre-construction investment opportunity with private beach, world-class amenities, and guaranteed ROI.',
    descriptionSpanish: 'Descubre Ocean Paradise: 468 condominios de lujo frente al mar en Uvero Alto, Punta Cana. Oportunidad de inversión en pre-construcción con playa privada, amenidades de clase mundial y ROI garantizado.',
    keywords: [
      'Ocean Paradise Punta Cana',
      'Uvero Alto beachfront condos',
      'luxury condos Dominican Republic',
      'pre-construction investment Punta Cana',
      'beachfront property Caribbean',
      'playa Uvero Alto',
      'condominios frente al mar',
      'inversión inmobiliaria Punta Cana'
    ]
  },
  properties: {
    title: 'Luxury Beachfront Properties',
    titleSpanish: 'Propiedades de Lujo Frente al Mar',
    description: 'Explore our collection of 468 luxury beachfront condos in Uvero Alto. Studio to 3-bedroom units with ocean views, private beach access, and premium finishes.',
    descriptionSpanish: 'Explora nuestra colección de 468 condominios de lujo frente al mar en Uvero Alto. Unidades de estudio a 3 habitaciones con vista al mar, acceso privado a la playa y acabados premium.',
    keywords: [
      'beachfront condos for sale',
      'Uvero Alto properties',
      'ocean view condos Punta Cana',
      'luxury real estate Dominican Republic',
      'condominios en venta playa',
      'propiedades Uvero Alto',
      'vista al mar Punta Cana'
    ]
  },
  investment: {
    title: 'Investment Opportunities',
    titleSpanish: 'Oportunidades de Inversión',
    description: 'Premium investment opportunity in Punta Cana. Pre-construction pricing, flexible payment plans, guaranteed ROI, and property management services.',
    descriptionSpanish: 'Oportunidad de inversión premium en Punta Cana. Precios de pre-construcción, planes de pago flexibles, ROI garantizado y servicios de administración de propiedades.',
    keywords: [
      'real estate investment Punta Cana',
      'ROI beachfront property',
      'pre-construction investment',
      'Dominican Republic property investment',
      'inversión inmobiliaria ROI',
      'propiedad pre-construcción',
      'rentabilidad garantizada'
    ]
  },
  location: {
    title: 'Prime Beachfront Location in Uvero Alto',
    titleSpanish: 'Ubicación Premium Frente al Mar en Uvero Alto',
    description: 'Ocean Paradise is located in Uvero Alto, Punta Cana - pristine beaches, 15 minutes from airport, surrounded by luxury resorts and world-class golf courses.',
    descriptionSpanish: 'Ocean Paradise está ubicado en Uvero Alto, Punta Cana - playas vírgenes, a 15 minutos del aeropuerto, rodeado de resorts de lujo y campos de golf de clase mundial.',
    keywords: [
      'Uvero Alto location',
      'Punta Cana beachfront',
      'Dominican Republic beach property',
      'Caribbean real estate location',
      'ubicación Uvero Alto',
      'frente de playa Punta Cana',
      'playa privada República Dominicana'
    ]
  },
  amenities: {
    title: 'World-Class Resort Amenities',
    titleSpanish: 'Amenidades de Resort de Clase Mundial',
    description: 'Experience luxury living with private beach club, infinity pools, spa, fitness center, restaurants, and concierge services at Ocean Paradise.',
    descriptionSpanish: 'Experimenta vida de lujo con club de playa privado, piscinas infinitas, spa, gimnasio, restaurantes y servicios de concierge en Ocean Paradise.',
    keywords: [
      'luxury resort amenities',
      'beachfront amenities Punta Cana',
      'private beach club',
      'infinity pool ocean view',
      'amenidades de lujo',
      'club de playa privado',
      'piscina infinita vista al mar'
    ]
  },
  about: {
    title: 'About Ocean Paradise',
    titleSpanish: 'Acerca de Ocean Paradise',
    description: 'Ocean Paradise represents the pinnacle of Caribbean luxury living. Award-winning architecture, sustainable design, and uncompromising quality in Uvero Alto.',
    descriptionSpanish: 'Ocean Paradise representa el pináculo de la vida de lujo en el Caribe. Arquitectura galardonada, diseño sostenible y calidad sin compromisos en Uvero Alto.',
    keywords: [
      'luxury developer Punta Cana',
      'sustainable beachfront development',
      'award-winning architecture',
      'desarrollador de lujo',
      'desarrollo sostenible playa',
      'arquitectura premiada'
    ]
  },
  contact: {
    title: 'Contact Us',
    titleSpanish: 'Contáctanos',
    description: 'Schedule a private tour of Ocean Paradise in Uvero Alto. Contact our sales team for exclusive pre-construction pricing and investment opportunities.',
    descriptionSpanish: 'Agenda un tour privado de Ocean Paradise en Uvero Alto. Contacta nuestro equipo de ventas para precios exclusivos de pre-construcción y oportunidades de inversión.',
    keywords: [
      'contact Ocean Paradise',
      'schedule property tour',
      'Punta Cana real estate agent',
      'contactar Ocean Paradise',
      'agendar tour propiedad',
      'agente inmobiliario Punta Cana'
    ]
  }
};

export function generateStructuredData(type: 'RealEstateListing' | 'Organization' | 'Place') {
  const baseData = {
    '@context': 'https://schema.org',
  };

  switch (type) {
    case 'RealEstateListing':
      return {
        ...baseData,
        '@type': 'RealEstateListing',
        name: 'Ocean Paradise Beach Condos',
        description: siteConfig.description,
        url: siteConfig.url,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Uvero Alto Beach',
          addressLocality: 'Punta Cana',
          addressRegion: 'La Altagracia',
          postalCode: '23000',
          addressCountry: 'DO'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 18.6956,
          longitude: -68.5742
        },
        image: `${siteConfig.url}/og-image.jpg`,
        numberOfRooms: '468',
        priceCurrency: 'USD',
      };
    
    case 'Organization':
      return {
        ...baseData,
        '@type': 'Organization',
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/logo.png`,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+1-809-XXX-XXXX',
          contactType: 'sales',
          availableLanguage: ['English', 'Spanish']
        },
        sameAs: [
          'https://facebook.com/oceanparadise',
          'https://instagram.com/oceanparadise',
          'https://twitter.com/oceanparadise'
        ]
      };
    
    case 'Place':
      return {
        ...baseData,
        '@type': 'Place',
        name: 'Ocean Paradise - Uvero Alto',
        description: 'Luxury beachfront condominium development',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Uvero Alto Beach',
          addressLocality: 'Punta Cana',
          addressRegion: 'La Altagracia',
          addressCountry: 'DO'
        },
        hasMap: 'https://maps.google.com/?q=Ocean+Paradise+Uvero+Alto+Punta+Cana',
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 18.6956,
          longitude: -68.5742
        }
      };
  }
}