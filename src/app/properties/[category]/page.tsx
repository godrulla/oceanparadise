'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaBed, FaBath, FaRuler, FaMapMarkerAlt, FaEye, FaHeart, FaArrowLeft, FaFilter } from 'react-icons/fa';
import { useParams } from 'next/navigation';

// Mock data for different property categories
const getCategoryData = (category: string) => {
  const categories = {
    apartments: {
      title: 'Luxury Apartments',
      description: 'Modern 1 & 2 bedroom apartments with stunning ocean and garden views',
      hero: '/aerialview.jpg',
      properties: [
        {
          id: 1,
          title: 'Ocean View Apartment A-201',
          price: '$245,000',
          bedrooms: 2,
          bathrooms: 2,
          size: '850 sq ft',
          floor: '2nd Floor',
          view: 'Ocean View',
          image: '/aerialview.jpg',
          status: 'Available',
          monthlyRent: '$2,200',
          roi: '9.5%'
        },
        {
          id: 2,
          title: 'Garden View Apartment B-105',
          price: '$195,000',
          bedrooms: 1,
          bathrooms: 1,
          size: '650 sq ft',
          floor: '1st Floor',
          view: 'Garden View',
          image: '/beachview.jpg',
          status: 'Available',
          monthlyRent: '$1,800',
          roi: '8.2%'
        },
        {
          id: 4,
          title: 'Beachfront Apartment C-401',
          price: '$320,000',
          bedrooms: 2,
          bathrooms: 2,
          size: '1,100 sq ft',
          floor: '4th Floor',
          view: 'Direct Ocean',
          image: '/Beachfront.jpg',
          status: 'Available',
          monthlyRent: '$2,800',
          roi: '10.1%'
        }
      ]
    },
    penthouses: {
      title: 'Exclusive Penthouses',
      description: 'Luxurious penthouses with private terraces and panoramic views',
      hero: '/images/pool-aerial.jpg',
      properties: [
        {
          id: 3,
          title: 'Luxury Penthouse P-301',
          price: '$675,000',
          bedrooms: 3,
          bathrooms: 3,
          size: '2,100 sq ft',
          floor: 'Penthouse',
          view: 'Ocean & Garden',
          image: '/pooloceanview.jpg',
          status: 'Pre-Sale',
          monthlyRent: '$4,500',
          roi: '12.8%'
        },
        {
          id: 6,
          title: 'Executive Penthouse P-501',
          price: '$750,000',
          bedrooms: 3,
          bathrooms: 3,
          size: '2,200 sq ft',
          floor: 'Top Floor',
          view: 'Panoramic Ocean',
          image: '/poolpentbeachview.jpg',
          status: 'Reserved',
          monthlyRent: '$5,200',
          roi: '13.5%'
        }
      ]
    },
    commercial: {
      title: 'Commercial Spaces',
      description: 'Prime retail and office spaces in high-traffic areas',
      hero: '/images/beachfront-view.jpg',
      properties: [
        {
          id: 5,
          title: 'Commercial Space CS-12',
          price: '$185,000',
          bedrooms: 0,
          bathrooms: 1,
          size: '600 sq ft',
          floor: 'Ground Floor',
          view: 'Plaza View',
          image: '/images/beachfront-view.jpg',
          status: 'Available',
          monthlyRent: '$1,200',
          roi: '7.8%'
        }
      ]
    }
  };

  return categories[category as keyof typeof categories] || null;
};

export default function PropertyCategoryPage() {
  const params = useParams();
  const category = getCategoryData(params.category as string);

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
      <section className="relative h-[50vh] bg-gradient-to-r from-ocean-900 to-ocean-700 flex items-center justify-center">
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
                {category.properties.length} Properties Available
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
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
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