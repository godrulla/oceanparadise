'use client';

import dynamic from 'next/dynamic';
import { Suspense, memo } from 'react';
import Image from 'next/image';
import HeroSection from "../components/sections/HeroSection";
import PropertyPreview from "../components/sections/PropertyPreview";
import Link from "next/link";
import { FaUmbrellaBeach, FaWater, FaFutbol, FaSpa, FaDumbbell, FaUtensils, FaChild, FaConciergeBell, FaShoppingBag, FaEnvelope, FaWhatsapp, FaPhone } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useContactForm } from '../hooks/useContactForm';
import { useLazySection } from '../hooks/useLazyLoad';

// Dynamic imports for heavy components
const MapComponent = dynamic(() => import('../components/ui/MapComponent').catch(() => {
  // Fallback component if import fails
  return { default: () => (
    <div className="w-full h-96 bg-gradient-to-br from-ocean-200 via-ocean-300 to-ocean-400 dark:from-midnight-200 dark:via-midnight-300 dark:to-midnight-400 rounded-lg flex items-center justify-center transition-colors duration-300">
      <div className="text-center text-white dark:text-dark-ocean-800">
        <div className="w-8 h-8 bg-coral-500 rounded-full shadow-lg animate-pulse flex items-center justify-center mx-auto mb-4">
          <div className="w-4 h-4 bg-white rounded-full"></div>
        </div>
        <div className="bg-white/95 dark:bg-midnight-100/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
          <h3 className="font-bold text-ocean-800 dark:text-dark-ocean-700 mb-2">Ocean Paradise</h3>
          <p className="text-sm text-gray-600 dark:text-dark-ocean-600 mb-2">Uvero Alto, Punta Cana</p>
          <div className="text-xs text-gray-500 dark:text-dark-ocean-500">
            18.832631°N, 68.6057665°W
          </div>
        </div>
      </div>
    </div>
  )}
}), {
  loading: () => <div className="w-full h-96 bg-ocean-100 dark:bg-midnight-200 animate-pulse rounded-lg transition-colors duration-300" />,
  ssr: false
});

