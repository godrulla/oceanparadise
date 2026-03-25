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
      'Punta Cana Real Estate',
      'Uvero Alto Real Estate', 
      'Dominican Republic Real Estate',
      'Uvero Alto condos',
      'Punta Cana beachfront property',
      'luxury beach condos Dominican Republic',
      'pre-construction condos Punta Cana',
      'beachfront investment property',
      'Uvero Alto real estate',
      'Punta Cana luxury condos',
      'Caribbean beachfront condos',
      'Dominican Republic property investment',
      'beach condos for sale Punta Cana',
      'Best Punta Cana Real Estate 2025',
      'Uvero Alto Real Estate Investment',
      'Luxury Dominican Republic Real Estate'
    ],
    es: [
      'Bienes Raíces Punta Cana',
      'Bienes Raíces Uvero Alto',
      'Bienes Raíces República Dominicana',
      'condominios Uvero Alto',
      'propiedad frente al mar Punta Cana',
      'condominios de playa República Dominicana',
      'condominios en pre-construcción Punta Cana',
      'inversión inmobiliaria playa',
      'bienes raíces Uvero Alto',
      'condominios de lujo Punta Cana',
      'condominios frente al mar Caribe',
      'inversión inmobiliaria República Dominicana',
      'condominios en venta playa Punta Cana',
      'Mejores Bienes Raíces Punta Cana 2025',
      'Inversión Bienes Raíces Uvero Alto',
      'Bienes Raíces de Lujo República Dominicana'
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
      canonical: 'https://oceanparadise.do/',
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
    title: 'Ocean Paradise Beach Condos – Luxury beachfront condos in Punta Cana',
    titleSpanish: 'Ocean Paradise Beach Condos – Condominios de lujo frente al mar en Punta Cana',
    description: 'Pre-construction condos in Uvero Alto with private beach access & spa. Invest in Dominican Republic real estate starting at US$169,500',
    descriptionSpanish: 'Condominios en preventa en Uvero Alto con acceso privado a la playa y spa. Invierte en bienes raíces de República Dominicana desde US$162,000',
    keywords: [
      // Primary target keywords
      'Punta Cana Real Estate',
      'Uvero Alto Real Estate',
      'Dominican Republic Real Estate',
      'Bienes Raíces Punta Cana',
      'Bienes Raíces Uvero Alto', 
      'Bienes Raíces República Dominicana',
      // Primary keywords
      'Beachfront condos in Punta Cana',
      'Pre-construction condos in Uvero Alto',
      'Luxury oceanfront condos Dominican Republic',
      // Investment keywords
      'Invest in Punta Cana real estate',
      'Vacation rental condos near Punta Cana',
      'Best Punta Cana Real Estate Investment 2025',
      'Uvero Alto Real Estate Development',
      // Amenities keywords
      'Private beach access condos',
      'Resort-style amenities Uvero Alto',
      'Oceanview condos with spa and gym',
      // Long-tail keywords
      'How to buy a condo in Punta Cana',
      'Is investing in Punta Cana safe?',
      'Best condo investment in Uvero Alto 2025',
      'Top Dominican Republic Real Estate Projects',
      // Spanish keywords
      'Condominios frente al mar en Punta Cana',
      'Condominios en preventa Uvero Alto',
      'Apartamentos de lujo República Dominicana',
      'Invertir en bienes raíces Punta Cana',
      'Propiedades vacacionales en Uvero Alto',
      'Acceso privado a la playa',
      'Amenities estilo resort Uvero Alto',
      'Spa, gimnasio, piscina infinita',
      'Cómo comprar un condominio en Punta Cana',
      '¿Es seguro invertir en República Dominicana?',
      'Mejores proyectos en Uvero Alto 2025',
      'Mejores Bienes Raíces República Dominicana 2025'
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
      'Punta Cana Real Estate Investment',
      'Uvero Alto Real Estate ROI',
      'Dominican Republic Real Estate Investment',
      'Bienes Raíces Punta Cana Inversión',
      'Bienes Raíces Uvero Alto ROI',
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
      'Uvero Alto Real Estate Location',
      'Punta Cana Real Estate Beachfront',
      'Dominican Republic Real Estate Beach Property',
      'Bienes Raíces Ubicación Uvero Alto',
      'Bienes Raíces Punta Cana Frente de Playa',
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
      'Punta Cana Real Estate Agent',
      'Uvero Alto Real Estate Contact',
      'Dominican Republic Real Estate Sales',
      'contactar Ocean Paradise',
      'agendar tour propiedad',
      'agente inmobiliario Punta Cana',
      'Agente Bienes Raíces Punta Cana',
      'Contacto Bienes Raíces Uvero Alto'
    ]
  }
};

export function generateStructuredData(type: 'RealEstateListing' | 'Organization' | 'Place' | 'FAQPage') {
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
          telephone: '+1-809-860-0000',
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
    
    case 'FAQPage':
      return {
        ...baseData,
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How to buy a condo in Punta Cana',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Purchasing a condo in Punta Cana is straightforward for international buyers. Ocean Paradise offers developer financing with flexible payment plans. Contact our sales team to schedule a viewing and discuss financing options.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is investing in Punta Cana safe?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, the Dominican Republic welcomes foreign investment in real estate. Punta Cana has a stable tourism economy, growing property values, and strong rental demand. Ocean Paradise offers title insurance and legal support throughout the purchase process.'
            }
          },
          {
            '@type': 'Question',
            name: 'Best condo investment in Uvero Alto 2025',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Ocean Paradise represents the premier investment opportunity in Uvero Alto for 2025. With pre-construction pricing, guaranteed rental returns, and professional property management, it offers the best combination of location, amenities, and ROI potential.'
            }
          },
          {
            '@type': 'Question',
            name: 'Cómo comprar un condominio en Punta Cana',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Comprar un condominio en Punta Cana es sencillo para compradores internacionales. Ocean Paradise ofrece financiamiento del desarrollador con planes de pago flexibles. Contacta a nuestro equipo de ventas para programar una visita y discutir opciones de financiamiento.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Es seguro invertir en República Dominicana?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sí, la República Dominicana da la bienvenida a la inversión extranjera en bienes raíces. Punta Cana tiene una economía turística estable, valores de propiedades en crecimiento y fuerte demanda de alquiler. Ocean Paradise ofrece seguro de título y apoyo legal durante todo el proceso de compra.'
            }
          },
          {
            '@type': 'Question',
            name: 'Mejores proyectos en Uvero Alto 2025',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Ocean Paradise representa la principal oportunidad de inversión en Uvero Alto para 2025. Con precios de pre-construcción, retornos de alquiler garantizados y administración profesional de propiedades, ofrece la mejor combinación de ubicación, amenidades y potencial de ROI.'
            }
          }
        ]
      };
  }
}