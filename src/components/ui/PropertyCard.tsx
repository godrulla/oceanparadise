'use client';

import { motion } from 'framer-motion';
import LazyImage from './LazyImage';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Property, formatPrice } from '@/lib/data/properties';
import { getPropertyThumbnail } from '@/lib/utils/imageMapping';
import { useLanguage } from '@/contexts/LanguageContext';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  // Router for future navigation functionality
  useRouter();
  const { t } = useLanguage();
  
  const getViewIcon = (view: Property['view']) => {
    switch (view) {
      case 'ocean': return '🌊';
      case 'garden': return '🌺';
      case 'pool': return '🏊‍♂️';
      case 'partial-ocean': return '🌅';
      default: return '🏠';
    }
  };

  const getViewLabel = (view: Property['view']) => {
    return t.properties.viewTypes[view] || view;
  };

  const getPropertyTypeLabel = (type: Property['type']) => {
    return t.properties.propertyTypes[type] || type;
  };

  const getStatusLabel = (available: boolean) => {
    return available ? t.properties.card.available : t.properties.card.sold;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="property-card group"
      data-testid="property-card"
    >
      <Link
        href={`/properties/detail/${property.id}`}
        className="block bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
      >
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <LazyImage
          src={getPropertyThumbnail(property)}
          alt={`${property.name} - ${getPropertyTypeLabel(property.type)} Punta Cana Real Estate ${t.properties.card.block} ${property.block} Uvero Alto`}
          width={400}
          height={300}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          priority={false}
          showSkeleton={true}
        />
        
        {/* Availability Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            property.available 
              ? 'bg-green-500 text-white' 
              : 'bg-red-500 text-white'
          }`}>
            {property.available ? t.properties.card.available : t.properties.card.sold}
          </span>
        </div>

        {/* Property Type Badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1 bg-ocean-600 text-white rounded-full text-sm font-medium capitalize">
            {getPropertyTypeLabel(property.type)}
          </span>
        </div>

        {/* Featured Badge */}
        {property.featured && (
          <div className="absolute top-14 right-4 z-10">
            <span className="px-3 py-1 bg-gold-500 text-white rounded-full text-xs font-medium">
              {t.properties.card.featured}
            </span>
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Click to View Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-lg shadow-2xl transform hover:scale-105 pointer-events-none">
            {t.properties.card.viewDetails}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold text-ocean-800 group-hover:text-ocean-600 transition-colors">
            {property.name}
          </h3>
          <div className="text-right">
            {property.available ? (
              <div className="text-2xl font-bold bg-gradient-to-r from-ocean-700 to-ocean-500 bg-clip-text text-transparent">
                {formatPrice(property.price)}
              </div>
            ) : (
              <div className="px-4 py-2 bg-red-500 text-white font-bold text-lg rounded-lg">
                {t.properties.card.sold}
              </div>
            )}
          </div>
        </div>

        {/* Property Details */}
        <div className="flex items-center justify-between text-sm text-silver-600 mb-4">
          <div className="flex items-center space-x-4">
            <span>{property.size}{t.properties.card.sqm}</span>
            <span>•</span>
            <span>{property.bathrooms} {t.properties.card.bathrooms}</span>
            <span>•</span>
            <span>{t.properties.card.floor} {property.floor}</span>
          </div>
          <div className="flex items-center text-ocean-600">
            <span className="mr-1">{getViewIcon(property.view)}</span>
            <span className="text-xs">{getViewLabel(property.view)}</span>
          </div>
        </div>

        {/* Block and View Info */}
        <div className="flex items-center justify-between text-sm text-silver-500 mb-4">
          <span>{t.properties.card.block} {property.block}</span>
          <div className="flex items-center space-x-3">
            {property.balcony && (
              <span className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                {t.propertyDetail.amenities.balcony}
              </span>
            )}
            {property.parking && (
              <span className="flex items-center">
                <span className="w-2 h-2 bg-ocean-500 rounded-full mr-1"></span>
                {t.propertyDetail.amenities.parking}
              </span>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="space-y-2 mb-6">
          {property.features.slice(0, 3).map((feature, idx) => (
            <div key={idx} className="flex items-center text-sm text-gray-600">
              <span className="w-2 h-2 bg-ocean-500 rounded-full mr-3" />
              {t.propertyDetail.propertyFeatures[feature as keyof typeof t.propertyDetail.propertyFeatures] || feature}
            </div>
          ))}
          {property.features.length > 3 && (
            <div className="text-sm text-ocean-600 font-medium">
              +{property.features.length - 3} {t.properties.card.moreFeatures || 'more features'}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-ocean-600 font-medium group-hover:text-ocean-700 transition-colors">
            {t.properties.card.viewDetails} →
          </div>
          <div className="flex items-center space-x-2">
            <button
              className="px-3 py-2 bg-ocean-600 text-white rounded-lg hover:bg-ocean-700 transition-colors text-sm font-medium"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const contactUrl = `/contact?property=${property.id}&propertyName=${encodeURIComponent(property.name)}&propertyType=${encodeURIComponent(property.type.replace('-', ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '))}&propertyPrice=${encodeURIComponent(formatPrice(property.price))}&propertyBlock=${property.block}&action=request-info`;
                window.open(contactUrl, '_blank');
              }}
              title="Contact about this property"
            >
              {t.contact.form.title}
            </button>
            <button 
              className="px-3 py-2 border border-ocean-300 text-ocean-600 rounded-lg hover:bg-ocean-50 transition-colors"
              aria-label="Add to favorites"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // Handle favorite action
              }}
            >
              ♡
            </button>
          </div>
        </div>
      </div>
      </Link>
    </motion.div>
  );
}