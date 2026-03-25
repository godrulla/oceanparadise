'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { FaArrowLeft, FaMapMarkerAlt, FaPlane, FaHotel, FaUmbrellaBeach, FaCar, FaUtensils, FaShoppingBag, FaGolfBall } from 'react-icons/fa';
import MapComponent from '@/components/ui/MapComponent';


export default function LocationClient() {
  const { t } = useLanguage();
  
  const locationHighlights = [
    {
      title: t.locationPage.highlights.items.airport.title,
      distance: t.locationPage.highlights.items.airport.distance,
      description: t.locationPage.highlights.items.airport.description,
      icon: <FaPlane className="text-blue-500" />
    },
    {
      title: t.locationPage.highlights.items.resorts.title,
      distance: t.locationPage.highlights.items.resorts.distance,
      description: t.locationPage.highlights.items.resorts.description,
      icon: <FaHotel className="text-purple-500" />
    },
    {
      title: t.locationPage.highlights.items.beach.title,
      distance: t.locationPage.highlights.items.beach.distance,
      description: t.locationPage.highlights.items.beach.description,
      icon: <FaUmbrellaBeach className="text-ocean-500" />
    },
    {
      title: t.locationPage.highlights.items.golf.title,
      distance: t.locationPage.highlights.items.golf.distance,
      description: t.locationPage.highlights.items.golf.description,
      icon: <FaGolfBall className="text-green-500" />
    },
    {
      title: t.locationPage.highlights.items.restaurants.title,
      distance: t.locationPage.highlights.items.restaurants.distance,
      description: t.locationPage.highlights.items.restaurants.description,
      icon: <FaUtensils className="text-coral-500" />
    },
    {
      title: t.locationPage.highlights.items.shopping.title,
      distance: t.locationPage.highlights.items.shopping.distance,
      description: t.locationPage.highlights.items.shopping.description,
      icon: <FaShoppingBag className="text-gold-500" />
    }
  ];
  
  const transportationInfo = [
    {
      method: t.locationPage.transportation.methods.taxi.method,
      airport: t.locationPage.transportation.methods.taxi.airport,
      local: t.locationPage.transportation.methods.taxi.local,
      description: t.locationPage.transportation.methods.taxi.description
    },
    {
      method: t.locationPage.transportation.methods.privateTransfer.method,
      airport: t.locationPage.transportation.methods.privateTransfer.airport,
      local: t.locationPage.transportation.methods.privateTransfer.local,
      description: t.locationPage.transportation.methods.privateTransfer.description
    },
    {
      method: t.locationPage.transportation.methods.rental.method,
      airport: t.locationPage.transportation.methods.rental.airport,
      local: t.locationPage.transportation.methods.rental.local,
      description: t.locationPage.transportation.methods.rental.description
    },
    {
      method: t.locationPage.transportation.methods.shuttle.method,
      airport: t.locationPage.transportation.methods.shuttle.airport,
      local: t.locationPage.transportation.methods.shuttle.local,
      description: t.locationPage.transportation.methods.shuttle.description
    }
  ];
  return (
    <div className="min-h-screen bg-white">
      {/* SEO Optimized Hero Header */}
      <section className="relative h-[50vh] supports-[height:1dvh]:h-[50dvh] bg-gradient-to-br from-blue-700 via-blue-800 to-blue-950 dark:bg-gradient-to-br dark:from-blue-800 dark:via-blue-900 dark:to-slate-950 text-white flex items-center justify-center">
        {/* Back to Home - Top Left */}
        <div className="absolute top-24 left-4 md:left-8 z-10">
          <Link 
            href="/" 
            className="inline-flex items-center text-white/80 hover:text-white transition-colors"
          >
            <FaArrowLeft className="mr-2" />
            {t.locationPage.hero.backToHome}
          </Link>
        </div>
        
        {/* Main Content - Centered */}
        <div className="max-w-4xl mx-auto container-fluid text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-6">
              <FaMapMarkerAlt className="text-4xl mr-4" />
              <h1 className="text-4xl md:text-5xl font-serif font-bold">
                {t.locationPage.hero.title}
              </h1>
            </div>
            <p className="text-xl text-ocean-100 mb-8">
              {t.locationPage.hero.description}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold mb-1">18.832631°N</div>
                <div className="text-ocean-200">{t.locationPage.hero.coordinates.latitude}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold mb-1">68.6057665°W</div>
                <div className="text-ocean-200">{t.locationPage.hero.coordinates.longitude}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold mb-1">Uvero Alto</div>
                <div className="text-ocean-200">{t.locationPage.hero.coordinates.beachDistrict}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-ocean-800 mb-4">
              {t.locationPage.interactiveMap.title}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t.locationPage.interactiveMap.description}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <MapComponent height="h-[70vh]" className="shadow-2xl" interactive={true} />
          </motion.div>
        </div>
      </section>

      {/* Location Highlights - SEO Enhanced */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-ocean-800 mb-4">
              {t.locationPage.highlights.title}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t.locationPage.highlights.description}
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locationHighlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-start mb-4">
                  <div className="text-3xl mr-4 group-hover:scale-110 transition-transform">
                    {highlight.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-ocean-800 mb-1">
                      {highlight.title}
                    </h3>
                    <div className="text-sm font-semibold text-ocean-600 mb-2">
                      {highlight.distance}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transportation */}
      <section className="section-padding bg-gradient-to-br from-ocean-50 to-silver-50">
        <div className="max-w-6xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-ocean-800 mb-4">
              {t.locationPage.transportation.title}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t.locationPage.transportation.description}
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {transportationInfo.map((transport, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  <FaCar className="text-2xl text-ocean-600 mr-3" />
                  <h3 className="text-xl font-bold text-ocean-800">
                    {transport.method}
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-600">{t.locationPage.transportation.labels.fromAirport}</div>
                    <div className="font-semibold text-ocean-600">{transport.airport}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">{t.locationPage.transportation.labels.localTravel}</div>
                    <div className="font-semibold text-ocean-600">{transport.local}</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  {transport.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-ocean-900 text-white">
        <div className="max-w-4xl mx-auto container-fluid text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              {t.locationPage.cta.title}
            </h2>
            <p className="text-lg text-ocean-100 mb-8">
              {t.locationPage.cta.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contact" className="btn-primary-luxury-dark">
                {t.locationPage.cta.scheduleSiteVisit}
              </Link>
              <Link href="/properties" className="btn-secondary-dark">
                {t.locationPage.cta.viewProperties}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}