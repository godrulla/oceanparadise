'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaBed, FaBath, FaRuler, FaMapMarkerAlt, FaHeart, FaShare, FaEye, FaArrowLeft, FaPhone, FaWhatsapp, FaEnvelope, FaBuilding, FaParking } from 'react-icons/fa';
import { useParams } from 'next/navigation';
import { getPropertyById, getRelatedProperties, formatPrice, Property, calculateMonthlyRent, calculateAnnualROI, formatROI } from '@/lib/data/properties';
import PropertyCard from '@/components/ui/PropertyCard';
import { useState } from 'react';
import ImageGalleryModal, { useImageGallery } from '@/components/ui/ImageGalleryModal';
import { getPropertyGalleryImages } from '@/lib/utils/imageMapping';
import { getFloorPlanPath } from '@/lib/utils/floorPlanMapping';

// View label utility function
const getViewLabel = (view: Property['view']) => {
  switch (view) {
    case 'ocean': return 'Ocean View';
    case 'garden': return 'Garden View';
    case 'pool': return 'Pool View';
    case 'partial-ocean': return 'Partial Ocean View';
    default: return 'View';
  }
};

// Enhanced property descriptions based on catalog information
const getEnhancedDescription = (property: Property): string => {
  const viewDescription = getViewLabel(property.view).toLowerCase();
  
  switch (property.type) {
    case '1-bedroom':
      return `Experience modern open-concept design with tropical elegance in this ${property.size}m² one-bedroom residence. Features intelligent design for fluidity and aesthetics with private balconies offering ${viewDescription}s. Includes premium porcelain floors, European modular kitchen cabinets with soft-close system, modern bathroom with tempered glass shower, and smart home features including LED lighting and USB outlets. Perfect for sophisticated living in Uvero Alto.`;
    
    case '2-bedroom':
      return `Discover this spacious ${property.size}m² two-bedroom residence featuring an open-concept living room flooded with natural light and equipped with modern finishes that elevate every detail of the space. Includes ${property.bathrooms} full bathroom${property.bathrooms > 1 ? 's' : ''}, premium European kitchen with waterproof countertops, and ${viewDescription}s from private balconies. Smart electrical systems with 110V/220V compatibility and pre-installed Split A/C ensure year-round comfort.`;
    
    case 'penthouse':
      return `Exclusive penthouse combining elegance and coastal sophistication with principal level plus rooftop terrace featuring rest area, outdoor dining, solarium and jacuzzi - the perfect place to relax with ocean views. This ${property.size}m² luxury residence offers ${viewDescription}s, premium finishes including anti-slip porcelain exterior flooring, tempered glass railings, and optional BBQ zone. Features reinforced concrete construction with anti-seismic design and sustainable, energy-efficient materials.`;
    
    case 'studio':
      return `Compact yet elegant ${property.size}m² studio designed with modern concepts and tropical sophistication. Features private balcony with ${viewDescription}s, premium finishes including large-format porcelain floors, contemporary kitchen with European cabinets, and modern bathroom with premium ceramics. Smart home technology includes LED lighting, USB outlets, and pre-installed air conditioning for optimal comfort.`;
    
    default:
      return `This beautiful ${property.type.replace('-', ' ')} offers premium luxury living in Ocean Paradise Beach Condos, Uvero Alto. With ${property.bathrooms} bathroom${property.bathrooms > 1 ? 's' : ''} and ${property.size}m² of intelligently designed living space, featuring ${viewDescription}s and modern amenities. Includes reinforced concrete construction, premium finishes, and smart home features for the ultimate Caribbean lifestyle experience.`;
  }
};

