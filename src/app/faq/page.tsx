'use client';

import { Metadata } from 'next';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function FAQItem({ question, answer, isOpen, onToggle, index }: FAQItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white dark:bg-midnight-100 rounded-lg shadow-lg overflow-hidden border border-ocean-100 dark:border-midnight-300 transition-colors duration-300"
    >
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-ocean-50 dark:hover:bg-midnight-200 transition-colors duration-300"
        aria-expanded={isOpen}
      >
        <h3 className="text-lg font-semibold text-ocean-800 dark:text-dark-ocean-700 pr-4">
          {question}
        </h3>
        <div className="flex-shrink-0">
          {isOpen ? (
            <FaChevronUp className="text-ocean-600 dark:text-dark-ocean-600" />
          ) : (
            <FaChevronDown className="text-ocean-600 dark:text-dark-ocean-600" />
          )}
        </div>
      </button>
      
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-4">
          <p className="text-gray-700 dark:text-dark-ocean-600 leading-relaxed">
            {answer}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FAQPage() {
  const { t } = useLanguage();
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const toggleAll = () => {
    if (openItems.size === t.faq.questions.length) {
      setOpenItems(new Set());
    } else {
      setOpenItems(new Set(t.faq.questions.map((_, index) => index.toString())));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ocean-50 to-silver-50 dark:from-midnight-200 dark:to-midnight-100 transition-colors duration-300">
      {/* Spacer for fixed header */}
      <div className="h-16 lg:h-20"></div>
      
      {/* Header */}
      <section className="bg-gradient-to-br from-ocean-900 to-ocean-700 dark:from-midnight-50 dark:to-midnight-100 text-white dark:text-dark-ocean-800 py-16 transition-colors duration-300">
        <div className="max-w-4xl mx-auto container-fluid">
          <Link 
            href="/" 
            className="inline-flex items-center text-white/80 dark:text-dark-ocean-500 hover:text-white dark:hover:text-dark-ocean-700 transition-colors mb-6"
          >
            <FaArrowLeft className="mr-2" />
            {t.nav.home}
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 dark:text-dark-ocean-700">
              {t.faq.title}
            </h1>
            <p className="text-xl text-ocean-100 dark:text-dark-ocean-600 max-w-3xl mx-auto leading-relaxed">
              {t.faq.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 flex justify-between items-center"
          >
            <div>
              <h2 className="text-2xl font-serif font-bold text-ocean-800 dark:text-dark-ocean-700 mb-2">
                {t.faq.guide.title}
              </h2>
              <p className="text-gray-600 dark:text-dark-ocean-500">
                {t.faq.questions.length} {t.faq.guide.description}
              </p>
            </div>
            <button
              onClick={toggleAll}
              className="px-4 py-2 bg-ocean-600 hover:bg-ocean-700 dark:bg-ocean-500 dark:hover:bg-ocean-600 text-white rounded-lg transition-colors duration-300 text-sm font-medium"
            >
              {openItems.size === t.faq.questions.length ? t.faq.guide.collapseAll : t.faq.guide.expandAll}
            </button>
          </motion.div>

          <div className="space-y-4">
            {t.faq.questions.map((faq, index) => (
              <FAQItem
                key={faq.id}
                question={faq.q}
                answer={faq.a}
                isOpen={openItems.has(index.toString())}
                onToggle={() => toggleItem(index.toString())}
                index={index}
              />
            ))}
          </div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 bg-gradient-to-br from-ocean-800 to-ocean-900 dark:from-midnight-100 dark:to-midnight-200 rounded-xl p-8 text-center text-white dark:text-dark-ocean-800 transition-colors duration-300"
          >
            <h2 className="text-2xl font-serif font-bold mb-4 dark:text-dark-ocean-700">
              {t.faq.cta.title}
            </h2>
            <p className="text-ocean-100 dark:text-dark-ocean-600 mb-6 max-w-2xl mx-auto">
              {t.faq.cta.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-hero-primary dark:bg-ocean-600 dark:hover:bg-ocean-700"
              >
                {t.faq.cta.contact}
              </Link>
              <Link
                href="/properties"
                className="btn-secondary dark:border-ocean-500 dark:text-ocean-600 dark:hover:bg-ocean-50"
              >
                {t.faq.cta.browse}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": t.faq.questions.map((faq) => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
              }
            }))
          })
        }}
      />
    </div>
  );
}