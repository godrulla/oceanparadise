'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ImageCarousel from '@/components/ui/ImageCarousel';
import { 
  FaDumbbell, 
  FaUtensils, 
  FaSwimmingPool, 
  FaGamepad,
  FaConciergeBell,
  FaChild
} from 'react-icons/fa';

// Organized amenity categories with actual images from public folder
const amenityCategories = [
  {
    id: 'gym',
    name: 'Fitness Center',
    description: 'State-of-the-art fitness facility featuring premium equipment, panoramic ocean views, and dedicated spaces for cardio, strength training, and wellness activities',
    icon: <FaDumbbell className="text-2xl" />,
    images: [
      {
        src: '/images/amenities/gym/10_56-imagen.jpg',
        alt: 'Modern gym equipment',
        title: 'Cardio Zone',
        description: 'Latest cardio equipment with panoramic ocean views'
      },
      {
        src: '/images/amenities/gym/15_57-imagen.jpg',
        alt: 'Weight training area',
        title: 'Strength Training',
        description: 'Professional-grade free weights and machines'
      },
      {
        src: '/images/amenities/gym/15_58-imagen.jpg',
        alt: 'Functional training space',
        title: 'Functional Training',
        description: 'Open space for functional fitness and group classes'
      },
      {
        src: '/images/amenities/gym/15_59-imagen.jpg',
        alt: 'Yoga and stretching area',
        title: 'Wellness Zone',
        description: 'Dedicated space for yoga, stretching and mindfulness'
      },
      {
        src: '/images/amenities/gym/15_60-imagen.jpg',
        alt: 'Premium gym facilities',
        title: 'Premium Facilities',
        description: 'Complete fitness center with changing rooms and amenities'
      }
    ]
  },
  {
    id: 'restaurant',
    name: 'Dining Experiences',
    description: 'World-class culinary experiences featuring gourmet restaurants, elegant bars, and al fresco dining terraces with breathtaking ocean views and international cuisine',
    icon: <FaUtensils className="text-2xl" />,
    images: [
      {
        src: '/images/amenities/restaurant/interior/restdining.jpg',
        alt: 'Fine dining restaurant interior',
        title: 'Gourmet Restaurant',
        description: 'Elegant fine dining with international cuisine'
      },
      {
        src: '/images/amenities/restaurant/interior/rest-bar.jpg',
        alt: 'Restaurant bar area',
        title: 'Premium Bar',
        description: 'Sophisticated bar with craft cocktails and wine selection'
      },
      {
        src: '/images/amenities/restaurant/exterior/restaurant-outdoor.jpg',
        alt: 'Outdoor restaurant terrace',
        title: 'Al Fresco Dining',
        description: 'Beautiful outdoor terrace dining with ocean breeze'
      },
      {
        src: '/images/amenities/restaurant/exterior/corner-restaurtant.jpg',
        alt: 'Restaurant exterior view',
        title: 'Architectural Design',
        description: 'Stunning restaurant architecture blending with landscape'
      },
      {
        src: '/images/amenities/restaurant/exterior/frontview-restaurant.png',
        alt: 'Restaurant front entrance',
        title: 'Grand Entrance',
        description: 'Impressive entrance welcoming guests to culinary excellence'
      },
      {
        src: '/images/amenities/restaurant/exterior/restaurant-outside-corner.jpg',
        alt: 'Restaurant corner view',
        title: 'Corner Terrace',
        description: 'Prime corner location with panoramic views'
      }
    ]
  },
  {
    id: 'pool',
    name: 'Pool Paradise',
    description: 'Spectacular aquatic complex featuring infinity pools, leisure pools, and expansive deck areas designed for ultimate relaxation with stunning Caribbean Sea views',
    icon: <FaSwimmingPool className="text-2xl" />,
    images: [
      {
        src: '/images/amenities/pool/ocean_23-imagen.png',
        alt: 'Main infinity pool',
        title: 'Infinity Pool',
        description: 'Stunning infinity pool overlooking the Caribbean Sea'
      },
      {
        src: '/images/amenities/pool/oc_23-imagen.png',
        alt: 'Pool deck area',
        title: 'Pool Deck',
        description: 'Spacious pool deck with comfortable lounging areas'
      },
      {
        src: '/images/amenities/pool/oc_24-imagen.png',
        alt: 'Secondary pool area',
        title: 'Leisure Pool',
        description: 'Additional pool area for relaxation and family fun'
      },
      {
        src: '/images/amenities/pool/oc_35-imagen.png',
        alt: 'Pool with ocean view',
        title: 'Ocean View Pool',
        description: 'Pool area with direct ocean views and tropical landscaping'
      },
      {
        src: '/images/amenities/pool/ocean-2.2_35-imagen.png',
        alt: 'Pool complex overview',
        title: 'Pool Complex',
        description: 'Complete pool complex with multiple areas and amenities'
      },
      {
        src: '/images/amenities/pool/ocean_1-sunny-day-copy-copy-copy-copy.png',
        alt: 'Pool on sunny day',
        title: 'Perfect Weather',
        description: 'Enjoy the pools year-round in perfect tropical weather'
      }
    ]
  },
  {
    id: 'sports',
    name: 'Sports Facilities',
    description: 'Professional sports facilities including tennis courts, padel courts, and children\'s playground areas, all set within beautifully landscaped tropical surroundings',
    icon: <FaGamepad className="text-2xl" />,
    images: [
      {
        src: '/images/amenities/sports/teniscourt.png',
        alt: 'Professional tennis court',
        title: 'Tennis Court',
        description: 'Professional-grade tennis court with lighting for evening play'
      },
      {
        src: '/images/amenities/sports/padelcourt.png',
        alt: 'Padel tennis court',
        title: 'Padel Court',
        description: 'Modern padel court for the increasingly popular racquet sport'
      },
      {
        src: '/images/amenities/sports/tenis-outdoor.png',
        alt: 'Outdoor tennis facilities',
        title: 'Outdoor Courts',
        description: 'Multiple outdoor courts surrounded by tropical landscaping'
      },
      {
        src: '/images/amenities/sports/tenis-restaurant-view.png',
        alt: 'Tennis court with restaurant view',
        title: 'Court Views',
        description: 'Sports facilities integrated beautifully with dining areas'
      },
      {
        src: '/images/amenities/sports/playground.png',
        alt: 'Children playground',
        title: 'Playground',
        description: 'Safe and fun playground equipment for children'
      }
    ]
  },
  {
    id: 'reception',
    name: 'Reception & Services',
    description: 'Elegant reception facilities with 24/7 concierge services, guest assistance, and comprehensive resident services in a stunning architectural setting',
    icon: <FaConciergeBell className="text-2xl" />,
    images: [
      {
        src: '/images/amenities/reception/interior/10_31-imagen.jpg',
        alt: 'Reception lobby interior',
        title: 'Grand Lobby',
        description: 'Elegant reception lobby with 24/7 concierge service'
      },
      {
        src: '/images/amenities/reception/interior/1_33-imagen.png',
        alt: 'Concierge desk area',
        title: 'Concierge Services',
        description: 'Professional concierge team ready to assist with any request'
      },
      {
        src: '/images/amenities/reception/interior/ocean-2.2_32-imagen.png',
        alt: 'Reception waiting area',
        title: 'Comfortable Lounge',
        description: 'Comfortable seating areas for guests and residents'
      },
      {
        src: '/images/amenities/reception/exterior/oc_46-imagen.png',
        alt: 'Reception building exterior',
        title: 'Reception Building',
        description: 'Impressive reception building serving as the community hub'
      },
      {
        src: '/images/amenities/reception/exterior/oc_47-imagen.png',
        alt: 'Reception entrance',
        title: 'Main Entrance',
        description: 'Grand entrance creating a lasting first impression'
      },
      {
        src: '/images/amenities/reception/exterior/oc_48-imagen.png',
        alt: 'Reception area view',
        title: 'Exterior Views',
        description: 'Beautiful architectural design blending with the landscape'
      },
      {
        src: '/images/amenities/reception/exterior/oc_49-imagen.png',
        alt: 'Reception surroundings',
        title: 'Tropical Setting',
        description: 'Reception area surrounded by lush tropical landscaping'
      },
      {
        src: '/images/amenities/reception/exterior/interior_50-imagen.jpg',
        alt: 'Service area',
        title: 'Service Areas',
        description: 'Comprehensive service areas for all resident needs'
      }
    ]
  },
  {
    id: 'kids',
    name: 'Kids Activities',
    description: 'Dedicated children\'s areas featuring safe playground equipment, colorful play zones, and family-friendly recreational spaces designed for all ages to enjoy together',
    icon: <FaChild className="text-2xl" />,
    images: [
      {
        src: '/images/amenities/kids/tres_31-imagen.jpg',
        alt: 'Children play area',
        title: 'Kids Play Zone',
        description: 'Colorful and safe play area designed specifically for children'
      },
      {
        src: '/images/amenities/kids/tres_32-imagen.jpg',
        alt: 'Kids recreational space',
        title: 'Family Recreation',
        description: 'Family-friendly recreational space for all ages to enjoy'
      }
    ]
  }
];

