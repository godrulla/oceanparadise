'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import PropertyCard from '@/components/ui/PropertyCard';
import { getFeaturedProperties } from '@/lib/data/properties';

export default function PropertyPreview() {
  const featuredProperties = getFeaturedProperties();

  return (
    <section id="properties-preview" className="section-padding bg-gradient-to-br from-silver-50 to-ocean-50">
      <div className="max-w-7xl mx-auto container-fluid">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ocean-800"
          >
            Featured Properties
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Discover our carefully curated selection of luxury beachfront residences, 
            each offering exceptional value and breathtaking views in the heart of Punta Cana.
          </motion.p>
        </div>
        
        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProperties.map((property, index) => (
            <PropertyCard 
              key={property.id} 
              property={property} 
              index={index} 
            />
          ))}
        </div>

        {/* View All Properties CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <Link
            href="/properties"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-ocean-600 to-ocean-500 text-white font-semibold text-lg rounded-lg hover:from-ocean-700 hover:to-ocean-600 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            View All Properties
            <svg 
              className="ml-2 w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M17 8l4 4m0 0l-4 4m4-4H3" 
              />
            </svg>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}