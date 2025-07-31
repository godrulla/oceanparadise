'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface PropertyImage {
  src: string;
  alt: string;
  category: string;
  title: string;
}

// All integrated property images organized by category
const propertyImages: PropertyImage[] = [
  // Hero/Exterior Views
  { src: '/images/hero/hero-render-01.jpg', alt: 'Ocean Paradise Sunny Day View', category: 'exterior', title: 'Sunny Day View' },
  { src: '/images/hero/hero-render-02.jpg', alt: 'Ocean Paradise Cloudy Day View', category: 'exterior', title: 'Cloudy Day View' },
  { src: '/images/hero/hero-render-03.jpg', alt: 'Ocean Paradise Morning Vacation View', category: 'exterior', title: 'Morning View' },
  { src: '/images/hero/hero-render-04.jpg', alt: 'Ocean Paradise Building View', category: 'exterior', title: 'Building View' },
  { src: '/images/hero/hero-render-05.jpg', alt: 'Ocean Paradise Aerial View', category: 'exterior', title: 'Aerial View' },
  
  // Building Views
  { src: '/property-models/building-views/building-a/exterior-01.jpg', alt: 'Building A Exterior', category: 'building', title: 'Building A' },
  { src: '/property-models/building-views/building-b/exterior-01.jpg', alt: 'Building B Exterior', category: 'building', title: 'Building B' },
  { src: '/property-models/building-views/building-c/exterior-01.jpg', alt: 'Building C Exterior', category: 'building', title: 'Building C' },
  { src: '/property-models/building-views/building-d/exterior-01.jpg', alt: 'Building D Exterior', category: 'building', title: 'Building D' },
  { src: '/property-models/building-views/building-e/exterior-01.jpg', alt: 'Building E Exterior', category: 'building', title: 'Building E' },
  
  // Studio Apartments
  { src: '/property-models/studios/compact-studio/gallery/image-01.jpg', alt: 'Compact Studio Render', category: 'studio', title: 'Compact Studio' },
  { src: '/property-models/studios/extended-studio/gallery/image-01.jpg', alt: 'Extended Studio Render', category: 'studio', title: 'Extended Studio' },
  
  // One Bedroom Apartments
  { src: '/property-models/one-bedroom/standard-1br/gallery/image-01.jpg', alt: 'Standard 1BR Apartment', category: 'one-bedroom', title: 'Standard 1BR' },
  { src: '/property-models/one-bedroom/premium-1br/gallery/image-01.jpg', alt: 'Premium 1BR Apartment', category: 'one-bedroom', title: 'Premium 1BR' },
  
  // Two Bedroom Apartments  
  { src: '/property-models/two-bedroom/corner-2br/gallery/image-01.jpg', alt: 'Corner 2BR Apartment', category: 'two-bedroom', title: 'Corner 2BR' },
  
  // Interiors
  { src: '/images/interiors/interior-01.jpg', alt: 'Luxury Interior View', category: 'interior', title: 'Luxury Interior' },
  { src: '/images/interiors/interior-02.jpg', alt: 'Modern Interior Design', category: 'interior', title: 'Modern Design' },
  { src: '/images/interiors/interior-03.jpg', alt: 'Spacious Interior Layout', category: 'interior', title: 'Spacious Layout' },
  
  // Amenities
  { src: '/images/amenities/restaurant-01.jpg', alt: 'Ocean Paradise Restaurant', category: 'amenity', title: 'Restaurant' },
  { src: '/images/amenities/gym-01.jpg', alt: 'Ocean Paradise Gym', category: 'amenity', title: 'Fitness Center' },
];

const categories = [
  { id: 'all', name: 'All Views', count: propertyImages.length },
  { id: 'exterior', name: 'Exterior', count: propertyImages.filter(img => img.category === 'exterior').length },
  { id: 'building', name: 'Buildings', count: propertyImages.filter(img => img.category === 'building').length },
  { id: 'studio', name: 'Studios', count: propertyImages.filter(img => img.category === 'studio').length },
  { id: 'one-bedroom', name: '1 Bedroom', count: propertyImages.filter(img => img.category === 'one-bedroom').length },
  { id: 'two-bedroom', name: '2 Bedroom', count: propertyImages.filter(img => img.category === 'two-bedroom').length },
  { id: 'interior', name: 'Interiors', count: propertyImages.filter(img => img.category === 'interior').length },
  { id: 'amenity', name: 'Amenities', count: propertyImages.filter(img => img.category === 'amenity').length },
];

export default function PropertyGallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<PropertyImage | null>(null);
  
  const filteredImages = selectedCategory === 'all' 
    ? propertyImages 
    : propertyImages.filter(img => img.category === selectedCategory);

  return (
    <section className="py-16 bg-white" id="gallery">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-ocean-800 mb-4">
            Property Gallery
          </h2>
          <p className="text-lg text-ocean-600 max-w-2xl mx-auto">
            Explore our luxury beachfront condominiums with stunning 3D renders showcasing every detail
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-ocean-900/25 backdrop-blur-md border border-ocean-700/40 text-white shadow-lg hover:shadow-2xl transform hover:-translate-y-1'
                  : 'bg-gray-100 text-gray-700 hover:bg-ocean-100 hover:text-ocean-700 border border-transparent'
              }`}
              style={selectedCategory === category.id ? { color: 'rgb(255 255 255 / 1.0)' } : {}}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </motion.div>

        {/* Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={`${selectedCategory}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group cursor-pointer relative overflow-hidden rounded-xl bg-gray-100 aspect-[4/3]"
                onClick={() => setSelectedImage(image)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-medium text-sm mb-1">{image.title}</h3>
                  <span className="text-xs text-white/80 capitalize">{image.category.replace('-', ' ')}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Image Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl max-h-[90vh] bg-white rounded-xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
                  aria-label="Close modal"
                >
                  ×
                </button>
                <div className="relative aspect-[16/10]">
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 80vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-ocean-800 mb-2">{selectedImage.title}</h3>
                  <p className="text-ocean-600 capitalize">{selectedImage.category.replace('-', ' ')} • Ocean Paradise</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}