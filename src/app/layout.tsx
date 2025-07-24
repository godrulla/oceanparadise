import type { Metadata } from "next";
import { Inter, Poppins, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/Footer";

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
  title: "Ocean Paradise Beach Condos | Luxury Beachfront Living in Punta Cana",
  description: "Discover luxury beachfront condominiums in Punta Cana, Dominican Republic. 468 exclusive units with world-class amenities and investment opportunities.",
  metadataBase: new URL('https://oceanparadiserd.com'),
  keywords: "Punta Cana real estate, luxury condos, beachfront property, Dominican Republic investment, Ocean Paradise",
  icons: {
    icon: '/images/logonbg.png',
    shortcut: '/images/logonbg.png',
    apple: '/images/logonbg.png',
  },
  openGraph: {
    title: "Ocean Paradise Beach Condos | Luxury Beachfront Living",
    description: "Luxury beachfront condominiums in Punta Cana with 468 exclusive units and world-class amenities.",
    url: "https://oceanparadiserd.com",
    siteName: "Ocean Paradise",
    images: [
      {
        url: "/aerialview.jpg",
        width: 1200,
        height: 630,
        alt: "Ocean Paradise Beach Condos",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ocean Paradise Beach Condos",
    description: "Luxury beachfront condominiums in Punta Cana",
    images: ["/aerialview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${cormorant.variable}`}>
      <body className="min-h-screen overflow-x-hidden font-sans">
        <Header />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}