export default function AmenitiesPage() {
  const [selectedCategory, setSelectedCategory] = useState(amenityCategories[0]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Minimal Hero Section */}
      <section className="relative h-[40vh] bg-gradient-to-br from-blue-700 via-blue-800 to-blue-950 dark:bg-gradient-to-br dark:from-blue-800 dark:via-blue-900 dark:to-slate-950 flex items-center justify-center">
        <div className="text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-light mb-6"
          >
            World-Class Amenities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-white/90 font-light max-w-4xl mx-auto leading-relaxed"
          >
            Experience the pinnacle of luxury living with our comprehensive collection of world-class amenities. 
            From pristine infinity pools overlooking the Caribbean Sea to state-of-the-art fitness facilities, 
            every detail has been carefully crafted to exceed your expectations and enhance your lifestyle.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-white/70 text-sm md:text-base font-light"
          >
            Resort-style living • 24/7 concierge service • Private beach access
          </motion.div>
        </div>
      </section>

      {/* Main Gallery Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {amenityCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category)}
                  className={`p-4 rounded-2xl transition-all duration-300 text-center group ${
                    selectedCategory.id === category.id
                      ? 'bg-ocean-500 text-white shadow-lg'
                      : 'bg-white hover:bg-ocean-50 text-gray-700 hover:text-ocean-600 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <div className={`${selectedCategory.id === category.id ? 'text-white' : 'text-ocean-500'}`}>
                      {category.icon}
                    </div>
                    <span className="text-sm font-medium">{category.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Selected Category Info */}
          <motion.div
            key={`${selectedCategory.id}-info`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-light text-gray-800 mb-3">
              {selectedCategory.name}
            </h2>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
              {selectedCategory.description}
            </p>
          </motion.div>

          {/* Large Image Carousel with Floating Thumbnails */}
          <motion.div
            key={`${selectedCategory.id}-carousel`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-8"
          >
            <ImageCarousel
              images={selectedCategory.images}
              autoPlay
              autoPlayDelay={6000}
              showThumbnails
              className="h-[60vh] md:h-[70vh] rounded-2xl overflow-hidden shadow-2xl"
            />
          </motion.div>

          {/* Floating Image Count Info */}
          <div className="text-center text-white/80 text-sm mb-16 -mt-12">
            <div className="inline-block bg-black/30 backdrop-blur-md rounded-full px-4 py-2">
              Viewing {selectedCategory.images.length} {selectedCategory.images.length === 1 ? 'image' : 'images'} • 
              Tap any image for fullscreen view
            </div>
          </div>

        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-light text-gray-800 mb-6">
              Elevate Your Living Experience
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Ocean Paradise offers an unparalleled collection of amenities designed to create a truly exceptional living experience. 
              Whether you're seeking active recreation, culinary excellence, or peaceful relaxation, our resort-style facilities 
              provide everything you need for the ultimate luxury lifestyle in the heart of Punta Cana.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="text-ocean-500 text-2xl mb-2">🏊‍♀️</div>
                <h3 className="font-medium text-gray-800 mb-2">Aquatic Paradise</h3>
                <p className="text-sm text-gray-600">Multiple pools, infinity edges, and direct beach access</p>
              </div>
              <div className="p-4">
                <div className="text-ocean-500 text-2xl mb-2">🍽️</div>
                <h3 className="font-medium text-gray-800 mb-2">Culinary Excellence</h3>
                <p className="text-sm text-gray-600">Gourmet dining, al fresco terraces, and premium bar service</p>
              </div>
              <div className="p-4">
                <div className="text-ocean-500 text-2xl mb-2">💪</div>
                <h3 className="font-medium text-gray-800 mb-2">Wellness & Fitness</h3>
                <p className="text-sm text-gray-600">State-of-the-art gym, sports courts, and wellness facilities</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}