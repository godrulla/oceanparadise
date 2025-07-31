'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaHome, FaBuilding, FaMapMarkerAlt, FaEnvelope, FaChartLine, FaMap } from 'react-icons/fa';
import { HiOutlineInformationCircle, HiOutlineStar } from 'react-icons/hi';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', icon: FaHome },
    { name: 'About', href: '/#about', icon: HiOutlineInformationCircle },
    { name: 'Properties', href: '/properties', icon: FaBuilding },
    { name: 'Masterplan', href: '/masterplan', icon: FaMap },
    { name: 'Amenities', href: '/#amenities', icon: HiOutlineStar },
    { name: 'Investment', href: '/investment', icon: FaChartLine },
    { name: 'Location', href: '/#location', icon: FaMapMarkerAlt },
    { name: 'Contact', href: '/#contact', icon: FaEnvelope },
  ];

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isOpen && !target.closest('nav')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const isActiveLink = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href.split('#')[0]);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-ocean-900 shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-white text-2xl font-bold font-display">
                Ocean Paradise
              </div>
              <div className="hidden sm:block w-2 h-2 bg-coral-400 rounded-full animate-pulse"></div>
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Link
                  href={link.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 ${
                    isActiveLink(link.href)
                      ? 'text-coral-400'
                      : 'text-white hover:text-coral-400'
                  }`}
                >
                  {link.name}
                  {isActiveLink(link.href) && (
                    <motion.div
                      layoutId="navbar-active-tab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-coral-400"
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                href="/#contact" 
                className="px-6 py-2 bg-gradient-to-r from-coral-500 to-coral-600 text-white font-semibold rounded-full hover:from-coral-600 hover:to-coral-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>

          {/* Tablet Menu (hidden on mobile and desktop) */}
          <div className="hidden md:flex lg:hidden items-center space-x-4">
            {navLinks.slice(0, 4).map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-2 py-1 text-sm font-medium transition-colors duration-300 ${
                  isActiveLink(link.href)
                    ? 'text-coral-400'
                    : 'text-white hover:text-coral-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button 
              onClick={toggleMenu} 
              className="text-white focus:outline-none ml-2"
            >
              <FaBars className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:lg:hidden flex items-center">
            <motion.button 
              onClick={toggleMenu} 
              className="text-white focus:outline-none p-2 rounded-lg hover:bg-ocean-700 transition-colors duration-200"
              whileTap={{ scale: 0.95 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isOpen ? 'close' : 'open'}
                  initial={{ rotate: 0 }}
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  exit={{ rotate: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 z-50 w-80 h-full bg-gradient-to-b from-ocean-900 to-ocean-800 shadow-2xl lg:hidden"
            >
              <div className="p-6">
                {/* Close button */}
                <div className="flex justify-between items-center mb-8">
                  <div className="text-white text-xl font-bold">Menu</div>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="text-white p-2 hover:bg-ocean-700 rounded-lg transition-colors"
                  >
                    <FaTimes className="h-5 w-5" />
                  </button>
                </div>

                {/* Navigation Links */}
                <div className="space-y-2">
                  {navLinks.map((link, index) => {
                    const Icon = link.icon;
                    return (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          href={link.href}
                          className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                            isActiveLink(link.href)
                              ? 'bg-coral-500 text-white shadow-lg'
                              : 'text-white hover:bg-ocean-700 hover:text-coral-400'
                          }`}
                          onClick={() => setIsOpen(false)}
                        >
                          <Icon className="h-5 w-5" />
                          <span>{link.name}</span>
                          {isActiveLink(link.href) && (
                            <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Contact CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="mt-8 pt-6 border-t border-ocean-700"
                >
                  <Link 
                    href="/#contact" 
                    className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-coral-500 to-coral-600 text-white font-semibold rounded-lg hover:from-coral-600 hover:to-coral-700 transition-all duration-300 shadow-lg"
                    onClick={() => setIsOpen(false)}
                  >
                    <FaEnvelope className="h-4 w-4" />
                    <span>Get In Touch</span>
                  </Link>
                </motion.div>

                {/* Contact Info */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-6 text-center text-gray-300 text-sm"
                >
                  <p>Luxury Beachfront Living</p>
                  <p className="text-coral-400 font-medium">Punta Cana, Dominican Republic</p>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}