'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft, FaMapMarkerAlt, FaPlane, FaHotel, FaUmbrellaBeach, FaCar, FaUtensils, FaShoppingBag, FaGolfBall } from 'react-icons/fa';
import MapComponent from '@/components/ui/MapComponent';

const LOCATION_HIGHLIGHTS = [
  {
    title: 'Punta Cana International Airport',
    distance: '15 minutes',
    description: 'Easy access to international flights',
    icon: <FaPlane className="text-blue-500" />
  },
  {
    title: 'Luxury Resorts',
    distance: '2-5 minutes',
    description: 'W Marriott & Excellence Punta Cana nearby',
    icon: <FaHotel className="text-purple-500" />
  },
  {
    title: 'Uvero Alto Beach',
    distance: 'Direct Access',
    description: 'Private beachfront location',
    icon: <FaUmbrellaBeach className="text-ocean-500" />
  },
  {
    title: 'Golf Courses',
    distance: '10-20 minutes',
    description: 'World-class golf courses nearby',
    icon: <FaGolfBall className="text-green-500" />
  },
  {
    title: 'Restaurants & Bars',
    distance: '5-15 minutes',
    description: 'Fine dining and local cuisine',
    icon: <FaUtensils className="text-coral-500" />
  },
  {
    title: 'Shopping Centers',
    distance: '10-25 minutes',
    description: 'Blue Mall, Palma Real Shopping',
    icon: <FaShoppingBag className="text-gold-500" />
  }
];

const TRANSPORTATION_INFO = [
  {
    method: 'Taxi',
    airport: '$25-35 USD',
    local: '$5-15 USD',
    description: 'Readily available, fixed rates'
  },
  {
    method: 'Private Transfer',
    airport: '$40-60 USD',
    local: '$20-40 USD',
    description: 'Comfortable, pre-arranged service'
  },
  {
    method: 'Rental Car',
    airport: '$35+ USD/day',
    local: 'Self-drive',
    description: 'Freedom to explore the island'
  },
  {
    method: 'Hotel Shuttle',
    airport: 'Varies',
    local: 'Free/Paid',
    description: 'Check with nearby resorts'
  }
];

export default function LocationPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header - Half Viewport */}
      <section className="relative h-[50vh] bg-gradient-to-br from-ocean-900 to-ocean-700 text-white flex items-center justify-center">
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
                Prime Location
              </h1>
            </div>
            <p className="text-xl text-ocean-100 mb-8">
              Ocean Paradise is strategically located in Uvero Alto, offering unparalleled access to Punta Cana&apos;s best attractions while maintaining the tranquility of beachfront living.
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
              Interactive Location Map
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore Ocean Paradise&apos;s prime location and discover nearby attractions, restaurants, and amenities. Click on markers for detailed information.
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

      {/* Location Highlights */}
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
              What&apos;s Nearby
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ocean Paradise puts you at the center of Punta Cana&apos;s best attractions and amenities.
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
              Getting Around
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Multiple transportation options make it easy to reach Ocean Paradise and explore the area.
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
              Experience the Perfect Location
            </h2>
            <p className="text-lg text-ocean-100 mb-8">
              Ready to discover more about Ocean Paradise&apos;s prime beachfront location? Our team is here to help you explore everything this exclusive development has to offer.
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