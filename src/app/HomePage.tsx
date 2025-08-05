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
import { useLanguage } from '@/contexts/LanguageContext';

// Dynamic imports for heavy components
const MapComponent = dynamic(() => import('../components/ui/MapComponent').catch(() => {
  // Fallback component if import fails
  return { default: () => (
    <div className="w-full h-96 bg-gradient-to-br from-ocean-200 via-ocean-300 to-ocean-400 dark:from-midnight-200 dark:via-midnight-300 dark:to-midnight-400 rounded-lg flex items-center justify-center transition-colors duration-300">
      <div className="text-center text-white dark:text-dark-ocean-800">
        <div className="w-8 h-8 bg-coral-500 rounded-full shadow-lg animate-pulse flex items-center justify-center mx-auto mb-4">
          <div className="w-4 h-4 bg-white rounded-full"></div>
        </div>
        <div className="bg-white/95 dark:bg-midnight-100/95 backdrop-blur-sm rounded-md p-4 shadow-lg">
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
  const { t, language } = useLanguage();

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
              <h1 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-ocean-800 dark:text-dark-ocean-700">
                {t.about.title}
              </h1>
              <div className="space-y-4 text-lg text-warm-gray-700 dark:text-dark-ocean-600">
                <p className="font-semibold text-xl">
                  {t.about.intro}
                </p>
                <p>
                  {t.about.subtitle1}
                </p>
                <p>
                  {t.about.subtitle2} {t.about.features.design}, {t.about.features.views}.
                </p>
                <p>
                  {language === 'en' ? (
                    <>Our development features <strong>{t.about.features.paths}</strong>, thoughtfully planned common spaces for events and relaxation, and a <strong>{t.about.features.lifestyle}</strong> that reflects the true essence of Caribbean luxury.</>
                  ) : (
                    <>Nuestro desarrollo cuenta con <strong>{t.about.features.paths}</strong>, espacios comunes cuidadosamente planificados para eventos y relajación, y un <strong>{t.about.features.lifestyle}</strong> que refleja la verdadera esencia del lujo caribeño.</>
                  )}
                </p>
                <p className="text-ocean-700 dark:text-dark-ocean-600 font-medium">
                  {t.about.pricing}
                </p>
              </div>
              <div className="mt-8 space-x-4">
                <Link href="/properties" className="btn-primary">
                  {t.about.cta.properties}
                </Link>
                <Link href="/investment" className="btn-secondary">
                  {t.about.cta.investment}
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
                alt={language === 'en' 
                  ? "Ocean Paradise Uvero Alto Condominios frente al mar - Pool and ocean view" 
                  : "Ocean Paradise Uvero Alto Condominios frente al mar - Vista piscina y océano"}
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
                {t.location.title}
              </h2>
              <p className="text-xl text-warm-gray-700 dark:text-dark-ocean-600 max-w-3xl mx-auto">
                {t.location.subtitle} <strong>{t.location.distance}</strong>
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              >
                <h3 className="text-2xl font-serif font-bold mb-6 text-ocean-700 dark:text-dark-ocean-600">
                  {t.location.whyUvero}
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-ocean-600 mr-3">•</span>
                    <div>
                      <strong>{t.location.benefits.beaches.title}:</strong> {t.location.benefits.beaches.desc}
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-ocean-600 mr-3">•</span>
                    <div>
                      <strong>{t.location.benefits.location.title}:</strong> {t.location.benefits.location.desc}
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-ocean-600 mr-3">•</span>
                    <div>
                      <strong>{t.location.benefits.growth.title}:</strong> {t.location.benefits.growth.desc}
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-ocean-600 mr-3">•</span>
                    <div>
                      <strong>{t.location.benefits.access.title}:</strong> {t.location.benefits.access.desc}
                    </div>
                  </li>
                </ul>
                <div className="mt-8">
                  <Link href="/location" className="btn-primary">
                    {t.location.cta}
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
                {t.amenities.title}
              </h2>
              <p className="text-xl text-warm-gray-700 dark:text-dark-ocean-600 max-w-3xl mx-auto">
                {t.amenities.subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {[
                { icon: FaUmbrellaBeach, name: t.amenities.items.beach.name, description: t.amenities.items.beach.desc },
                { icon: FaWater, name: t.amenities.items.pools.name, description: t.amenities.items.pools.desc },
                { icon: FaConciergeBell, name: t.amenities.items.golfCart.name, description: t.amenities.items.golfCart.desc },
                { icon: FaSpa, name: t.amenities.items.spa.name, description: t.amenities.items.spa.desc },
                { icon: FaDumbbell, name: t.amenities.items.rooftop.name, description: t.amenities.items.rooftop.desc },
                { icon: FaUtensils, name: t.amenities.items.commercial.name, description: t.amenities.items.commercial.desc },
                { icon: FaChild, name: t.amenities.items.kids.name, description: t.amenities.items.kids.desc },
                { icon: FaShoppingBag, name: t.amenities.items.market.name, description: t.amenities.items.market.desc },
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
                {t.amenities.cta}
              </Link>
            </motion.div>
          </div>
        )}
      </section>

      {/* FAQ Section - SEO Optimized */}
      <section id="faq" className="section-padding bg-white dark:bg-midnight-100 transition-colors duration-300">
        <div className="max-w-6xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-ocean-800 dark:text-dark-ocean-700">
              {t.faq.title}
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {/* FAQ Item 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-ocean-50 dark:bg-midnight-200 rounded-lg p-6 shadow-md"
            >
              <h3 className="text-xl font-semibold mb-3 text-ocean-800 dark:text-dark-ocean-700">
                {t.faq.questions.howToBuy.q}
              </h3>
              <p className="text-warm-gray-700 dark:text-dark-ocean-600 leading-relaxed">
                {t.faq.questions.howToBuy.a}
              </p>
            </motion.div>

            {/* FAQ Item 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-ocean-50 dark:bg-midnight-200 rounded-lg p-6 shadow-md"
            >
              <h3 className="text-xl font-semibold mb-3 text-ocean-800 dark:text-dark-ocean-700">
                {t.faq.questions.isSafe.q}
              </h3>
              <p className="text-warm-gray-700 dark:text-dark-ocean-600 leading-relaxed">
                {t.faq.questions.isSafe.a}
              </p>
            </motion.div>

            {/* FAQ Item 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-ocean-50 dark:bg-midnight-200 rounded-lg p-6 shadow-md"
            >
              <h3 className="text-xl font-semibold mb-3 text-ocean-800 dark:text-dark-ocean-700">
                {t.faq.questions.bestInvestment.q}
              </h3>
              <p className="text-warm-gray-700 dark:text-dark-ocean-600 leading-relaxed">
                {t.faq.questions.bestInvestment.a}
              </p>
            </motion.div>
          </div>
        </div>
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
              {t.contact.title}
            </h2>
            <p className="text-xl text-ocean-100 dark:text-dark-ocean-600 max-w-3xl mx-auto">
              {t.contact.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h3 className="text-2xl font-serif font-bold mb-6 dark:text-dark-ocean-700">{t.contact.form.title}</h3>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="name"
                    placeholder={t.contact.form.name}
                    value={contactForm.data.name}
                    onChange={(e) => contactForm.updateField('name', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 dark:bg-midnight-300/20 border border-white/30 dark:border-midnight-400 rounded-lg placeholder-ocean-200 dark:placeholder-dark-ocean-500 text-white dark:text-dark-ocean-800 focus:outline-none focus:border-ocean-400 dark:focus:border-ocean-500 transition-colors duration-300"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder={t.contact.form.email}
                    value={contactForm.data.email}
                    onChange={(e) => contactForm.updateField('email', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 dark:bg-midnight-300/20 border border-white/30 dark:border-midnight-400 rounded-lg placeholder-ocean-200 dark:placeholder-dark-ocean-500 text-white dark:text-dark-ocean-800 focus:outline-none focus:border-ocean-400 dark:focus:border-ocean-500 transition-colors duration-300"
                    required
                  />
                </div>
                <input
                  type="tel"
                  name="phone"
                  placeholder={t.contact.form.phone}
                  value={contactForm.data.phone}
                  onChange={(e) => contactForm.updateField('phone', e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg placeholder-ocean-200 text-white focus:outline-none focus:border-ocean-400"
                />
                <textarea
                  name="message"
                  placeholder={t.contact.form.message}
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
                  {contactForm.isSubmitting ? t.contact.form.sending : t.contact.form.send}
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
                <h3 className="text-2xl font-serif font-bold mb-4 dark:text-dark-ocean-700">{t.contact.office.title}</h3>
                <address className="not-italic space-y-2 text-ocean-100 dark:text-dark-ocean-600">
                  <p className="font-semibold">{t.contact.office.name}</p>
                  {t.contact.office.address.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </address>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold mb-4 dark:text-dark-ocean-700">{t.contact.methods.title}</h4>
                <a href="tel:+18098600000" className="flex items-center space-x-3 text-ocean-100 dark:text-dark-ocean-600 hover:text-white dark:hover:text-dark-ocean-700 transition-colors">
                  <FaPhone className="text-xl" />
                  <span>{t.contact.methods.dr}: +1 (809) 860-0000</span>
                </a>
                <a href="tel:+17867865352" className="flex items-center space-x-3 text-ocean-100 dark:text-dark-ocean-600 hover:text-white dark:hover:text-dark-ocean-700 transition-colors">
                  <FaPhone className="text-xl" />
                  <span>{t.contact.methods.us}: +1 (786) 786-5352</span>
                </a>
                <a href="https://wa.me/18098600000" className="flex items-center space-x-3 text-ocean-100 dark:text-dark-ocean-600 hover:text-white dark:hover:text-dark-ocean-700 transition-colors">
                  <FaWhatsapp className="text-xl" />
                  <span>{t.contact.methods.whatsapp}: +1 (809) 860-0000</span>
                </a>
                <a href="mailto:sales@oceanparadiserd.com" className="flex items-center space-x-3 text-ocean-100 dark:text-dark-ocean-600 hover:text-white dark:hover:text-dark-ocean-700 transition-colors">
                  <FaEnvelope className="text-xl" />
                  <span>{t.contact.methods.email}</span>
                </a>
              </div>

              <div className="bg-white/10 dark:bg-midnight-300/20 p-6 rounded-lg backdrop-blur-sm transition-colors duration-300">
                <h4 className="text-xl font-semibold mb-3 dark:text-dark-ocean-700">{t.contact.hours.title}</h4>
                <div className="space-y-1 text-ocean-100 dark:text-dark-ocean-600">
                  <p>{t.contact.hours.weekdays}</p>
                  <p>{t.contact.hours.saturday}</p>
                  <p>{t.contact.hours.sunday}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}