export default function PropertyDetailPage() {
  const params = useParams();
  const property = getPropertyById(params.id as string);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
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
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Property Not Found</h1>
          <p className="text-gray-600 mb-8">The property you&apos;re looking for doesn&apos;t exist or has been removed.</p>
          <Link href="/properties" className="btn-primary">
            Back to Properties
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

  return (
    <div className="min-h-screen bg-white">
      {/* Spacer for fixed header */}
      <div className="h-16 lg:h-20"></div>
      
      {/* Property Navigation Header */}
      <div className="bg-white shadow-sm sticky top-16 lg:top-20 z-40 border-b border-gray-200">
        <div className="max-w-7xl mx-auto container-fluid py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/properties" 
              className="flex items-center text-ocean-600 hover:text-ocean-700 transition-colors group"
            >
              <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Properties
            </Link>
            <div className="flex items-center space-x-2">
              <button 
                className="p-2 text-gray-500 hover:text-ocean-600 transition-colors rounded-lg hover:bg-ocean-50"
                title="Add to favorites"
              >
                <FaHeart className="text-xl" />
              </button>
              <button 
                className="p-2 text-gray-500 hover:text-ocean-600 transition-colors rounded-lg hover:bg-ocean-50"
                title="Share property"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: property.name,
                      text: property.description || `Check out this property: ${property.name}`,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    // You could add a toast notification here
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
        <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
          <div 
            className="absolute inset-0 cursor-pointer group"
            onClick={() => imageGallery.openGallery(selectedImageIndex)}
          >
            <Image
              src={propertyImages[selectedImageIndex]?.src || '/images/hero/hero-render-01.jpg'}
              alt={propertyImages[selectedImageIndex]?.alt || property.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={true}
            />
            
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Zoom Button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-white/90 backdrop-blur-sm text-ocean-700 px-6 py-3 rounded-lg font-semibold flex items-center shadow-lg">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
                View Full Size Gallery
              </div>
            </div>

            {/* Image Counter - Top Left */}
            <div className="absolute top-6 left-6 bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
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
                  className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100"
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
                  className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100"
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
          <div className="flex items-center space-x-2 bg-black/50 backdrop-blur-md rounded-2xl p-3 shadow-2xl">
            {propertyImages.map((imageData, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`relative flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden transition-all duration-300 ${
                  index === selectedImageIndex
                    ? 'ring-3 ring-white scale-110 shadow-lg'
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
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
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
                <div className="bg-ocean-100 text-ocean-700 px-3 py-1 rounded-full text-sm font-semibold capitalize">
                  {property.type.replace('-', ' ')}
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  property.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {property.available ? 'Available' : 'Reserved'}
                </div>
                {property.featured && (
                  <div className="bg-gold-100 text-gold-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </div>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-serif font-bold text-ocean-800 mb-4">
                {property.name}
              </h1>

              {/* Breadcrumb Navigation */}
              <nav className="flex items-center text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
                <Link href="/" className="hover:text-ocean-600 transition-colors">Home</Link>
                <span className="mx-2">/</span>
                <Link href="/properties" className="hover:text-ocean-600 transition-colors">Properties</Link>
                <span className="mx-2">/</span>
                <span className="text-gray-800 font-medium">{property.name}</span>
              </nav>

              <div className="flex items-center text-gray-600 mb-6">
                <FaMapMarkerAlt className="mr-2 text-ocean-500" />
                Ocean Paradise, Block {property.block} • Floor {property.floor}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
                <div className="text-center">
                  <FaBed className="text-2xl text-ocean-500 mx-auto mb-2" />
                  <div className="font-semibold text-gray-800">{property.type.includes('studio') ? 'Studio' : property.type.split('-')[0]}</div>
                  <div className="text-sm text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center">
                  <FaBath className="text-2xl text-ocean-500 mx-auto mb-2" />
                  <div className="font-semibold text-gray-800">{property.bathrooms}</div>
                  <div className="text-sm text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center">
                  <FaRuler className="text-2xl text-ocean-500 mx-auto mb-2" />
                  <div className="font-semibold text-gray-800">{property.size}m²</div>
                  <div className="text-sm text-gray-600">Size</div>
                </div>
                <div className="text-center">
                  <FaEye className="text-2xl text-ocean-500 mx-auto mb-2" />
                  <div className="font-semibold text-gray-800">{getViewLabel(property.view)}</div>
                  <div className="text-sm text-gray-600">View</div>
                </div>
                <div className="text-center">
                  <FaBuilding className="text-2xl text-ocean-500 mx-auto mb-2" />
                  <div className="font-semibold text-gray-800">Floor {property.floor}</div>
                  <div className="text-sm text-gray-600">Level</div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">Description</h2>
                <p className="text-gray-600 leading-relaxed">
                  {property.description || getEnhancedDescription(property)}
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">Property Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center p-3 bg-ocean-50 rounded-lg">
                      <span className="w-2 h-2 bg-ocean-500 rounded-full mr-3"></span>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">Floor Plan{floorPlanArray.length > 1 ? 's' : ''}</h2>
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  {floorPlanArray.length > 0 ? (
                    <div className={`grid ${floorPlanArray.length > 1 ? 'grid-cols-1 md:grid-cols-2 gap-6' : 'grid-cols-1'}`}>
                      {floorPlanArray.map((floorPlan, index) => (
                        <div key={index} className="space-y-2">
                          {floorPlanArray.length > 1 && (
                            <h3 className="text-lg font-semibold text-ocean-700">
                              {index === 0 ? 'Lower Floor' : 'Upper Floor'}
                            </h3>
                          )}
                          <div className="aspect-[4/3] relative bg-white rounded-lg overflow-hidden shadow-inner">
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
                    <div className="aspect-[4/3] relative bg-white rounded-lg overflow-hidden shadow-inner">
                      <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                          </svg>
                          <p className="text-gray-500 text-lg font-medium">Floor Plan Available Soon</p>
                          <p className="text-gray-400 text-sm mt-2">Contact us for detailed layout information</p>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-2xl font-bold text-ocean-600">{property.size}m²</div>
                      <div className="text-sm text-gray-600">Total Area</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-2xl font-bold text-ocean-600">{property.sqFt || Math.round(property.size * 10.764)}</div>
                      <div className="text-sm text-gray-600">Square Feet</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-2xl font-bold text-ocean-600">{property.type.includes('studio') ? '1' : property.type.split('-')[0]}</div>
                      <div className="text-sm text-gray-600">Rooms</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-2xl font-bold text-ocean-600">{property.bathrooms}</div>
                      <div className="text-sm text-gray-600">Bathrooms</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">Included Amenities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {property.balcony && (
                    <div className="flex items-center p-3 bg-silver-50 rounded-lg">
                      <span className="w-2 h-2 bg-ocean-500 rounded-full mr-3"></span>
                      <span className="text-gray-700">Private Balcony</span>
                    </div>
                  )}
                  {property.parking && (
                    <div className="flex items-center p-3 bg-silver-50 rounded-lg">
                      <FaParking className="text-ocean-500 mr-3" />
                      <span className="text-gray-700">Parking Space</span>
                    </div>
                  )}
                  <div className="flex items-center p-3 bg-silver-50 rounded-lg">
                    <span className="w-2 h-2 bg-silver-500 rounded-full mr-3"></span>
                    <span className="text-gray-700">Central Air Conditioning</span>
                  </div>
                  <div className="flex items-center p-3 bg-silver-50 rounded-lg">
                    <span className="w-2 h-2 bg-silver-500 rounded-full mr-3"></span>
                    <span className="text-gray-700">Modern Kitchen</span>
                  </div>
                  <div className="flex items-center p-3 bg-silver-50 rounded-lg">
                    <span className="w-2 h-2 bg-silver-500 rounded-full mr-3"></span>
                    <span className="text-gray-700">Premium Flooring</span>
                  </div>
                  <div className="flex items-center p-3 bg-silver-50 rounded-lg">
                    <span className="w-2 h-2 bg-silver-500 rounded-full mr-3"></span>
                    <span className="text-gray-700">Built-in Storage</span>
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
              <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6 shadow-lg">
                <div className="text-3xl font-bold bg-gradient-to-r from-ocean-600 to-ocean-500 bg-clip-text text-transparent mb-2">
                  {formatPrice(property.price)}
                </div>
                <div className="text-gray-600 mb-4">
                  {property.type.replace('-', ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} • Block {property.block}
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Est. Monthly Rent:</span>
                    <span className="font-semibold text-ocean-600">${monthlyRent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Expected ROI:</span>
                    <span className="font-semibold text-green-600">{expectedROI}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Completion:</span>
                    <span className="font-semibold text-gray-700">{completionDate}</span>
                  </div>
                  <div className="flex justify-between border-t pt-3">
                    <span className="text-gray-600">Status:</span>
                    <span className={`font-semibold ${property.available ? 'text-green-600' : 'text-red-600'}`}>
                      {property.available ? 'Available' : 'Reserved'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {property.available ? (
                    <>
                      <Link href={createContactUrl('schedule-viewing')} className="btn-primary w-full text-center block !text-gray-800">
                        Schedule Viewing
                      </Link>
                      <Link href={createContactUrl('request-info')} className="btn-secondary w-full text-center block !text-gray-800">
                        Request Info
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link href={createContactUrl('join-waitlist')} className="btn-secondary w-full text-center block !text-gray-800">
                        Join Waitlist
                      </Link>
                      <Link href="/properties" className="btn-primary w-full text-center block !text-gray-800">
                        View Similar
                      </Link>
                    </>
                  )}
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-gradient-to-br from-ocean-50 to-silver-50 rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-serif font-bold text-ocean-800 mb-4">
                  Contact Our Team
                </h3>
                <div className="space-y-3">
                  <a href="tel:+18098600000" className="flex items-center p-3 bg-white rounded-lg hover:shadow-md transition-shadow">
                    <FaPhone className="text-ocean-600 mr-3" />
                    <span className="text-gray-700">DR: +1 (809) 860-0000</span>
                  </a>
                  <a href="tel:+17867865352" className="flex items-center p-3 bg-white rounded-lg hover:shadow-md transition-shadow">
                    <FaPhone className="text-ocean-600 mr-3" />
                    <span className="text-gray-700">US: +1 (786) 786-5352</span>
                  </a>
                  <a href="https://wa.me/18098600000" className="flex items-center p-3 bg-white rounded-lg hover:shadow-md transition-shadow">
                    <FaWhatsapp className="text-green-600 mr-3" />
                    <span className="text-gray-700">WhatsApp</span>
                  </a>
                  <a href="mailto:sales@oceanparadiserd.com" className="flex items-center p-3 bg-white rounded-lg hover:shadow-md transition-shadow">
                    <FaEnvelope className="text-ocean-600 mr-3" />
                    <span className="text-gray-700">Email Us</span>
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
                Similar Properties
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
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-ocean-600 to-ocean-500 text-white font-semibold text-lg rounded-lg hover:from-ocean-700 hover:to-ocean-600 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                >
                  View All Properties
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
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