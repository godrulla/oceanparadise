'use client';

import HeroSection from "../components/sections/HeroSection";
import PropertyPreview from "../components/sections/PropertyPreview";
import LazyImage from "../components/ui/LazyImage";
import MapComponent from "../components/ui/MapComponent";
import Link from "next/link";
import { FaUmbrellaBeach, FaWater, FaFutbol, FaSpa, FaDumbbell, FaUtensils, FaChild, FaConciergeBell, FaShoppingBag, FaEnvelope, FaWhatsapp, FaPhone } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useContactForm } from '../hooks/useContactForm';
import { useLazySection } from '../hooks/useLazyLoad';

export default function Home() {
  const contactForm = useContactForm();
  const amenitiesSection = useLazySection({ rootMargin: '300px' });
  const gallerySection = useLazySection({ rootMargin: '200px' });
  const locationSection = useLazySection({ rootMargin: '200px' });
  
  const images = [
    '/aerialview.jpg',
    '/Beachfront.jpg',
    '/beachview.jpg',
    '/pooloceanview.jpg',
    '/poolpentbeachview.jpg',
    '/beavhclub.jpg',
    '/longpoolview.jpg',
    '/building.jpg',
    '/internal-yard.jpg',
    '/images/pool-aerial.jpg',
    '/images/beachfront-view.jpg',
    '/images/hero-render.jpg',
  ];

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
      <section id="gallery" className="section-padding bg-gray-900 text-white" ref={gallerySection.elementRef}>
        <div className="max-w-7xl mx-auto container-fluid">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-4xl md:text-5xl font-serif font-bold mb-6"
            >
              Visual Gallery
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-xl text-gray-300 max-w-3xl mx-auto"
            >
              Explore the beauty and luxury of Ocean Paradise through our stunning collection of images and videos.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                className="relative group aspect-square rounded-2xl overflow-hidden shadow-lg"
              >
                <LazyImage
                  src={src}
                  alt={`Ocean Paradise Gallery ${index + 1}`}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  priority={false}
                  showSkeleton={true}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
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
              <MapComponent height="h-96" interactive={true} />
            </motion.div>
          </div>
        </div>
      </section>
      <section id="contact" className="section-padding bg-gradient-to-br from-ocean-900 to-ocean-800 text-white">
        <div className="max-w-6xl mx-auto container-fluid">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-4xl md:text-5xl font-serif font-bold mb-6"
            >
              Contact Us Today
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-xl text-ocean-100 max-w-3xl mx-auto"
            >
              Ready to invest in your piece of paradise? Our expert team is here to guide you through every step of your Ocean Paradise journey.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h3 className="text-xl font-serif font-bold mb-6 text-silver-300">Get in Touch</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-ocean-700 rounded-lg flex items-center justify-center mr-4">
                    <FaEnvelope className="text-white text-xl" />
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-ocean-200">info@oceanparadiserd.com</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-ocean-700 rounded-lg flex items-center justify-center mr-4">
                    <FaWhatsapp className="text-white text-xl" />
                  </div>
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-ocean-200">+1 (829) 552-0123</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-ocean-700 rounded-lg flex items-center justify-center mr-4">
                    <FaPhone className="text-white text-xl" />
                  </div>
                  <div>
                    <div className="font-semibold">Phone (USA/DR)</div>
                    <div className="text-ocean-200">+1 (829) 552-0123</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl"
            >
              <h3 className="text-xl font-serif font-bold mb-6 text-silver-300">Send Us a Message</h3>
              <form className="space-y-6" onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={contactForm.data.name}
                      onChange={(e) => contactForm.updateField('name', e.target.value)}
                      className={`w-full px-4 py-3 bg-white/20 border ${contactForm.errors.name ? 'border-red-400' : 'border-white/30'} rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-silver-400 focus:border-transparent`} 
                      placeholder="Your full name"
                    />
                    {contactForm.errors.name && <p className="text-red-400 text-sm mt-1">{contactForm.errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={contactForm.data.email}
                      onChange={(e) => contactForm.updateField('email', e.target.value)}
                      className={`w-full px-4 py-3 bg-white/20 border ${contactForm.errors.email ? 'border-red-400' : 'border-white/30'} rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-silver-400 focus:border-transparent`} 
                      placeholder="your@email.com"
                    />
                    {contactForm.errors.email && <p className="text-red-400 text-sm mt-1">{contactForm.errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={contactForm.data.phone}
                    onChange={(e) => contactForm.updateField('phone', e.target.value)}
                    className={`w-full px-4 py-3 bg-white/20 border ${contactForm.errors.phone ? 'border-red-400' : 'border-white/30'} rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-silver-400 focus:border-transparent`} 
                    placeholder="+1 (829) 552-0123"
                  />
                  {contactForm.errors.phone && <p className="text-red-400 text-sm mt-1">{contactForm.errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4} 
                    value={contactForm.data.message}
                    onChange={(e) => contactForm.updateField('message', e.target.value)}
                    className={`w-full px-4 py-3 bg-white/20 border ${contactForm.errors.message ? 'border-red-400' : 'border-white/30'} rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-silver-400 focus:border-transparent`} 
                    placeholder="Tell us about your interest in Ocean Paradise..."
                  ></textarea>
                  {contactForm.errors.message && <p className="text-red-400 text-sm mt-1">{contactForm.errors.message}</p>}
                </div>
                <button 
                  type="submit" 
                  disabled={contactForm.isSubmitting}
                  className="w-full bg-gradient-luxury hover:shadow-xl text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {contactForm.isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}