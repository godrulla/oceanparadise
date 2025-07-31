'use client';

import dynamic from 'next/dynamic';
import { Suspense, memo } from 'react';
import HeroSection from "../components/sections/HeroSection";
import PropertyPreview from "../components/sections/PropertyPreview";
import LazyImage from "../components/ui/LazyImage";
import Link from "next/link";
import { FaUmbrellaBeach, FaWater, FaFutbol, FaSpa, FaDumbbell, FaUtensils, FaChild, FaConciergeBell, FaShoppingBag, FaEnvelope, FaWhatsapp, FaPhone } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useContactForm } from '../hooks/useContactForm';
import { useLazySection } from '../hooks/useLazyLoad';

// Dynamic imports for heavy components
const MapComponent = dynamic(() => import('../components/ui/MapComponent'), {
  loading: () => <div className="w-full h-96 bg-ocean-100 animate-pulse rounded-lg" />,
  ssr: false
});

export default function Home() {
  const contactForm = useContactForm();
  const amenitiesSection = useLazySection({ rootMargin: '300px' });
  const locationSection = useLazySection({ rootMargin: '200px' });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await contactForm.submitForm();
    if (success) {
      alert('Thank you for your message! We will contact you soon.');
    } else {
      alert('There was an error sending your message. Please try again.');
    }
  };

  return (
    <>
      <HeroSection />
      <PropertyPreview />
      <section id="about" className="section-padding bg-white text-gray-800">
        <div className="max-w-6xl mx-auto container-fluid">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ocean-800">
                About Ocean Paradise
              </h2>
              <p className="text-base leading-relaxed mb-4 text-gray-600">
                Ocean Paradise Luxury Condos is a majestic beachfront residential complex located on the beautiful Uvero Alto beach in Punta Cana, Dominican Republic. 
                Situated between the W Marriott and Excellence Punta Cana hotels, it offers an unparalleled living experience.
              </p>
              <p className="text-base leading-relaxed mb-4 text-gray-600">
                This exclusive development features 468 extraordinary units across multiple blocks, 
                along with over 50 commercial spaces for your convenience and comfort.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center p-4 bg-ocean-50 rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-ocean-600 mb-2">468</div>
                  <div className="text-sm text-gray-600 uppercase tracking-wide">Luxury Units</div>
                </div>
                <div className="text-center p-4 bg-silver-50 rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-silver-600 mb-2">10</div>
                  <div className="text-sm text-gray-600 uppercase tracking-wide">Building Blocks</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <LazyImage
                  src="/pooloceanview.jpg"
                  alt="Ocean Paradise Pool and Ocean View"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority={false}
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-ocean rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-xl">
                2028<br/>Delivery
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section id="amenities" className="section-padding bg-gradient-to-br from-ocean-50 to-silver-50" ref={amenitiesSection.elementRef}>
        <div className="max-w-7xl mx-auto container-fluid">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ocean-800"
            >
              World-Class Amenities
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Experience luxury living with our comprehensive collection of resort-style amenities designed for your comfort and enjoyment.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Beach Access", desc: "Direct access to the beautiful Uvero Alto beach", icon: <FaUmbrellaBeach /> },
              { title: "Swimming Pools", desc: "Multiple pools for relaxation and recreation", icon: <FaWater /> },
              { title: "Sports Complex", desc: "41,000m² complex with volleyball, soccer, tennis courts", icon: <FaFutbol /> },
              { title: "Spa & Wellness", desc: "Relax and rejuvenate at our luxurious spa", icon: <FaSpa /> },
              { title: "Fitness Center", desc: "Fully equipped gymnasium for your fitness needs", icon: <FaDumbbell /> },
              { title: "Restaurants & Bars", desc: "Variety of dining options and entertainment venues", icon: <FaUtensils /> },
              { title: "Kids' Play Area", desc: "Dedicated and safe play area for children", icon: <FaChild /> },
              { title: "Concierge Service", desc: "Magnificent concierge service for all your needs", icon: <FaConciergeBell /> },
              { title: "Shopping", desc: "On-site supermarket and commercial spaces", icon: <FaShoppingBag /> }
            ].map((amenity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300 text-ocean-600">
                  {amenity.icon}
                </div>
                <h3 className="text-lg font-semibold mb-3 text-ocean-700 group-hover:text-ocean-600 transition-colors">
                  {amenity.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {amenity.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section id="residences" className="section-padding bg-white">
        <div className="max-w-6xl mx-auto container-fluid">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ocean-800"
            >
              Luxury Residences
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Choose from our carefully designed collection of apartments and penthouses, each offering stunning views and premium finishes.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-gradient-to-br from-ocean-50 to-ocean-100 p-8 rounded-2xl shadow-lg"
            >
              <div className="mb-6">
                <h3 className="text-xl font-serif font-bold text-ocean-800 mb-4">Luxury Apartments</h3>
                <div className="w-20 h-1 bg-gradient-ocean rounded-full"></div>
              </div>
              <ul className="space-y-3 text-base text-gray-700">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-ocean-500 rounded-full mr-4"></span>
                  468 extraordinary apartments
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-ocean-500 rounded-full mr-4"></span>
                  1 and 2-bedroom configurations
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-ocean-500 rounded-full mr-4"></span>
                  Premium finishes and modern design
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-ocean-500 rounded-full mr-4"></span>
                  Ocean and garden views
                </li>
              </ul>
              <Link href="/properties" className="inline-block btn-primary mt-8">
                View Floor Plans
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="bg-gradient-to-br from-silver-50 to-silver-100 p-8 rounded-2xl shadow-lg"
            >
              <div className="mb-6">
                <h3 className="text-xl font-serif font-bold text-silver-800 mb-4">Exclusive Penthouses</h3>
                <div className="w-20 h-1 bg-gradient-luxury rounded-full"></div>
              </div>
              <ul className="space-y-3 text-base text-gray-700">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-silver-500 rounded-full mr-4"></span>
                  Limited collection of luxury penthouses
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-silver-500 rounded-full mr-4"></span>
                  Spacious layouts with premium finishes
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-silver-500 rounded-full mr-4"></span>
                  Private terraces and stunning views
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-silver-500 rounded-full mr-4"></span>
                  Exclusive amenities and services
                </li>
              </ul>
              <Link href="/properties/penthouses" className="inline-block btn-primary-luxury mt-8">
                Explore Penthouses
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      <section id="contact-cta" className="section-padding bg-gradient-to-br from-ocean-600 to-ocean-800 text-white">
        <div className="max-w-4xl mx-auto container-fluid text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Ready to Make Ocean Paradise Your Home?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-12">
              Connect with our expert team today and discover your perfect luxury residence in this exclusive beachfront development.
            </p>
            
            <Link 
              href="/contact"
              className="inline-flex items-center px-12 py-4 bg-white text-ocean-600 font-semibold text-lg rounded-full hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-3xl"
            >
              <FaEnvelope className="mr-3" />
              Contact Us Today
            </Link>
            
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/80">
              <div className="flex items-center">
                <FaPhone className="mr-2" />
                <span>+1 (809) 555-0123</span>
              </div>
              <div className="flex items-center">
                <FaWhatsapp className="mr-2" />
                <span>WhatsApp Available</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section id="location" className="section-padding bg-white" ref={locationSection.elementRef}>
        <div className="max-w-6xl mx-auto container-fluid">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-ocean-800">
                Prime Location
              </h2>
              <p className="text-base leading-relaxed mb-4 text-gray-600">
                Ocean Paradise Luxury Condos is ideally situated in Uvero Alto, La Altagracia, Dominican Republic.
                This prime location offers easy access to beautiful beaches and is surrounded by renowned resorts.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-ocean-500 rounded-full mr-4"></span>
                  <span className="text-gray-700">Between W Marriott and Excellence Punta Cana</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-ocean-500 rounded-full mr-4"></span>
                  <span className="text-gray-700">Direct beachfront access to Uvero Alto</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-ocean-500 rounded-full mr-4"></span>
                  <span className="text-gray-700">15 minutes from Punta Cana International Airport</span>
                </div>
              </div>
              <Link href="/location" className="inline-block btn-primary">
                Explore Interactive Map
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative"
              id="map"
            >
              <Suspense fallback={<div className="w-full h-96 bg-ocean-100 animate-pulse rounded-lg" />}>
                <MapComponent height="h-96" interactive={true} />
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}