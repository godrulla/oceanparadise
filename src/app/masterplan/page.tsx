'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaBuilding, FaSwimmingPool, FaUmbrellaBeach, FaTree, FaParking, FaShoppingBag, FaUtensils, FaTimes, FaExpand } from 'react-icons/fa';
import InteractiveMasterplan from '../../components/masterplan/InteractiveMasterplan';
import propertiesData from '@/lib/data/properties.json';

interface Property {
  id: string;
  name: string;
  type: string;
  price: number;
  size: number;
  floor: number;
  block: string;
  features: string[];
  images: string[];
  available: boolean;
  featured: boolean;
  description?: string;
  floorPlan?: string | string[];
  view: string;
  bathrooms: number;
  balcony: boolean;
  parking: boolean;
}

interface BuildingStats {
  total: number;
  available: number;
  sold: number;
  types: Set<string>;
  priceRange: { min: number; max: number };
  avgPrice: number;
  totalPrice: number;
  availabilityRate?: number;
}

interface ProcessedBuildingStats extends Omit<BuildingStats, 'types'> {
  types: string[];
  availabilityRate: number;
}

export default function MasterplanPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Calculate building data from properties
  const buildingData = propertiesData.reduce((acc: Record<string, BuildingStats>, property: Property) => {
    const block = property.block;
    if (!acc[block]) {
      acc[block] = {
        total: 0,
        available: 0,
        sold: 0,
        types: new Set(),
        priceRange: { min: Infinity, max: 0 },
        avgPrice: 0,
        totalPrice: 0
      };
    }
    
    acc[block].total++;
    acc[block].totalPrice += property.price;
    
    if (property.available) {
      acc[block].available++;
    } else {
      acc[block].sold++;
    }
    
    acc[block].types.add(property.type);
    acc[block].priceRange.min = Math.min(acc[block].priceRange.min, property.price);
    acc[block].priceRange.max = Math.max(acc[block].priceRange.max, property.price);
    
    return acc;
  }, {});

  // Calculate averages and convert sets to arrays
  const processedBuildingData: Record<string, ProcessedBuildingStats> = {};
  Object.keys(buildingData).forEach(block => {
    const blockData = buildingData[block];
    processedBuildingData[block] = {
      ...blockData,
      avgPrice: Math.round(blockData.totalPrice / blockData.total),
      types: Array.from(blockData.types),
      availabilityRate: Math.round((blockData.available / blockData.total) * 100)
    };
  });

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getAvailabilityColor = (rate: number) => {
    if (rate >= 70) return 'text-green-600 bg-green-100';
    if (rate >= 40) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Full top half of viewport */}
      <section className="relative h-[50vh] bg-gradient-to-br from-blue-700 via-blue-800 to-blue-950 dark:bg-gradient-to-br dark:from-blue-800 dark:via-blue-900 dark:to-slate-950 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            Ocean Paradise Masterplan
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            Discover the complete vision of our luxury beachfront development with 468 exclusive units across 10 building blocks
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto container-fluid">
          
          {/* Project Overview */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-ocean-800 mb-6">
              Development Overview
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Ocean Paradise represents the pinnacle of beachfront luxury in Punta Cana. Our masterplan seamlessly integrates 
              residential excellence with world-class amenities, creating an unparalleled living experience on the beautiful 
              Uvero Alto beach.
            </p>
          </motion.div>

          {/* Interactive Masterplan */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-16"
          >
            <h2 className="text-3xl font-serif font-bold text-ocean-800 mb-6 text-center">
              Interactive Development Map
            </h2>
            <p className="text-lg text-gray-600 mb-8 text-center max-w-3xl mx-auto">
              Click on any building to explore availability, pricing, and unit types. Each building is color-coded by availability status.
            </p>
            
            <InteractiveMasterplan />
            
            
            
            {/* PDF Download */}
            <div className="mt-8 text-center">
              <Link 
                href="/masterplan.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-ocean-900/25 backdrop-blur-md border border-ocean-700/40 hover:bg-ocean-800/35 hover:border-ocean-600/50 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-ocean-700/50"
                style={{ color: 'rgb(255 255 255 / 1.0)' }}
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Download Complete Masterplan PDF
              </Link>
            </div>
          </motion.div>

          {/* Development Views Gallery */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-16"
          >
            <h2 className="text-3xl font-serif font-bold text-ocean-800 mb-6 text-center">
              Development Views
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Aerial Masterplan View */}
              <div 
                className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl cursor-pointer group"
                onClick={() => setSelectedImage('/MasterArial.jpg')}
              >
                <Image
                  src="/MasterArial.jpg"
                  alt="Ocean Paradise High-Quality Aerial Masterplan"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent group-hover:from-black/50 transition-all duration-300" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold mb-1">Aerial Masterplan</h3>
                  <p className="text-sm text-white/90">Complete development layout</p>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FaExpand className="text-white text-lg" />
                </div>
              </div>
              
              {/* Design View */}
              <div 
                className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl cursor-pointer group"
                onClick={() => setSelectedImage('/MasterDesign.jpg')}
              >
                <Image
                  src="/MasterDesign.jpg"
                  alt="Ocean Paradise Master Design"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent group-hover:from-black/50 transition-all duration-300" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold mb-1">Design Overview</h3>
                  <p className="text-sm text-white/90">Architectural concept and styling</p>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FaExpand className="text-white text-lg" />
                </div>
              </div>

              {/* Map View */}
              <div 
                className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl cursor-pointer group"
                onClick={() => setSelectedImage('/Mastermap.jpg')}
              >
                <Image
                  src="/Mastermap.jpg"
                  alt="Ocean Paradise Master Map"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent group-hover:from-black/50 transition-all duration-300" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold mb-1">Site Map</h3>
                  <p className="text-sm text-white/90">Detailed development map</p>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FaExpand className="text-white text-lg" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Full-Screen Image Modal */}
          <AnimatePresence>
            {selectedImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                onClick={() => setSelectedImage(null)}
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="relative max-w-7xl max-h-[90vh] w-full h-full"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={selectedImage}
                    alt="Full-screen development view"
                    fill
                    className="object-contain"
                    sizes="100vw"
                    priority
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                    aria-label="Close full-screen view"
                  >
                    <FaTimes className="text-lg" />
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Key Statistics */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          >
            <div className="text-center p-6 bg-ocean-50 rounded-xl">
              <div className="text-3xl font-bold text-ocean-600 mb-2">468</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">Total Units</div>
            </div>
            <div className="text-center p-6 bg-silver-50 rounded-xl">
              <div className="text-3xl font-bold text-silver-600 mb-2">10</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">Building Blocks</div>
            </div>
            <div className="text-center p-6 bg-ocean-50 rounded-xl">
              <div className="text-3xl font-bold text-ocean-600 mb-2">50+</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">Commercial Spaces</div>
            </div>
            <div className="text-center p-6 bg-silver-50 rounded-xl">
              <div className="text-3xl font-bold text-silver-600 mb-2">2028</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">Completion</div>
            </div>
          </motion.div>

          {/* Building Blocks Grid */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-16"
          >
            <h2 className="text-3xl font-serif font-bold text-ocean-800 mb-8 text-center">
              Building Blocks A - J
            </h2>
            
            <motion.div
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8"
            >
              {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'].map((block) => {
                const blockData = processedBuildingData[block];
                if (!blockData) return null;
                
                return (
                  <Link href={`/properties?building=${block}`} key={block}>
                    <motion.div
                      variants={fadeInUp}
                      className="bg-white rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer border border-gray-100"
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <FaBuilding className="text-xl text-ocean-600 group-hover:scale-110 transition-transform" />
                          <h3 className="font-bold text-ocean-700">Block {block}</h3>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(blockData.availabilityRate)}`}>
                          {blockData.availabilityRate}% Available
                        </span>
                      </div>

                      {/* Units Info */}
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Total Units:</span>
                          <span className="font-semibold">{blockData.total}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Available:</span>
                          <span className="font-semibold text-green-600">{blockData.available}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Sold:</span>
                          <span className="font-semibold text-red-600">{blockData.sold}</span>
                        </div>
                      </div>

                      {/* Price Range */}
                      <div className="mb-4">
                        <div className="text-xs text-gray-500 mb-1">Price Range</div>
                        <div className="text-sm font-semibold text-gray-800">
                          {formatPrice(blockData.priceRange.min)} - {formatPrice(blockData.priceRange.max)}
                        </div>
                        <div className="text-xs text-gray-500">
                          Avg: {formatPrice(blockData.avgPrice)}
                        </div>
                      </div>

                      {/* Unit Types */}
                      <div className="mb-4">
                        <div className="text-xs text-gray-500 mb-2">Unit Types</div>
                        <div className="flex flex-wrap gap-1">
                          {blockData.types.map((type: string) => (
                            <span
                              key={type}
                              className="px-2 py-1 bg-ocean-100 text-ocean-700 rounded text-xs"
                            >
                              {type.charAt(0).toUpperCase() + type.slice(1)}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action */}
                      <div className="text-xs text-blue-600 group-hover:text-blue-700 font-medium">
                        Click to view units →
                      </div>
                    </motion.div>
                  </Link>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Amenities Layout */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-16"
          >
            <h2 className="text-3xl font-serif font-bold text-ocean-800 mb-8 text-center">
              Amenities & Facilities
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: FaUmbrellaBeach, title: "Beach Access", desc: "Direct access to Uvero Alto beach" },
                { icon: FaSwimmingPool, title: "Swimming Pools", desc: "Multiple infinity pools" },
                { icon: FaUtensils, title: "Restaurants", desc: "Gourmet dining options" },
                { icon: FaTree, title: "Landscaping", desc: "Tropical gardens & green spaces" },
                { icon: FaParking, title: "Parking", desc: "Covered parking facilities" },
                { icon: FaShoppingBag, title: "Commercial", desc: "50+ retail & service spaces" },
              ].map((amenity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-white border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300 group"
                >
                  <amenity.icon className="text-3xl text-ocean-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-gray-800 mb-2">{amenity.title}</h3>
                  <p className="text-gray-600 text-sm">{amenity.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Location Advantages */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-gradient-to-br from-ocean-50 to-silver-50 rounded-2xl p-8 mb-16"
          >
            <h2 className="text-3xl font-serif font-bold text-ocean-800 mb-6 text-center">
              Prime Location Benefits
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Between W Marriott and Excellence Punta Cana resorts",
                "Direct beachfront access to pristine Uvero Alto beach", 
                "15 minutes from Punta Cana International Airport",
                "Close proximity to world-class golf courses",
                "Access to upscale shopping and dining destinations",
                "Strategic location for rental income potential"
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="w-2 h-2 bg-ocean-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <h2 className="text-3xl font-serif font-bold text-ocean-800 mb-6">
              Ready to Be Part of Ocean Paradise?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Explore our available properties and discover your perfect luxury residence in this exclusive beachfront development.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/properties" 
                className="btn-primary"
              >
                View Available Properties
              </Link>
              <Link 
                href="/investment" 
                className="btn-crystal-grey"
              >
                Investment Information
              </Link>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}