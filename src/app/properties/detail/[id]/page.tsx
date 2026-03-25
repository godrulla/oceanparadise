'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaBed, FaBath, FaRuler, FaMapMarkerAlt, FaHeart, FaShare, FaEye, FaArrowLeft, FaPhone, FaWhatsapp, FaEnvelope, FaBuilding, FaParking, FaTimes } from 'react-icons/fa';
import { useParams } from 'next/navigation';
import { getPropertyById, getRelatedProperties, formatPrice, Property, calculateMonthlyRent, calculateAnnualROI, formatROI } from '@/lib/data/properties';
import PropertyCard from '@/components/ui/PropertyCard';
import { useState } from 'react';
import ImageGalleryModal, { useImageGallery } from '@/components/ui/ImageGalleryModal';
import { getPropertyGalleryImages } from '@/lib/utils/imageMapping';
import { getFloorPlanPath } from '@/lib/utils/floorPlanMapping';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFavorites } from '@/hooks/useFavorites';

// View label utility function - now using translations in component

// Enhanced property descriptions using translations
type TranslationObject = typeof import('@/lib/i18n/translations').translations.en;

const getEnhancedDescription = (property: Property, t: TranslationObject): string => {
  const viewDescription = (t.properties.viewTypes[property.view] || property.view).toLowerCase();
  const bathroomPlural = property.bathrooms > 1 ? 's' : '';
  const propertyTypeFormatted = property.type.replace('-', ' ');
  
  let template = '';
  
  switch (property.type) {
    case '1-bedroom':
      template = t.propertyDetail.descriptions.oneBedroom;
      break;
    case '2-bedroom':
      template = t.propertyDetail.descriptions.twoBedroom;
      break;
    case 'penthouse':
      template = t.propertyDetail.descriptions.penthouse;
      break;
    case 'studio':
      template = t.propertyDetail.descriptions.studio;
      break;
    default:
      template = t.propertyDetail.descriptions.default;
      break;
  }
  
  // Replace placeholders with actual values
  return template
    .replace('{size}', property.size.toString())
    .replace('{view}', viewDescription)
    .replace('{bathrooms}', property.bathrooms.toString())
    .replace(/{bathroomPlural}/g, bathroomPlural)
    .replace('{type}', propertyTypeFormatted);
};

