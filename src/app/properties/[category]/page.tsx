'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaBed, FaBath, FaRuler, FaMapMarkerAlt, FaEye, FaHeart, FaArrowLeft, FaFilter } from 'react-icons/fa';
import { useParams } from 'next/navigation';
import { useMemo } from 'react';
import allProperties from '@/lib/data/properties.json';
import type { Property } from '@/lib/data/properties';

// Type definitions
interface PropertyCardData {
  id: string;
  title: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  size: string;
  floor: string;
  view: string;
  image: string;
  status: string;
  monthlyRent: string;
  roi: string;
}

interface CategoryData {
  title: string;
  description: string;
  hero: string;
  properties: PropertyCardData[];
  totalCount: number;
}

// Format price with proper currency
const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

// Format view for display
const formatView = (view: string): string => {
  const viewMap: Record<string, string> = {
    'ocean': 'Ocean View',
    'partial-ocean': 'Partial Ocean View',
    'pool': 'Pool View',
    'garden': 'Garden View',
  };
  return viewMap[view] || view;
};

// Get real property data based on category
const getCategoryData = (category: string): CategoryData | null => {
  const properties = allProperties as Property[];

  let filteredProperties: Property[] = [];
  let title = '';
  let description = '';
  let hero = '/aerialview.jpg';

  switch (category) {
    case 'apartments':
      filteredProperties = properties.filter(p =>
        p.type === '1-bedroom' || p.type === '2-bedroom'
      );
      title = 'Luxury Apartments';
      description = 'Modern 1 & 2 bedroom apartments with stunning ocean and garden views';
      hero = '/aerialview.jpg';
      break;

    case 'penthouses':
      filteredProperties = properties.filter(p => p.type === 'penthouse');
      title = 'Exclusive Penthouses';
      description = 'Luxurious penthouses with private terraces and panoramic views';
      hero = '/poolpentbeachview.jpg';
      break;

    case 'commercial':
      // No commercial properties in current inventory
      title = 'Commercial Spaces';
      description = 'Prime retail and office spaces - Coming Soon';
      hero = '/Beachfront.jpg';
      break;

    default:
      return null;
  }

  // Convert to card format and limit to first 50 for performance
  const cardProperties: PropertyCardData[] = filteredProperties
    .slice(0, 50)
    .map(p => ({
      id: p.id,
      title: p.name,
      price: formatPrice(p.price),
      bedrooms: parseInt(p.type.charAt(0)) || 0,
      bathrooms: p.bathrooms,
      size: `${Math.round(p.sqFt || 0)} sq ft`,
      floor: `${p.floor}${p.floor === 1 ? 'st' : p.floor === 2 ? 'nd' : p.floor === 3 ? 'rd' : 'th'} Floor`,
      view: formatView(p.view),
      image: p.images[0] || '/aerialview.jpg',
      status: p.available ? 'Available' : 'Reserved',
      monthlyRent: formatPrice(Math.round(p.price * 0.008)), // 0.8% monthly rate
      roi: `${(p.estimatedROI || 9.6).toFixed(1)}%`,
    }));

  return {
    title,
    description,
    hero,
    properties: cardProperties,
    totalCount: filteredProperties.length,
  };
};

export default function PropertyCategoryPage() {
  const params = useParams();
  const category = useMemo(() =>
    getCategoryData(params.category as string),
    [params.category]
  );

  if (!category) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Category Not Found</h1>
          <p className="text-gray-600 mb-8">The property category you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/properties" className="btn-primary">
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] supports-[height:1dvh]:h-[50dvh] bg-gradient-to-r from-ocean-900 to-ocean-700 flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src={category.hero}
            alt={category.title}
            fill
            className="object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <Link href="/properties" className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-4">
            <FaArrowLeft className="mr-2" />
            Back to Properties
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
          >
            {category.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            {category.description}
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto container-fluid py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <FaFilter className="text-ocean-600 mr-2" />
              <span className="text-gray-700 font-medium">
                {category.totalCount} {category.totalCount === 1 ? 'Property' : 'Properties'} Available
                {category.properties.length < category.totalCount && (
                  <span className="text-sm text-gray-500 ml-1">
                    (Showing first {category.properties.length})
                  </span>
                )}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500">
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Size: Largest First</option>
                <option>Newest First</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500">
                <option>All Bedrooms</option>
                <option>1 Bedroom</option>
                <option>2 Bedrooms</option>
                <option>3+ Bedrooms</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-fluid">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.properties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative h-56">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium ${
                    property.status === 'Available' ? 'bg-green-500 text-white' :
                    property.status === 'Pre-Sale' ? 'bg-yellow-500 text-white' :
                    'bg-red-500 text-white'
                  }`}>
                    {property.status}
                  </div>
                  <div className="absolute bottom-4 right-4 flex space-x-2">
                    <button className="p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                      <FaHeart className="text-ocean-600" />
                    </button>
                    <button className="p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                      <FaEye className="text-ocean-600" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-serif font-bold text-ocean-800 mb-2">
                    {property.title}
                  </h3>
                  <div className="text-2xl font-bold text-ocean-600 mb-4">
                    {property.price}
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-gray-600">
                    {property.bedrooms > 0 && (
                      <div className="flex items-center">
                        <FaBed className="mr-2 text-ocean-500" />
                        {property.bedrooms} Bed
                      </div>
                    )}
                    <div className="flex items-center">
                      <FaBath className="mr-2 text-ocean-500" />
                      {property.bathrooms} Bath
                    </div>
                    <div className="flex items-center">
                      <FaRuler className="mr-2 text-ocean-500" />
                      {property.size}
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <FaMapMarkerAlt className="mr-2 text-ocean-500" />
                    {property.floor} • {property.view}
                  </div>
                  <div className="flex justify-between items-center mb-4 text-sm">
                    <div>
                      <span className="text-gray-600">Monthly Rent:</span>
                      <span className="font-semibold text-ocean-600 ml-1">{property.monthlyRent}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">ROI:</span>
                      <span className="font-semibold text-green-600 ml-1">{property.roi}</span>
                    </div>
                  </div>
                  <Link
                    href={`/properties/detail/${property.id}`}
                    className="btn-primary w-full text-center block"
                  >
                    View Details
                  </Link>
                </div>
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
              Interested in {category.title}?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Our expert team is ready to help you find the perfect property and guide you through the entire process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contact" className="btn-primary-luxury">
                Schedule Viewing
              </Link>
              <Link href="/investment" className="btn-secondary">
                Investment Guide
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}