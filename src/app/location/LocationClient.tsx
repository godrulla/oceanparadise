'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft, FaMapMarkerAlt, FaPlane, FaHotel, FaUmbrellaBeach, FaCar, FaUtensils, FaShoppingBag, FaGolfBall } from 'react-icons/fa';
import MapComponent from '@/components/ui/MapComponent';

const LOCATION_HIGHLIGHTS = [
  {
    title: 'Punta Cana International Airport',
    distance: '15 minutes',
    description: 'Easy access to international flights - Acceso fácil a vuelos internacionales',
    icon: <FaPlane className="text-blue-500" />
  },
  {
    title: 'Luxury Resorts',
    distance: '2-5 minutes',
    description: 'W Marriott & Excellence Punta Cana nearby - Resorts de lujo cercanos',
    icon: <FaHotel className="text-purple-500" />
  },
  {
    title: 'Uvero Alto Beach',
    distance: 'Direct Access',
    description: 'Private beachfront location - Ubicación frente al mar privada',
    icon: <FaUmbrellaBeach className="text-ocean-500" />
  },
  {
    title: 'Golf Courses',
    distance: '10-20 minutes',
    description: 'World-class golf courses nearby - Campos de golf de clase mundial',
    icon: <FaGolfBall className="text-green-500" />
  },
  {
    title: 'Restaurants & Bars',
    distance: '5-15 minutes',
    description: 'Fine dining and local cuisine - Restaurantes gourmet y cocina local',
    icon: <FaUtensils className="text-coral-500" />
  },
  {
    title: 'Shopping Centers',
    distance: '10-25 minutes',
    description: 'Blue Mall, Palma Real Shopping - Centros comerciales premium',
    icon: <FaShoppingBag className="text-gold-500" />
  }
];

const TRANSPORTATION_INFO = [
  {
    method: 'Taxi',
    airport: '$25-35 USD',
    local: '$5-15 USD',
    description: 'Readily available, fixed rates - Disponible, tarifas fijas'
  },
  {
    method: 'Private Transfer',
    airport: '$40-60 USD',
    local: '$20-40 USD',
    description: 'Comfortable, pre-arranged service - Servicio cómodo y programado'
  },
  {
    method: 'Rental Car',
    airport: '$35+ USD/day',
    local: 'Self-drive',
    description: 'Freedom to explore the island - Libertad para explorar la isla'
  },
  {
    method: 'Hotel Shuttle',
    airport: 'Varies',
    local: 'Free/Paid',
    description: 'Check with nearby resorts - Consultar con resorts cercanos'
  }
];

export default function LocationClient() {
  return (
    <div className="min-h-screen bg-white">
      {/* SEO Optimized Hero Header */}
      <section className="relative h-[50vh] bg-gradient-to-br from-blue-700 via-blue-800 to-blue-950 dark:bg-gradient-to-br dark:from-blue-800 dark:via-blue-900 dark:to-slate-950 text-white flex items-center justify-center">
        {/* Back to Home - Top Left */}
        <div className="absolute top-24 left-4 md:left-8 z-10">
          <Link 
            href="/" 
            className="inline-flex items-center text-white/80 hover:text-white transition-colors"
          >
            <FaArrowLeft className="mr-2" />
            Back to Home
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
                Prime Beachfront Location in Uvero Alto, Punta Cana
              </h1>
            </div>
            <p className="text-xl text-ocean-100 mb-8">
              Ocean Paradise is strategically located in <strong>Uvero Alto</strong>, offering unparalleled access to 
              <strong> Punta Cana's best attractions</strong> while maintaining the tranquility of beachfront living. 
              <em>Ubicación privilegiada frente al mar en República Dominicana.</em>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold mb-1">18.832631°N</div>
                <div className="text-ocean-200">Latitude</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold mb-1">68.6057665°W</div>
                <div className="text-ocean-200">Longitude</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold mb-1">Uvero Alto</div>
                <div className="text-ocean-200">Beach District</div>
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
              Interactive Uvero Alto Location Map
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore Ocean Paradise's <strong>prime beachfront location in Uvero Alto</strong> and discover nearby attractions, 
              restaurants, and amenities. Located on one of <strong>Punta Cana's most exclusive beaches</strong> with easy access to 
              international airport and luxury resorts.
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
              What's Near Ocean Paradise in Uvero Alto
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ocean Paradise puts you at the center of <strong>Punta Cana's best attractions and amenities</strong>. 
              Our <strong>Uvero Alto beachfront location</strong> offers convenient access to world-class dining, 
              championship golf courses, luxury shopping, and pristine beaches.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {LOCATION_HIGHLIGHTS.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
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
              Transportation to Uvero Alto
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Multiple transportation options make it easy to reach <strong>Ocean Paradise in Uvero Alto</strong> and explore 
              the <strong>Punta Cana area</strong>. Just 15 minutes from Punta Cana International Airport with convenient 
              access to all major attractions.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TRANSPORTATION_INFO.map((transport, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  <FaCar className="text-2xl text-ocean-600 mr-3" />
                  <h3 className="text-xl font-bold text-ocean-800">
                    {transport.method}
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-600">From Airport</div>
                    <div className="font-semibold text-ocean-600">{transport.airport}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Local Travel</div>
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
              Experience the Perfect Beachfront Location
            </h2>
            <p className="text-lg text-ocean-100 mb-8">
              Ready to discover more about Ocean Paradise's <strong>prime Uvero Alto beachfront location</strong>? 
              Schedule a private tour of our luxury development and experience the best of <strong>Punta Cana beachfront living</strong>. 
              <em>¿Listo para descubrir tu hogar frente al mar?</em>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contact" className="btn-primary-luxury-dark">
                Schedule Site Visit
              </Link>
              <Link href="/properties" className="btn-secondary-dark">
                View Properties
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}