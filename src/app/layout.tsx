import type { Metadata, Viewport } from "next";
import { Inter, Poppins, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/Footer";
import Script from "next/script";
import { siteConfig, generateStructuredData } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: {
    default: "Ocean Paradise - Luxury Beachfront Condos in Uvero Alto, Punta Cana",
    template: "%s | Ocean Paradise Uvero Alto"
  },
  description: "Discover Ocean Paradise: 468 luxury beachfront condos in Uvero Alto, Punta Cana. Pre-construction investment opportunity with private beach access, world-class amenities, and guaranteed ROI. Condominios de lujo frente al mar.",
  metadataBase: new URL('https://oceanparadise.do'),
  keywords: [
    // English keywords
    "Ocean Paradise Punta Cana",
    "Uvero Alto condos",
    "Punta Cana beachfront property",
    "luxury beach condos Dominican Republic",
    "pre-construction condos Punta Cana",
    "beachfront investment property",
    "Uvero Alto real estate",
    "Caribbean luxury condos",
    "Dominican Republic property investment",
    "beach condos for sale Punta Cana",
    // Spanish keywords
    "condominios Uvero Alto",
    "propiedad frente al mar Punta Cana",
    "condominios de playa República Dominicana",
    "inversión inmobiliaria playa",
    "bienes raíces Uvero Alto",
    "condominios de lujo Punta Cana",
    "playa privada Punta Cana",
    "inversión pre-construcción"
  ].join(", "),
  authors: [{ name: "Ocean Paradise Development" }],
  creator: "Ocean Paradise",
  publisher: "Ocean Paradise",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/images/logonbg.png',
    shortcut: '/images/logonbg.png',
    apple: '/images/logonbg.png',
  },
  alternates: {
    canonical: "https://oceanparadise.do",
    languages: {
      'en-US': '/en',
      'es-DO': '/es',
    },
  },
  openGraph: {
    title: "Ocean Paradise - Luxury Beachfront Condos in Uvero Alto, Punta Cana",
    description: "468 luxury beachfront condos in Uvero Alto with private beach, infinity pools, spa, and world-class amenities. Pre-construction investment opportunity.",
    url: "https://oceanparadise.do",
    siteName: "Ocean Paradise Beach Condos",
    images: [
      {
        url: "/hero-poster.jpg",
        width: 1200,
        height: 630,
        alt: "Ocean Paradise - Luxury Beachfront Condos in Uvero Alto, Punta Cana",
      },
      {
        url: "/hero-aerial-view.jpg",
        width: 1200,
        height: 630,
        alt: "Ocean Paradise Aerial View - Uvero Alto Beach Development",
      },
    ],
    locale: "en_US",
    alternateLocale: "es_DO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ocean Paradise - Luxury Beachfront Condos Uvero Alto",
    description: "468 luxury beachfront condos in Uvero Alto, Punta Cana. Pre-construction investment opportunity.",
    images: ["/hero-poster.jpg"],
    creator: "@oceanparadise",
    site: "@oceanparadise",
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
    google: '6OI0qvdOfukll-BwxNB7cqdTaoFi3KG4wrN4-FgG5lU',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#0891b2',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationData = generateStructuredData('Organization');
  const realEstateData = generateStructuredData('RealEstateListing');
  
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${cormorant.variable}`}>
      <head>
        <link rel="alternate" hrefLang="es" href="https://oceanparadise.do/es" />
        <link rel="alternate" hrefLang="en" href="https://oceanparadise.do/en" />
        <link rel="alternate" hrefLang="x-default" href="https://oceanparadise.do" />
        
        <Script
          id="organization-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationData),
          }}
        />
        <Script
          id="realestate-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(realEstateData),
          }}
        />
      </head>
      <body className="min-h-screen overflow-x-hidden font-sans bg-luxury-white dark:bg-midnight-50 text-gray-900 dark:text-dark-ocean-800 transition-colors duration-300">
        <Header />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}