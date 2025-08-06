'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

export default function PrivacyPolicyPage() {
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
              {t.legal.privacy.title}
            </h1>
            <p className="text-xl text-ocean-100">
              {t.legal.privacy.subtitle}
            </p>
            <p className="text-sm text-ocean-200 mt-2">
              {t.legal.privacy.lastUpdated}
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
            <div className="text-gray-700 leading-relaxed">
              <p className="text-lg mb-6">
                {t.legal.privacy.content.intro.text1}
              </p>
              
              <p className="mb-8">
                {t.legal.privacy.content.intro.text2}
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">{t.legal.privacy.content.section1.title}</h2>
              <p className="mb-4">
                {t.legal.privacy.content.section1.text}
              </p>

              <h3 className="text-xl font-serif font-semibold text-ocean-700 mt-8 mb-4">{t.legal.privacy.content.section1.personalData.title}</h3>
              <p className="mb-6">
                {t.legal.privacy.content.section1.personalData.text}
              </p>

              <h3 className="text-xl font-serif font-semibold text-ocean-700 mt-8 mb-4">{t.legal.privacy.content.section1.derivativeData.title}</h3>
              <p className="mb-6">
                {t.legal.privacy.content.section1.derivativeData.text}
              </p>

              <h3 className="text-xl font-serif font-semibold text-ocean-700 mt-8 mb-4">{t.legal.privacy.content.section1.financialData.title}</h3>
              <p className="mb-6">
                {t.legal.privacy.content.section1.financialData.text}
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">{t.legal.privacy.content.section2.title}</h2>
              <p className="mb-4">
                {t.legal.privacy.content.section2.text}
              </p>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                {t.legal.privacy.content.section2.list.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">{t.legal.privacy.content.section3.title}</h2>
              <p className="mb-4">
                {t.legal.privacy.content.section3.text}
              </p>

              <h3 className="text-xl font-serif font-semibold text-ocean-700 mt-8 mb-4">{t.legal.privacy.content.section3.byLaw.title}</h3>
              <p className="mb-6">
                {t.legal.privacy.content.section3.byLaw.text}
              </p>

              <h3 className="text-xl font-serif font-semibold text-ocean-700 mt-8 mb-4">{t.legal.privacy.content.section3.thirdParty.title}</h3>
              <p className="mb-6">
                {t.legal.privacy.content.section3.thirdParty.text}
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">{t.legal.privacy.content.section4.title}</h2>
              <p className="mb-6">
                {t.legal.privacy.content.section4.text}
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">{t.legal.privacy.content.section5.title}</h2>
              <p className="mb-6">
                {t.legal.privacy.content.section5.text}
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">{t.legal.privacy.content.section6.title}</h2>
              <p className="mb-6">
                {t.legal.privacy.content.section6.text}
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">{t.legal.privacy.content.section7.title}</h2>
              <p className="mb-4">
                {t.legal.privacy.content.section7.text}
              </p>
              <div className="bg-ocean-50 p-6 rounded-lg">
                <p className="font-semibold text-ocean-800">{t.legal.privacy.contact.company}</p>
                <p className="text-ocean-700">{t.legal.privacy.contact.email}</p>
                <p className="text-ocean-700">{t.legal.privacy.contact.phone}</p>
                <p className="text-ocean-700">{t.legal.privacy.contact.address}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}