export default function PropertyDetailPage() {
  const { t } = useLanguage();
  const params = useParams();
  const property = getPropertyById(params.id as string);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { isFavorite, toggleFavorite } = useFavorites();
  
  // Get property images using the new comprehensive image mapping
  const propertyImages = property ? getPropertyGalleryImages(property) : [];
  
  // Get floor plans for the property
  const floorPlans = property ? getFloorPlanPath(property) : null;
  const floorPlanArray = floorPlans ? (Array.isArray(floorPlans) ? floorPlans : [floorPlans]) : [];
  
  const imageGallery = useImageGallery(propertyImages.map(img => img.src));

  if (!property) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{t.propertyDetail.notFound.title}</h1>
          <p className="text-gray-600 mb-8">{t.propertyDetail.notFound.message}</p>
          <Link href="/properties" className="btn-primary">
            {t.propertyDetail.notFound.backToProperties}
          </Link>
        </div>
      </div>
    );
  }

  const relatedProperties = getRelatedProperties(property.id, property.type, 3);

  const monthlyRent = calculateMonthlyRent(property.price);
  const annualROI = calculateAnnualROI();
  const expectedROI = formatROI(annualROI);
  const completionDate = 'December 2028';

  // Create contact URL with property details
  const createContactUrl = (action: string) => {
    const params = new URLSearchParams({
      property: property.id,
      propertyName: property.name,
      propertyType: property.type.replace('-', ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
      propertyPrice: formatPrice(property.price),
      propertyBlock: property.block,
      action: action
    });
    return `/contact?${params.toString()}`;
  };

  const siteUrl = 'https://oceanparadise.do';
  const propertyUrl = `${siteUrl}/properties/detail/${property.id}`;
  const primaryImage = propertyImages[0]?.src
    ? `${siteUrl}${propertyImages[0].src}`
    : `${siteUrl}/images/hero-render.jpg`;

  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: property.name,
    description: property.description || getEnhancedDescription(property, t),
    url: propertyUrl,
    image: primaryImage,
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'USD',
      availability: property.available
        ? 'https://schema.org/InStock'
        : 'https://schema.org/SoldOut',
      url: propertyUrl,
    },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Type', value: property.type },
      { '@type': 'PropertyValue', name: 'Size', value: `${property.size} m²` },
      { '@type': 'PropertyValue', name: 'Floor', value: property.floor },
      { '@type': 'PropertyValue', name: 'Block', value: property.block },
      { '@type': 'PropertyValue', name: 'View', value: property.view },
      { '@type': 'PropertyValue', name: 'Bathrooms', value: property.bathrooms },
    ],
    location: {
      '@type': 'Place',
      name: 'Ocean Paradise Beach Condos',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Uvero Alto',
        addressLocality: 'Punta Cana',
        addressCountry: 'DO',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 18.7896,
        longitude: -68.4543,
      },
    },
  };

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />
      {/* Spacer for fixed header */}
      <div className="h-16 lg:h-20"></div>
      
      {/* Property Navigation Header */}
      <div className="bg-luxury-white/95 backdrop-blur-md shadow-sm sticky top-16 lg:top-20 z-40 border-b border-warm-gray-200">
        <div className="max-w-7xl mx-auto container-fluid py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/properties" 
              className="flex items-center text-ocean-600 hover:text-ocean-700 transition-colors group"
            >
              <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
              {t.propertyDetail.backToProperties}
            </Link>
            <div className="flex items-center space-x-2">
              <button
                className={`p-2 transition-colors rounded-lg hover:bg-ocean-50 ${
                  isFavorite(property.id) ? 'text-coral-500 hover:text-coral-600' : 'text-warm-gray-400 hover:text-ocean-600'
                }`}
                title={isFavorite(property.id) ? 'Remove from favorites' : 'Add to favorites'}
                onClick={() => toggleFavorite(property.id)}
              >
                <FaHeart className="text-xl" />
              </button>
              <button 
                className="p-2 text-warm-gray-400 hover:text-ocean-600 transition-colors rounded-lg hover:bg-ocean-50"
                title="Share property"
                onClick={async () => {
                  if (typeof navigator !== 'undefined' && navigator.share) {
                    try {
                      await navigator.share({
                        title: property.name,
                        text: property.description || `Check out this property: ${property.name}`,
                        url: window.location.href,
                      });
                    } catch (err) {
                      // User cancelled or share failed — fall through to clipboard
                      if (err instanceof Error && err.name !== 'AbortError') {
                        navigator.clipboard?.writeText(window.location.href);
                      }
                    }
                  } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                  }
                }}
              >
                <FaShare className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Image Gallery */}
      <section className="relative">
        {/* Main Image - Full Width */}
        <div className="relative w-full h-[60vh] supports-[height:1dvh]:h-[60dvh] md:h-[70vh] md:supports-[height:1dvh]:h-[70dvh] overflow-hidden">
          <div 
            className="absolute inset-0 cursor-pointer group"
            onClick={() => imageGallery.openGallery(selectedImageIndex)}
          >
            <Image
              src={propertyImages[selectedImageIndex]?.src || '/images/hero-render.jpg'}
              alt={propertyImages[selectedImageIndex]?.alt || property.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={true}
            />
            
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Zoom Button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-luxury-white/95 backdrop-blur-md text-ocean-700 px-6 py-3 rounded-lg font-semibold flex items-center shadow-luxury">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
                {t.propertyDetail.gallery}
              </div>
            </div>

            {/* Image Counter - Top Left */}
            <div className="absolute top-6 left-6 bg-midnight-900/80 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium">
              {selectedImageIndex + 1} / {propertyImages.length}
            </div>

            {/* Navigation Arrows */}
            {propertyImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const newIndex = selectedImageIndex === 0 ? propertyImages.length - 1 : selectedImageIndex - 1;
                    setSelectedImageIndex(newIndex);
                  }}
                  className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/15 backdrop-blur-md hover:bg-white/25 text-white rounded-full flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100"
                  title="Previous image"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const newIndex = selectedImageIndex === propertyImages.length - 1 ? 0 : selectedImageIndex + 1;
                    setSelectedImageIndex(newIndex);
                  }}
                  className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/15 backdrop-blur-md hover:bg-white/25 text-white rounded-full flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100"
                  title="Next image"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Floating Thumbnail Array - Bottom */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex items-center space-x-2 bg-midnight-900/60 backdrop-blur-xl rounded-xl p-3 shadow-2xl">
            {propertyImages.map((imageData, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`relative flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-md overflow-hidden transition-all duration-300 ${
                  index === selectedImageIndex
                    ? 'ring-2 ring-white scale-110 shadow-lg'
                    : 'opacity-70 hover:opacity-100 hover:scale-105'
                }`}
              >
                <Image
                  src={imageData.src}
                  alt={imageData.alt}
                  fill
                  className="object-cover"
                />
                {index === selectedImageIndex && (
                  <div className="absolute inset-0 bg-white/20" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Gradient Overlay for Better Thumbnail Visibility */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-midnight-900/40 to-transparent pointer-events-none" />
      </section>

      {/* Property Details */}
      <section className="max-w-7xl mx-auto container-fluid pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-ocean-100/80 text-ocean-700 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold capitalize">
                  {property.type.replace('-', ' ')}
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  property.available ? 'bg-emerald-100 text-emerald-700' : 'bg-coral-100 text-coral-700'
                }`}>
                  {property.available ? 'Available' : 'Reserved'}
                </div>
                {property.featured && (
                  <div className="bg-mocha-100 text-mocha-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </div>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-serif font-bold text-ocean-800 mb-4">
                {property.name}
              </h1>

              {/* Breadcrumb Navigation */}
              <nav className="flex items-center text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
                <Link href="/" className="hover:text-ocean-600 transition-colors">{t.nav.home}</Link>
                <span className="mx-2">/</span>
                <Link href="/properties" className="hover:text-ocean-600 transition-colors">{t.nav.properties}</Link>
                <span className="mx-2">/</span>
                <span className="text-gray-800 font-medium">{property.name}</span>
              </nav>

              <div className="flex items-center text-gray-600 mb-6">
                <FaMapMarkerAlt className="mr-2 text-ocean-500" />
                Ocean Paradise, Block {property.block} • Floor {property.floor}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
                <div className="text-center p-4 bg-silver-50 rounded-xl">
                  <FaBed className="text-2xl text-ocean-500 mx-auto mb-2" />
                  <div className="font-semibold text-ocean-800">{property.type.includes('studio') ? 'Studio' : property.type.split('-')[0]}</div>
                  <div className="text-sm text-warm-gray-500">{t.propertyDetail.bedrooms.label}</div>
                </div>
                <div className="text-center p-4 bg-silver-50 rounded-xl">
                  <FaBath className="text-2xl text-ocean-500 mx-auto mb-2" />
                  <div className="font-semibold text-ocean-800">{property.bathrooms}</div>
                  <div className="text-sm text-warm-gray-500">{t.propertyDetail.bathrooms}</div>
                </div>
                <div className="text-center p-4 bg-silver-50 rounded-xl">
                  <FaRuler className="text-2xl text-ocean-500 mx-auto mb-2" />
                  <div className="font-semibold text-ocean-800">{property.size}m²</div>
                  <div className="text-sm text-warm-gray-500">{t.propertyDetail.size}</div>
                </div>
                <div className="text-center p-4 bg-silver-50 rounded-xl">
                  <FaEye className="text-2xl text-ocean-500 mx-auto mb-2" />
                  <div className="font-semibold text-ocean-800">{t.properties.viewTypes[property.view] || property.view}</div>
                  <div className="text-sm text-warm-gray-500">{t.propertyDetail.view}</div>
                </div>
                <div className="text-center p-4 bg-silver-50 rounded-xl">
                  <FaBuilding className="text-2xl text-ocean-500 mx-auto mb-2" />
                  <div className="font-semibold text-ocean-800">Floor {property.floor}</div>
                  <div className="text-sm text-warm-gray-500">{t.propertyDetail.level}</div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">{t.propertyDetail.description}</h2>
                <p className="text-gray-600 leading-relaxed">
                  {property.description || getEnhancedDescription(property, t)}
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">{t.propertyDetail.features}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center p-3 bg-ocean-50/60 rounded-xl border border-ocean-100">
                      <span className="w-2 h-2 bg-mocha-400 rounded-full mr-3"></span>
                      <span className="text-gray-700">
                        {t.propertyDetail.propertyFeatures[feature as keyof typeof t.propertyDetail.propertyFeatures] || feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">
                  {floorPlanArray.length > 1 ? t.propertyDetail.floorPlans : t.propertyDetail.floorPlan}
                </h2>
                <div className="bg-silver-50 rounded-xl p-6 border border-warm-gray-200">
                  {floorPlanArray.length > 0 ? (
                    <div className={`grid ${floorPlanArray.length > 1 ? 'grid-cols-1 md:grid-cols-2 gap-6' : 'grid-cols-1'}`}>
                      {floorPlanArray.map((floorPlan, index) => (
                        <div key={index} className="space-y-2">
                          {floorPlanArray.length > 1 && (
                            <h3 className="text-lg font-semibold text-ocean-700">
                              {index === 0 ? t.propertyDetail.lowerFloor : t.propertyDetail.upperFloor}
                            </h3>
                          )}
                          <div className="aspect-[4/3] relative bg-luxury-white rounded-xl overflow-hidden">
                            <Image
                              src={floorPlan}
                              alt={`${property.name} floor plan ${floorPlanArray.length > 1 ? (index === 0 ? '- Lower Floor' : '- Upper Floor') : ''}`}
                              fill
                              className="object-contain p-4"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="aspect-[4/3] relative bg-luxury-white rounded-xl overflow-hidden">
                      <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                          </svg>
                          <p className="text-gray-500 text-lg font-medium">{t.propertyDetail.floorPlanSoon}</p>
                          <p className="text-gray-400 text-sm mt-2">{t.propertyDetail.contactForLayout}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    <div className="text-center p-3 bg-luxury-white rounded-xl border border-warm-gray-100">
                      <div className="text-2xl font-bold text-ocean-600">{property.size}m²</div>
                      <div className="text-sm text-gray-600">{t.propertyDetail.totalArea}</div>
                    </div>
                    <div className="text-center p-3 bg-luxury-white rounded-xl border border-warm-gray-100">
                      <div className="text-2xl font-bold text-ocean-600">{property.sqFt || Math.round(property.size * 10.764)}</div>
                      <div className="text-sm text-gray-600">{t.propertyDetail.squareFeet}</div>
                    </div>
                    <div className="text-center p-3 bg-luxury-white rounded-xl border border-warm-gray-100">
                      <div className="text-2xl font-bold text-ocean-600">{property.type.includes('studio') ? '1' : property.type.split('-')[0]}</div>
                      <div className="text-sm text-gray-600">{t.propertyDetail.rooms}</div>
                    </div>
                    <div className="text-center p-3 bg-luxury-white rounded-xl border border-warm-gray-100">
                      <div className="text-2xl font-bold text-ocean-600">{property.bathrooms}</div>
                      <div className="text-sm text-gray-600">{t.propertyDetail.bathrooms}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">{t.propertyDetail.includedAmenities}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {property.balcony && (
                    <div className="flex items-center p-3 bg-silver-50 rounded-xl border border-silver-100">
                      <span className="w-2 h-2 bg-ocean-500 rounded-full mr-3"></span>
                      <span className="text-gray-700">{t.propertyDetail.amenities.privateBalcony}</span>
                    </div>
                  )}
                  {property.parking && (
                    <div className="flex items-center p-3 bg-silver-50 rounded-xl border border-silver-100">
                      <FaParking className="text-ocean-500 mr-3" />
                      <span className="text-gray-700">{t.propertyDetail.amenities.parkingSpace}</span>
                    </div>
                  )}
                  <div className="flex items-center p-3 bg-silver-50 rounded-xl border border-silver-100">
                    <span className="w-2 h-2 bg-warm-gray-400 rounded-full mr-3"></span>
                    <span className="text-gray-700">{t.propertyDetail.amenities.centralAC}</span>
                  </div>
                  <div className="flex items-center p-3 bg-silver-50 rounded-xl border border-silver-100">
                    <span className="w-2 h-2 bg-warm-gray-400 rounded-full mr-3"></span>
                    <span className="text-gray-700">{t.propertyDetail.amenities.modernKitchen}</span>
                  </div>
                  <div className="flex items-center p-3 bg-silver-50 rounded-xl border border-silver-100">
                    <span className="w-2 h-2 bg-warm-gray-400 rounded-full mr-3"></span>
                    <span className="text-gray-700">{t.propertyDetail.amenities.premiumFlooring}</span>
                  </div>
                  <div className="flex items-center p-3 bg-silver-50 rounded-xl border border-silver-100">
                    <span className="w-2 h-2 bg-warm-gray-400 rounded-full mr-3"></span>
                    <span className="text-gray-700">{t.propertyDetail.amenities.builtInStorage}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="sticky top-32 lg:top-36"
            >
              {/* Price Card */}
              <div className="bg-luxury-white border border-warm-gray-200 rounded-xl p-6 mb-6 shadow-luxury">
                <div className="text-3xl font-bold bg-gradient-to-r from-ocean-600 to-ocean-400 bg-clip-text text-transparent mb-2">
                  {formatPrice(property.price)}
                </div>
                <div className="text-warm-gray-500 mb-4">
                  {property.type.replace('-', ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} • Block {property.block}
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-warm-gray-600">{t.propertyDetail.monthlyRent}:</span>
                    <span className="font-semibold text-ocean-600">${monthlyRent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray-600">{t.propertyDetail.expectedROI}:</span>
                    <span className="font-semibold text-green-600">{expectedROI}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray-600">{t.propertyDetail.completion}:</span>
                    <span className="font-semibold text-gray-700">{completionDate}</span>
                  </div>
                  <div className="flex justify-between border-t border-warm-gray-200 pt-3">
                    <span className="text-warm-gray-600">{t.propertyDetail.status.label}:</span>
                    <span className={`font-semibold ${property.available ? 'text-green-600' : 'text-red-600'}`}>
                      {property.available ? t.propertyDetail.status.available : t.propertyDetail.status.reserved}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {property.available ? (
                    <>
                      <Link href={createContactUrl('schedule-viewing')} className="bg-ocean-700 text-white rounded-xl py-3 font-semibold hover:bg-ocean-800 transition-all shadow-sm hover:shadow-md w-full text-center block">
                        {t.propertyDetail.scheduleViewing}
                      </Link>
                      <Link href={createContactUrl('request-info')} className="bg-ocean-50 text-ocean-700 border border-ocean-200 rounded-xl py-3 font-semibold hover:bg-ocean-100 transition-all w-full text-center block">
                        {t.propertyDetail.requestInfo}
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link href={createContactUrl('join-waitlist')} className="bg-ocean-50 text-ocean-700 border border-ocean-200 rounded-xl py-3 font-semibold hover:bg-ocean-100 transition-all w-full text-center block">
                        {t.propertyDetail.joinWaitlist || 'Join Waitlist'}
                      </Link>
                      <Link href="/properties" className="bg-ocean-700 text-white rounded-xl py-3 font-semibold hover:bg-ocean-800 transition-all shadow-sm hover:shadow-md w-full text-center block">
                        {t.propertyDetail.viewSimilar || 'View Similar'}
                      </Link>
                    </>
                  )}
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-gradient-to-br from-ocean-50 to-silver-50 rounded-xl p-6 shadow-luxury border border-ocean-100/50">
                <h3 className="text-xl font-serif font-bold text-ocean-800 mb-4">
                  {t.propertyDetail.contactAgent}
                </h3>
                <div className="space-y-3">
                  <a href="tel:+18098600000" className="flex items-center p-3 bg-luxury-white rounded-xl hover:shadow-md border border-warm-gray-100 transition-shadow">
                    <FaPhone className="text-ocean-600 mr-3" />
                    <span className="text-gray-700">{t.contact.methods.dr}: +1 (809) 860-0000</span>
                  </a>
                  <a href="tel:+18552662326" className="flex items-center p-3 bg-luxury-white rounded-xl hover:shadow-md border border-warm-gray-100 transition-shadow">
                    <FaPhone className="text-ocean-600 mr-3" />
                    <span className="text-gray-700">{t.contact.methods.us}: 855-266-2326</span>
                  </a>
                  <a href="https://wa.me/18098600000" className="flex items-center p-3 bg-luxury-white rounded-xl hover:shadow-md border border-warm-gray-100 transition-shadow">
                    <FaWhatsapp className="text-green-600 mr-3" />
                    <span className="text-gray-700">{t.contact.methods.whatsapp}</span>
                  </a>
                  <a href="mailto:sales@oceanparadiserd.com" className="flex items-center p-3 bg-luxury-white rounded-xl hover:shadow-md border border-warm-gray-100 transition-shadow">
                    <FaEnvelope className="text-ocean-600 mr-3" />
                    <span className="text-gray-700">{t.propertyDetail.email}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Properties */}
      {relatedProperties.length > 0 && (
        <section className="section-padding bg-gradient-to-br from-silver-50 to-ocean-50">
          <div className="max-w-7xl mx-auto container-fluid">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-serif font-bold text-ocean-800 mb-8 text-center">
                {t.propertyDetail.similarProperties}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedProperties.map((relatedProperty, index) => (
                  <PropertyCard 
                    key={relatedProperty.id} 
                    property={relatedProperty} 
                    index={index} 
                  />
                ))}
              </div>
              <div className="text-center mt-12">
                <Link 
                  href="/properties" 
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-ocean-700 to-ocean-500 text-white font-semibold text-lg rounded-xl hover:from-ocean-800 hover:to-ocean-600 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                >
                  {t.propertyDetail.viewAllProperties}
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Sticky Mobile CTA Bar */}
      {property.available && (
        <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-luxury-white/95 backdrop-blur-md border-t border-warm-gray-200 px-4 py-3 flex items-center justify-between shadow-luxury">
          <div>
            <div className="text-lg font-bold text-ocean-700">{formatPrice(property.price)}</div>
            <div className="text-xs text-warm-gray-500">{property.type.replace('-', ' ')}</div>
          </div>
          <Link href={createContactUrl('schedule-viewing')} className="bg-ocean-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-ocean-800 transition-colors">
            {t.propertyDetail.scheduleViewing}
          </Link>
        </div>
      )}

      {/* Image Gallery Modal */}
      <ImageGalleryModal
        images={propertyImages.map(img => img.src)}
        isOpen={imageGallery.isOpen}
        onClose={imageGallery.closeGallery}
        initialIndex={imageGallery.currentIndex}
        propertyName={property.name}
      />
    </div>
  );
}