export default function HomePage() {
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
      
      {/* About Section - SEO Optimized */}
      <section id="about" className="section-padding bg-white dark:bg-midnight-100 text-gray-800 dark:text-dark-ocean-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto container-fluid">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ocean-800 dark:text-dark-ocean-700">
                Where the Best Memories Begin
              </h2>
              <div className="space-y-4 text-lg text-warm-gray-700 dark:text-dark-ocean-600">
                <p>
                  Welcome to Ocean Paradise, a visionary community in <strong>Uvero Alto, Punta Cana</strong>, where 
                  luxury, nature, and innovation intertwine to offer you a life experience like no other. Here, 
                  every dawn over the ocean is a reminder that you deserve the best.
                </p>
                <p>
                  <strong>Ocean Paradise is not just a residence</strong> - it's a daily invitation to live 
                  immersed in natural beauty. The refined comfort and effortless rhythm of Caribbean coastal 
                  life create an experience where <em>intelligent design meets fluidity and aesthetics</em>, 
                  offering spectacular ocean, pool, and tropical garden views.
                </p>
                <p>
                  Our development features <strong>shaded pedestrian paths and recreation areas</strong>, 
                  thoughtfully planned common spaces for events and relaxation, and a <strong>secure, 
                  comfortable, and modern lifestyle</strong> that reflects the true essence of Caribbean luxury.
                </p>
                <p className="text-ocean-700 dark:text-dark-ocean-600 font-medium">
                  Pre-construction starting from $147,500 • Golf cart reception service • Premium arrival experience
                </p>
              </div>
              <div className="mt-8 space-x-4">
                <Link href="/properties" className="btn-primary">
                  Explore Properties
                </Link>
                <Link href="/investment" className="btn-secondary">
                  Investment Guide
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <Image
                src="/pooloceanview.jpg"
                alt="Ocean Paradise luxury beachfront condos pool and ocean view in Uvero Alto"
                width={600}
                height={400}
                className="rounded-lg shadow-xl w-full"
                priority
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location Section - SEO Optimized */}
      <section ref={locationSection.elementRef} id="location" className="section-padding bg-ocean-50 dark:bg-midnight-200 transition-colors duration-300">
        {locationSection.isIntersecting && (
          <div className="max-w-6xl mx-auto container-fluid">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-ocean-800 dark:text-dark-ocean-700">
                Prime Location in Uvero Alto Beach
              </h2>
              <p className="text-xl text-warm-gray-700 dark:text-dark-ocean-600 max-w-3xl mx-auto">
                Discover the perfect <strong>beachfront location in Punta Cana</strong>. Ocean Paradise is strategically 
                positioned in <strong>Uvero Alto</strong>, offering pristine beaches, crystal-clear waters, and easy access 
                to world-class amenities. Just 15 minutes from Punta Cana International Airport.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              >
                <h3 className="text-2xl font-serif font-bold mb-6 text-ocean-700 dark:text-dark-ocean-600">
                  Why Uvero Alto?
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-ocean-600 mr-3">•</span>
                    <div>
                      <strong>Pristine Beaches:</strong> Miles of untouched white sand beaches, 
                      perfect for <em>playa privada</em> experiences
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-ocean-600 mr-3">•</span>
                    <div>
                      <strong>Exclusive Location:</strong> Away from crowds, surrounded by luxury resorts 
                      and championship golf courses
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-ocean-600 mr-3">•</span>
                    <div>
                      <strong>Investment Growth:</strong> Rapidly developing area with strong appreciation 
                      potential for <em>bienes raíces</em>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-ocean-600 mr-3">•</span>
                    <div>
                      <strong>Accessibility:</strong> 15 minutes to airport, 30 minutes to downtown Punta Cana
                    </div>
                  </li>
                </ul>
                <div className="mt-8">
                  <Link href="/location" className="btn-primary">
                    Explore the Area
                  </Link>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                className="h-96 rounded-lg overflow-hidden shadow-xl"
              >
                <Suspense fallback={<div className="w-full h-full bg-ocean-100 animate-pulse" />}>
                  <MapComponent height="h-full" interactive={true} />
                </Suspense>
              </motion.div>
            </div>
          </div>
        )}
      </section>

      {/* Amenities Section - SEO Optimized */}
      <section ref={amenitiesSection.elementRef} id="amenities" className="section-padding bg-white dark:bg-midnight-100 transition-colors duration-300">
        {amenitiesSection.isIntersecting && (
          <div className="max-w-6xl mx-auto container-fluid">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-ocean-800 dark:text-dark-ocean-700">
                World-Class Resort Amenities
              </h2>
              <p className="text-xl text-warm-gray-700 dark:text-dark-ocean-600 max-w-3xl mx-auto">
                From the moment you arrive, owners and guests are welcomed in our <strong>elegant lobby</strong> 
                and transported by <strong>golf cart directly to your unit</strong> - a comfortable, personalized 
                experience full of Caribbean charm. Every amenity is designed to enhance your exclusive lifestyle.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {[
                { icon: FaUmbrellaBeach, name: "Private Beach Club", description: "Direct ocean access" },
                { icon: FaWater, name: "Infinity Pools", description: "Ocean-facing pools" },
                { icon: FaConciergeBell, name: "Golf Cart Service", description: "Direct to unit transport" },
                { icon: FaSpa, name: "Modern Gym & Spa", description: "Professional equipment" },
                { icon: FaDumbbell, name: "Rooftop Amenities", description: "Bar lounge & rest areas" },
                { icon: FaUtensils, name: "Commercial Complex", description: "Restaurants & boutiques" },
                { icon: FaChild, name: "Kids Club", description: "Within complex recreation" },
                { icon: FaShoppingBag, name: "Supermarket", description: "On-site convenience" },
              ].map((amenity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="bg-ocean-50 dark:bg-midnight-200 p-6 rounded-lg text-center hover:shadow-lg dark:hover:shadow-midnight-400/20 transition-all duration-300"
                >
                  <amenity.icon className="text-4xl text-ocean-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-1 dark:text-dark-ocean-700">{amenity.name}</h3>
                  <p className="text-sm text-warm-gray-600 dark:text-dark-ocean-500 italic">{amenity.description}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
              className="text-center mt-12"
            >
              <Link href="/amenities" className="btn-primary">
                Discover All Amenities
              </Link>
            </motion.div>
          </div>
        )}
      </section>

      {/* Contact Section - Local SEO Optimized */}
      <section id="contact" className="section-padding bg-ocean-800 dark:bg-midnight-50 text-white dark:text-dark-ocean-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 dark:text-dark-ocean-700">
              Reserve Your Paradise Now
            </h2>
            <p className="text-xl text-ocean-100 dark:text-dark-ocean-600 max-w-3xl mx-auto">
              Experience the <strong>premium arrival service</strong> at Ocean Paradise - from our elegant, 
              climatized lobby to <strong>golf cart transportation directly to your unit</strong>. 
              Discover a comfortable, personalized experience full of Caribbean charm in <strong>Uvero Alto, Punta Cana</strong>.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h3 className="text-2xl font-serif font-bold mb-6 dark:text-dark-ocean-700">Get in Touch</h3>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name / Su Nombre"
                    value={contactForm.data.name}
                    onChange={(e) => contactForm.updateField('name', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 dark:bg-midnight-300/20 border border-white/30 dark:border-midnight-400 rounded-lg placeholder-ocean-200 dark:placeholder-dark-ocean-500 text-white dark:text-dark-ocean-800 focus:outline-none focus:border-ocean-400 dark:focus:border-ocean-500 transition-colors duration-300"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address / Correo Electrónico"
                    value={contactForm.data.email}
                    onChange={(e) => contactForm.updateField('email', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 dark:bg-midnight-300/20 border border-white/30 dark:border-midnight-400 rounded-lg placeholder-ocean-200 dark:placeholder-dark-ocean-500 text-white dark:text-dark-ocean-800 focus:outline-none focus:border-ocean-400 dark:focus:border-ocean-500 transition-colors duration-300"
                    required
                  />
                </div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number / Teléfono"
                  value={contactForm.data.phone}
                  onChange={(e) => contactForm.updateField('phone', e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg placeholder-ocean-200 text-white focus:outline-none focus:border-ocean-400"
                />
                <textarea
                  name="message"
                  placeholder="Your Message / Su Mensaje"
                  value={contactForm.data.message}
                  onChange={(e) => contactForm.updateField('message', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg placeholder-ocean-200 text-white focus:outline-none focus:border-ocean-400"
                />
                <button
                  type="submit"
                  disabled={contactForm.isSubmitting}
                  className="w-full btn-hero-primary disabled:opacity-50 dark:bg-ocean-600 dark:hover:bg-ocean-700 transition-colors duration-300"
                >
                  {contactForm.isSubmitting ? 'Sending...' : 'Send Message / Enviar Mensaje'}
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-serif font-bold mb-4 dark:text-dark-ocean-700">Sales Office Location</h3>
                <address className="not-italic space-y-2 text-ocean-100 dark:text-dark-ocean-600">
                  <p className="font-semibold">Ocean Paradise Sales Center</p>
                  <p>Uvero Alto Beach, Punta Cana</p>
                  <p>La Altagracia 23000</p>
                  <p>Dominican Republic / República Dominicana</p>
                </address>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold mb-4 dark:text-dark-ocean-700">Contact Methods</h4>
                <a href="tel:+18098600000" className="flex items-center space-x-3 text-ocean-100 dark:text-dark-ocean-600 hover:text-white dark:hover:text-dark-ocean-700 transition-colors">
                  <FaPhone className="text-xl" />
                  <span>DR: +1 (809) 860-0000</span>
                </a>
                <a href="tel:+17867865352" className="flex items-center space-x-3 text-ocean-100 dark:text-dark-ocean-600 hover:text-white dark:hover:text-dark-ocean-700 transition-colors">
                  <FaPhone className="text-xl" />
                  <span>US: +1 (786) 786-5352</span>
                </a>
                <a href="https://wa.me/18098600000" className="flex items-center space-x-3 text-ocean-100 dark:text-dark-ocean-600 hover:text-white dark:hover:text-dark-ocean-700 transition-colors">
                  <FaWhatsapp className="text-xl" />
                  <span>WhatsApp: +1 (809) 860-0000</span>
                </a>
                <a href="mailto:sales@oceanparadiserd.com" className="flex items-center space-x-3 text-ocean-100 dark:text-dark-ocean-600 hover:text-white dark:hover:text-dark-ocean-700 transition-colors">
                  <FaEnvelope className="text-xl" />
                  <span>sales@oceanparadiserd.com</span>
                </a>
              </div>

              <div className="bg-white/10 dark:bg-midnight-300/20 p-6 rounded-lg backdrop-blur-sm transition-colors duration-300">
                <h4 className="text-xl font-semibold mb-3 dark:text-dark-ocean-700">Office Hours / Horario</h4>
                <div className="space-y-1 text-ocean-100 dark:text-dark-ocean-600">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 5:00 PM</p>
                  <p>Sunday: By Appointment / Con Cita</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}