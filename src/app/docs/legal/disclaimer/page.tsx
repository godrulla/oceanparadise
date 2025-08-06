'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

export default function DisclaimerPage() {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-white">
      {/* Spacer for fixed header */}
      <div className="h-16 lg:h-20"></div>
      
      {/* Header */}
      <section className="bg-gradient-to-br from-ocean-900 to-ocean-700 text-white py-16">
        <div className="max-w-4xl mx-auto container-fluid">
          <Link 
            href="/" 
            className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-6"
          >
            <FaArrowLeft className="mr-2" />
            {t.legal.backToHome}
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              {t.legal.disclaimer.title}
            </h1>
            <p className="text-xl text-ocean-100">
              {t.legal.disclaimer.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="prose prose-lg max-w-none"
          >
            <div className="text-gray-700 leading-relaxed space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">
                  {t.legal.disclaimer.content.section1.title}
                </h2>
                <p className="text-lg">
                  {t.legal.disclaimer.content.section1.text}
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">
                  {t.legal.disclaimer.content.section2.title}
                </h2>
                <p className="text-lg">
                  {t.legal.disclaimer.content.section2.text}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">
                  {t.legal.disclaimer.content.section3.title}
                </h2>
                <p className="text-lg">
                  {t.legal.disclaimer.content.section3.text}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">
                  {t.legal.disclaimer.content.section4.title}
                </h2>
                <p className="text-lg">
                  {t.legal.disclaimer.content.section4.text}
                </p>
              </div>

              {/* Investment Disclaimer */}
              <div className="bg-red-50 border-l-4 border-red-400 p-6 my-8">
                <p className="font-semibold text-red-800 mb-2">{t.legal.disclaimer.content.section5.title}</p>
                <p className="text-red-700 mb-4">
                  {t.legal.disclaimer.content.section5.text}
                </p>
                <ul className="list-disc pl-6 text-red-700 space-y-1">
                  <li>{t.legal.disclaimer.content.section5.list.item1}</li>
                  <li>{t.legal.disclaimer.content.section5.list.item2}</li>
                  <li>{t.legal.disclaimer.content.section5.list.item3}</li>
                  <li>{t.legal.disclaimer.content.section5.list.item4}</li>
                </ul>
              </div>

              {/* Construction Disclaimer */}
              <div>
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">{t.legal.disclaimer.content.section6.title}</h2>
                <p className="mb-4">
                  {t.legal.disclaimer.content.section6.text1}
                </p>
                <p className="mb-6">
                  {t.legal.disclaimer.content.section6.text2}
                </p>
              </div>

              {/* Professional Disclaimer */}
              <div>
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">{t.legal.disclaimer.content.section7.title}</h2>
                <p className="mb-4">
                  {t.legal.disclaimer.content.section7.text1}
                </p>
                <p className="mb-6">
                  {t.legal.disclaimer.content.section7.text2}
                </p>
              </div>

              {/* External Links Disclaimer */}
              <div>
                <h2 className="text-2xl font-serif font-bold text-ocean-800 mb-4">{t.legal.disclaimer.content.section8.title}</h2>
                <p className="mb-4">
                  {t.legal.disclaimer.content.section8.text1}
                </p>
                <p className="mb-6">
                  {t.legal.disclaimer.content.section8.text2}
                </p>
              </div>

              {/* Contact Information */}
              <div className="bg-ocean-50 p-6 rounded-lg mt-8">
                <h3 className="text-xl font-serif font-bold text-ocean-800 mb-4">{t.legal.disclaimer.contact.title}</h3>
                <p className="mb-4">{t.legal.disclaimer.contact.text}</p>
                <p className="font-semibold text-ocean-800">{t.legal.disclaimer.contact.company}</p>
                <p className="text-ocean-700">{t.legal.disclaimer.contact.email}</p>
                <p className="text-ocean-700">{t.legal.disclaimer.contact.phone}</p>
                <p className="text-ocean-700">{t.legal.disclaimer.contact.address}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}