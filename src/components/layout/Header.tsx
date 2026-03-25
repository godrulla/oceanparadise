'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { useLanguage } from '@/contexts/LanguageContext';

type TranslationObject = typeof import('@/lib/i18n/translations').translations.en;

const getNavigation = (t: TranslationObject) => [
  { name: t.nav.home, href: '/' },
  { name: t.nav.properties, href: '/properties' },
  { name: t.nav.masterplan, href: '/masterplan' },
  { name: t.nav.virtualTours, href: '/virtual-tours' },
  { name: t.nav.amenities, href: '/amenities' },
  { name: t.nav.location, href: '/location' },
  { name: t.nav.about, href: '/about' },
  { name: t.nav.contact, href: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const navigation = getNavigation(t);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 pt-[env(safe-area-inset-top)] ${
        isScrolled
          ? 'bg-white/95 dark:bg-midnight-100/95 backdrop-blur-md shadow-lg dark:shadow-midnight-300/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-fluid">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex-shrink-0"
          >
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 flex items-center justify-center">
                <Image
                  src="/images/logonbg.png"
                  alt="Ocean Paradise Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="hidden sm:block">
                <span className={`font-display font-bold text-lg ${
                  isScrolled ? 'text-ocean-900 dark:text-dark-ocean-800' : 'text-white'
                }`}>
                  Ocean Paradise
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link
                  href={item.href}
                  className={`font-medium nav-link-animate ${
                    isScrolled
                      ? 'text-gray-600 dark:text-dark-ocean-600 hover:text-ocean-600 dark:hover:text-ocean-400'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* CTA Button and Language Switcher */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Link href="/contact" className="btn-header-glass">
                {t.header.bookVisit}
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                isScrolled
                  ? 'text-gray-600 dark:text-dark-ocean-600 hover:bg-gray-100 dark:hover:bg-midnight-200'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white dark:bg-midnight-100 border-t border-gray-200 dark:border-midnight-300"
            >
              <div className="py-4 space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-2 text-gray-600 dark:text-dark-ocean-600 hover:text-ocean-600 dark:hover:text-ocean-400 hover:bg-gray-50 dark:hover:bg-midnight-200 rounded-lg transition-colors nav-link-animate"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="px-4 pt-4 space-y-4">
                  <div className="flex justify-center">
                    <LanguageSwitcher />
                  </div>
                  <Link href="/contact" className="w-full btn-primary block text-center">
                    {t.header.bookVisit}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}