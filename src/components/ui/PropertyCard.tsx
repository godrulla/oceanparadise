'use client';

import { motion } from 'framer-motion';
import LazyImage from './LazyImage';
import Link from 'next/link';
import { FaHeart } from 'react-icons/fa';
import { Property, formatPrice } from '@/lib/data/properties';
import { getPropertyThumbnail } from '@/lib/utils/imageMapping';
import { useLanguage } from '@/contexts/LanguageContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useFavorites } from '@/hooks/useFavorites';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const { isFavorite, toggleFavorite } = useFavorites();

  const getViewLabel = (view: Property['view']) => {
    return t.properties.viewTypes[view] || view;
  };

  const getPropertyTypeLabel = (type: Property['type']) => {
    return t.properties.propertyTypes[type] || type;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: shouldReduceMotion ? 0.2 : 0.5, delay: shouldReduceMotion ? 0 : index * 0.08, ease: "easeOut" }}
      className="group"
      data-testid="property-card"
    >
      <Link
        href={`/properties/detail/${property.id}`}
        className="block bg-luxury-white rounded-2xl overflow-hidden shadow-luxury hover:shadow-glass-hover transition-all duration-500 hover:-translate-y-1"
      >
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <LazyImage
            src={getPropertyThumbnail(property)}
            alt={`${property.name} - ${getPropertyTypeLabel(property.type)} Punta Cana`}
            width={400}
            height={250}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            priority={false}
            showSkeleton={true}
          />

          {/* Availability badge */}
          <div className="absolute top-3 left-3 z-10">
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ${
              property.available
                ? 'bg-emerald-500/90 backdrop-blur-sm text-white'
                : 'bg-coral-500/90 backdrop-blur-sm text-white'
            }`}>
              {property.available ? t.properties.card.available : t.properties.card.sold}
            </span>
          </div>

          {/* Featured badge */}
          {property.featured && (
            <div className="absolute top-3 right-3 z-10">
              <span className="px-2.5 py-1 bg-gradient-to-r from-mocha-400 to-mocha-600 text-white rounded-full text-xs font-semibold tracking-wide uppercase">
                {t.properties.card.featured}
              </span>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Favorite button */}
          <button
            className={`absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-all opacity-0 group-hover:opacity-100 ${
              isFavorite(property.id) ? 'text-coral-500' : 'text-warm-gray-400 hover:text-coral-500'
            }`}
            aria-label={isFavorite(property.id) ? 'Remove from favorites' : 'Add to favorites'}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(property.id);
            }}
          >
            <FaHeart className="text-sm" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Type label */}
          <span className="text-[11px] font-semibold tracking-widest uppercase text-ocean-500">
            {getPropertyTypeLabel(property.type)} &middot; {t.properties.card.block} {property.block}
          </span>

          {/* Name */}
          <h3 className="text-base font-serif font-semibold text-ocean-900 mt-1 mb-2 group-hover:text-ocean-700 transition-colors leading-snug">
            {property.name}
          </h3>

          {/* Price */}
          <div className="mb-3">
            {property.available ? (
              <span className="text-xl font-bold text-ocean-700">
                {formatPrice(property.price)}
              </span>
            ) : (
              <span className="text-sm font-semibold text-coral-600">
                {t.properties.card.sold}
              </span>
            )}
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-3 text-xs text-warm-gray-500 border-t border-warm-gray-100 pt-3">
            <span>{property.size} m²</span>
            <span className="text-warm-gray-300">|</span>
            <span>{property.bathrooms} {t.properties.card.bathrooms}</span>
            <span className="text-warm-gray-300">|</span>
            <span>{t.properties.card.floor} {property.floor}</span>
            <span className="text-warm-gray-300">|</span>
            <span>{getViewLabel(property.view)}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
