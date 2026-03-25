'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ImageCarousel from '@/components/ui/ImageCarousel';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  FaDumbbell, 
  FaUtensils, 
  FaSwimmingPool, 
  FaGamepad,
  FaConciergeBell,
  FaChild
} from 'react-icons/fa';

// Amenity categories now defined inside component with translations

export default function AmenitiesPage() {
  const { t } = useLanguage();
  
  // Define amenity categories with translations
  const amenityCategories = [
    {
      id: 'gym',
      name: t.amenitiesPage.categories.gym.name,
      description: t.amenitiesPage.categories.gym.description,
      icon: <FaDumbbell className="text-2xl" />,
      images: [
        {
          src: '/images/amenities/gym/10_56-imagen.jpg',
          alt: t.amenitiesPage.categories.gym.images.cardioZone.alt,
          title: t.amenitiesPage.categories.gym.images.cardioZone.title,
          description: t.amenitiesPage.categories.gym.images.cardioZone.description
        },
        {
          src: '/images/amenities/gym/15_57-imagen.jpg',
          alt: t.amenitiesPage.categories.gym.images.strengthTraining.alt,
          title: t.amenitiesPage.categories.gym.images.strengthTraining.title,
          description: t.amenitiesPage.categories.gym.images.strengthTraining.description
        },
        {
          src: '/images/amenities/gym/15_58-imagen.jpg',
          alt: t.amenitiesPage.categories.gym.images.functionalTraining.alt,
          title: t.amenitiesPage.categories.gym.images.functionalTraining.title,
          description: t.amenitiesPage.categories.gym.images.functionalTraining.description
        },
        {
          src: '/images/amenities/gym/15_59-imagen.jpg',
          alt: t.amenitiesPage.categories.gym.images.wellnessZone.alt,
          title: t.amenitiesPage.categories.gym.images.wellnessZone.title,
          description: t.amenitiesPage.categories.gym.images.wellnessZone.description
        },
        {
          src: '/images/amenities/gym/15_60-imagen.jpg',
          alt: t.amenitiesPage.categories.gym.images.premiumFacilities.alt,
          title: t.amenitiesPage.categories.gym.images.premiumFacilities.title,
          description: t.amenitiesPage.categories.gym.images.premiumFacilities.description
        }
      ]
    },
    {
      id: 'restaurant',
      name: t.amenitiesPage.categories.restaurant.name,
      description: t.amenitiesPage.categories.restaurant.description,
      icon: <FaUtensils className="text-2xl" />,
      images: [
        {
          src: '/images/amenities/restaurant/interior/restdining.jpg',
          alt: t.amenitiesPage.categories.restaurant.images.gourmetRestaurant.alt,
          title: t.amenitiesPage.categories.restaurant.images.gourmetRestaurant.title,
          description: t.amenitiesPage.categories.restaurant.images.gourmetRestaurant.description
        },
        {
          src: '/images/amenities/restaurant/interior/rest-bar.jpg',
          alt: t.amenitiesPage.categories.restaurant.images.premiumBar.alt,
          title: t.amenitiesPage.categories.restaurant.images.premiumBar.title,
          description: t.amenitiesPage.categories.restaurant.images.premiumBar.description
        },
        {
          src: '/images/amenities/restaurant/exterior/restaurant-outdoor.jpg',
          alt: t.amenitiesPage.categories.restaurant.images.alFrescoDining.alt,
          title: t.amenitiesPage.categories.restaurant.images.alFrescoDining.title,
          description: t.amenitiesPage.categories.restaurant.images.alFrescoDining.description
        },
        {
          src: '/images/amenities/restaurant/exterior/corner-restaurtant.jpg',
          alt: 'Restaurant corner view',
          title: 'Corner View',
          description: 'Architectural corner view of the restaurant building'
        },
        {
          src: '/images/amenities/restaurant/exterior/frontview-restaurant.jpg',
          alt: 'Restaurant front view',
          title: 'Front View',
          description: 'Front entrance of the resort dining facilities'
        }
      ]
    },
    {
      id: 'pool',
      name: t.amenitiesPage.categories.pool.name,
      description: t.amenitiesPage.categories.pool.description,
      icon: <FaSwimmingPool className="text-2xl" />,
      images: [
        {
          src: '/images/amenities/pool/ocean_23-imagen.jpg',
          alt: t.amenitiesPage.categories.pool.images.infinityPool.alt,
          title: t.amenitiesPage.categories.pool.images.infinityPool.title,
          description: t.amenitiesPage.categories.pool.images.infinityPool.description
        },
        {
          src: '/images/amenities/pool/oc_23-imagen.jpg',
          alt: t.amenitiesPage.categories.pool.images.poolDeck.alt,
          title: t.amenitiesPage.categories.pool.images.poolDeck.title,
          description: t.amenitiesPage.categories.pool.images.poolDeck.description
        },
        {
          src: '/images/amenities/pool/oc_24-imagen.jpg',
          alt: t.amenitiesPage.categories.pool.images.poolLounge.alt,
          title: t.amenitiesPage.categories.pool.images.poolLounge.title,
          description: t.amenitiesPage.categories.pool.images.poolLounge.description
        },
        {
          src: '/images/amenities/pool/oc_35-imagen.jpg',
          alt: t.amenitiesPage.categories.pool.images.poolAerial.alt,
          title: t.amenitiesPage.categories.pool.images.poolAerial.title,
          description: t.amenitiesPage.categories.pool.images.poolAerial.description
        },
        {
          src: '/images/amenities/pool/ocean-2.2_35-imagen.jpg',
          alt: t.amenitiesPage.categories.pool.images.poolPanorama.alt,
          title: t.amenitiesPage.categories.pool.images.poolPanorama.title,
          description: t.amenitiesPage.categories.pool.images.poolPanorama.description
        }
      ]
    },
    {
      id: 'sports',
      name: t.amenitiesPage.categories.sports.name,
      description: t.amenitiesPage.categories.sports.description,
      icon: <FaGamepad className="text-2xl" />,
      images: [
        {
          src: '/images/amenities/sports/teniscourt.jpg',
          alt: t.amenitiesPage.categories.sports.images.tennisCourt.alt,
          title: t.amenitiesPage.categories.sports.images.tennisCourt.title,
          description: t.amenitiesPage.categories.sports.images.tennisCourt.description
        },
        {
          src: '/images/amenities/sports/padelcourt.jpg',
          alt: t.amenitiesPage.categories.sports.images.padelCourt.alt,
          title: t.amenitiesPage.categories.sports.images.padelCourt.title,
          description: t.amenitiesPage.categories.sports.images.padelCourt.description
        },
        {
          src: '/images/amenities/sports/playground.jpg',
          alt: t.amenitiesPage.categories.sports.images.playground.alt,
          title: t.amenitiesPage.categories.sports.images.playground.title,
          description: t.amenitiesPage.categories.sports.images.playground.description
        },
        {
          src: '/images/amenities/sports/tenis-outdoor.jpg',
          alt: t.amenitiesPage.categories.sports.images.outdoorTennis.alt,
          title: t.amenitiesPage.categories.sports.images.outdoorTennis.title,
          description: t.amenitiesPage.categories.sports.images.outdoorTennis.description
        }
      ]
    },
    {
      id: 'reception',
      name: t.amenitiesPage.categories.reception.name,
      description: t.amenitiesPage.categories.reception.description,
      icon: <FaConciergeBell className="text-2xl" />,
      images: [
        {
          src: '/images/amenities/reception/interior/10_31-imagen.jpg',
          alt: t.amenitiesPage.categories.reception.images.grandLobby.alt,
          title: t.amenitiesPage.categories.reception.images.grandLobby.title,
          description: t.amenitiesPage.categories.reception.images.grandLobby.description
        },
        {
          src: '/images/amenities/reception/interior/int_12-photo.jpg',
          alt: t.amenitiesPage.categories.reception.images.lobbyLounge.alt,
          title: t.amenitiesPage.categories.reception.images.lobbyLounge.title,
          description: t.amenitiesPage.categories.reception.images.lobbyLounge.description
        },
        {
          src: '/images/amenities/reception/interior/int_19-photo.jpg',
          alt: t.amenitiesPage.categories.reception.images.lobbyView.alt,
          title: t.amenitiesPage.categories.reception.images.lobbyView.title,
          description: t.amenitiesPage.categories.reception.images.lobbyView.description
        },
        {
          src: '/images/amenities/reception/exterior/oc_46-imagen.jpg',
          alt: t.amenitiesPage.categories.reception.images.buildingExterior.alt,
          title: t.amenitiesPage.categories.reception.images.buildingExterior.title,
          description: t.amenitiesPage.categories.reception.images.buildingExterior.description
        },
        {
          src: '/images/amenities/reception/exterior/oc_47-imagen.jpg',
          alt: t.amenitiesPage.categories.reception.images.receptionEntrance.alt,
          title: t.amenitiesPage.categories.reception.images.receptionEntrance.title,
          description: t.amenitiesPage.categories.reception.images.receptionEntrance.description
        }
      ]
    },
    {
      id: 'kids',
      name: t.amenitiesPage.categories.kids.name,
      description: t.amenitiesPage.categories.kids.description,
      icon: <FaChild className="text-2xl" />,
      images: [
        {
          src: '/images/amenities/kids/tres_31-imagen.jpg',
          alt: t.amenitiesPage.categories.kids.images.playZone.alt,
          title: t.amenitiesPage.categories.kids.images.playZone.title,
          description: t.amenitiesPage.categories.kids.images.playZone.description
        },
        {
          src: '/images/amenities/kids/tres_32-imagen.jpg',
          alt: t.amenitiesPage.categories.kids.images.playArea.alt,
          title: t.amenitiesPage.categories.kids.images.playArea.title,
          description: t.amenitiesPage.categories.kids.images.playArea.description
        }
      ]
    }
  ];
  
  const [selectedCategory, setSelectedCategory] = useState(amenityCategories[0]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Minimal Hero Section */}
      <section className="relative h-[40vh] supports-[height:1dvh]:h-[40dvh] bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-700 flex items-center justify-center">
        <div className="text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-light mb-6"
          >
            {t.amenitiesPage.hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-white/90 font-light max-w-4xl mx-auto leading-relaxed"
          >
            {t.amenitiesPage.hero.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-white/70 text-sm md:text-base font-light"
          >
            {t.amenitiesPage.hero.features}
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
                  className={`p-4 rounded-lg transition-all duration-300 text-center group ${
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
              className="h-[60vh] supports-[height:1dvh]:h-[60dvh] md:h-[70vh] md:supports-[height:1dvh]:h-[70dvh] rounded-lg overflow-hidden shadow-2xl"
            />
          </motion.div>

          {/* Floating Image Count Info */}
          <div className="text-center text-white/80 text-sm mb-16 -mt-12">
            <div className="inline-block bg-black/30 backdrop-blur-md rounded-full px-4 py-2">
              {t.amenitiesPage.imageCount.replace('{count}', selectedCategory.images.length.toString()).replace('{type}', selectedCategory.images.length === 1 ? t.amenitiesPage.imageCountSingle : t.amenitiesPage.imageCountPlural)} • 
              {t.amenitiesPage.tapForFullscreen}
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
              {t.amenitiesPage.elevation.title}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {t.amenitiesPage.elevation.description}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="text-ocean-500 text-2xl mb-2">🏊‍♀️</div>
                <h3 className="font-medium text-gray-800 mb-2">{t.amenitiesPage.highlights.aquatic.title}</h3>
                <p className="text-sm text-gray-600">{t.amenitiesPage.highlights.aquatic.description}</p>
              </div>
              <div className="p-4">
                <div className="text-ocean-500 text-2xl mb-2">🍽️</div>
                <h3 className="font-medium text-gray-800 mb-2">{t.amenitiesPage.highlights.culinary.title}</h3>
                <p className="text-sm text-gray-600">{t.amenitiesPage.highlights.culinary.description}</p>
              </div>
              <div className="p-4">
                <div className="text-ocean-500 text-2xl mb-2">💪</div>
                <h3 className="font-medium text-gray-800 mb-2">{t.amenitiesPage.highlights.wellness.title}</h3>
                <p className="text-sm text-gray-600">{t.amenitiesPage.highlights.wellness.description}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}