import type { Metadata, Viewport } from "next";
import { Inter, Poppins, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/Footer";
import ErrorBoundary from "../components/ErrorBoundary";
import Script from "next/script";
import { generateStructuredData } from "@/lib/seo";
import { LanguageProvider } from "@/contexts/LanguageContext";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import ZoomCallPopup from "@/components/ui/ZoomCallPopup";
import ClickTracker from "@/components/analytics/ClickTracker";
import UTMCapture from "@/components/analytics/UTMCapture";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
    default: "Ocean Paradise Beach Condos – Luxury beachfront condos in Punta Cana",
    template: "%s | Ocean Paradise Beach Condos"
  },
  description: "Pre-construction condos in Uvero Alto with private beach access & spa. Invest in Dominican Republic real estate starting at US$169,500",
  metadataBase: new URL('https://oceanparadise.do'),
  keywords: [
    // Critical target keywords
    "Punta Cana Real Estate",
    "Uvero Alto Real Estate", 
    "Dominican Republic Real Estate",
    "Bienes Raíces Punta Cana",
    "Bienes Raíces Uvero Alto",
    "Bienes Raíces República Dominicana",
    // Primary English keywords
    "Beachfront condos in Punta Cana",
    "Pre-construction condos in Uvero Alto",
    "Luxury oceanfront condos Dominican Republic",
    // Investment English keywords
    "Invest in Punta Cana real estate",
    "Vacation rental condos near Punta Cana",
    "Best Punta Cana Real Estate Investment 2025",
    // Amenities English keywords
    "Private beach access condos",
    "Resort-style amenities Uvero Alto",
    "Oceanview condos with spa and gym",
    // Long-tail English keywords
    "How to buy a condo in Punta Cana",
    "Is investing in Punta Cana safe?",
    "Best condo investment in Uvero Alto 2025",
    // Primary Spanish keywords
    "Condominios frente al mar en Punta Cana",
    "Condominios en preventa Uvero Alto",
    "Apartamentos de lujo República Dominicana",
    // Investment Spanish keywords
    "Invertir en bienes raíces Punta Cana",
    "Propiedades vacacionales en Uvero Alto",
    "Mejores Bienes Raíces Punta Cana 2025",
    "Inversión Bienes Raíces Uvero Alto",
    // Amenities Spanish keywords
    "Acceso privado a la playa",
    "Amenities estilo resort Uvero Alto",
    "Spa, gimnasio, piscina infinita",
    // Long-tail Spanish keywords
    "Cómo comprar un condominio en Punta Cana",
    "¿Es seguro invertir en República Dominicana?",
    "Mejores proyectos en Uvero Alto 2025"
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
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: "https://oceanparadise.do",
    languages: {
      'en-US': '/en',
      'es-DO': '/es',
    },
  },
  openGraph: {
    title: "Ocean Paradise Beach Condos – Luxury beachfront condos in Punta Cana",
    description: "Pre-construction condos in Uvero Alto with private beach access & spa. Invest in Dominican Republic real estate starting at US$169,500",
    url: "https://oceanparadise.do",
    siteName: "Ocean Paradise Beach Condos",
    images: [
      {
        url: "/newhero-poster.jpg",
        width: 1200,
        height: 630,
        alt: "Ocean Paradise Uvero Alto Condominios frente al mar",
      },
      {
        url: "/hero-aerial-view.jpg",
        width: 1200,
        height: 630,
        alt: "Ocean Paradise Beach Condos Vista Aérea - Desarrollo frente al mar Uvero Alto",
      },
    ],
    locale: "en_US",
    alternateLocale: "es_DO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ocean Paradise Beach Condos – Luxury beachfront condos in Punta Cana",
    description: "Pre-construction condos in Uvero Alto with private beach access & spa. Invest in Dominican Republic real estate starting at US$169,500",
    images: ["/newhero-poster.jpg"],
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
    google: 'sPHfBa5bHmafAwJ4z8nvMQPC255ZYshQbvuh-X_w8Ow',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#0891b2',
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationData = generateStructuredData('Organization');
  const realEstateData = generateStructuredData('RealEstateListing');
  const faqData = generateStructuredData('FAQPage');
  
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${poppins.variable} ${cormorant.variable}`}>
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
        <Script
          id="faq-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqData),
          }}
        />
        {(process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GADS_CONVERSION_ID) && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GADS_CONVERSION_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                ${process.env.NEXT_PUBLIC_GA_ID ? `gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');` : ''}
                ${process.env.NEXT_PUBLIC_GADS_CONVERSION_ID ? `gtag('config', '${process.env.NEXT_PUBLIC_GADS_CONVERSION_ID}');` : ''}`}
            </Script>
          </>
        )}
        {process.env.NEXT_PUBLIC_META_PIXEL_ID && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${process.env.NEXT_PUBLIC_META_PIXEL_ID}');
              fbq('track', 'PageView');`}
          </Script>
        )}
      </head>
      <body className="min-h-screen overflow-x-hidden font-sans bg-luxury-white dark:bg-midnight-50 text-gray-900 dark:text-dark-ocean-800 transition-colors duration-300">
        <ErrorBoundary>
          <LanguageProvider>
            <UTMCapture />
            <ClickTracker />
            <Header />
            <main>
              {children}
            </main>
            <Footer />
            <WhatsAppFloat />
            <ZoomCallPopup />
          </LanguageProvider>
        </ErrorBoundary>
        <Analytics />
        <SpeedInsights />
        {process.env.NEXT_PUBLIC_META_PIXEL_ID && (
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: 'none' }}
              alt=""
              src={`https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_META_PIXEL_ID}&ev=PageView&noscript=1`}
            />
          </noscript>
        )}
      </body>
    </html>
  );
}