'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

interface HeroSectionProps {
  posterSrc?: string;
}

export default function HeroSection({ 
  posterSrc = '/hero-poster.jpg'
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section 
      id="hero-section" 
      className="relative h-screen flex items-center justify-center overflow-hidden"
      role="banner"
      aria-label="Ocean Paradise Hero Section"
    >
      {/* Hero Video Background - Always visible */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSrc}
          className="absolute inset-0 w-full h-full object-cover"
          src={isMobile ? "/hero-optimized-720p.mp4" : "/hero-optimized-1080p.mp4"}
        >
          Your browser does not support the video tag.
        </video>
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container-fluid text-center text-white max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        >
          {/* Pre-construction Badge - Hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="hidden md:inline-flex items-center px-4 py-2 md:px-6 md:py-3 bg-white/10 backdrop-blur-sm rounded-full text-xs md:text-sm font-medium mb-6 md:mb-8 border border-white/20"
          >
            <span className="w-2 h-2 bg-coral-400 rounded-full mr-3 animate-pulse" aria-hidden="true"></span>
            {t.hero.badge}
          </motion.div>

          {/* Main Heading - Significantly Bigger */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold mb-4 md:mb-6 leading-tight"
          >
            {t.hero.title}
          </motion.h1>

          {/* Subtitle - SEO Optimized */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-8 md:mb-12 font-light leading-relaxed max-w-4xl mx-auto px-4"
          >
            {t.hero.subtitle}
            <span className="block mt-2">{t.hero.tagline}</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <Link 
              href="/properties" 
              className="btn-hero-primary"
              aria-label="Explore available properties"
            >
              {t.hero.cta.exploreProperties}
            </Link>
            <Link 
              href="/investment" 
              className="btn-hero-secondary"
              aria-label="View investment guide and ROI calculator"
            >
              {t.hero.cta.investmentGuide}
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.6, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/20"
          >
            <div className="text-center">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-silver-400 mb-2">468</div>
              <div className="text-white/80 text-xs sm:text-sm uppercase tracking-wide">{t.hero.stats.units}</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-silver-400 mb-2">10</div>
              <div className="text-white/80 text-xs sm:text-sm uppercase tracking-wide">{t.hero.stats.buildings}</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-silver-400 mb-2">2028</div>
              <div className="text-white/80 text-xs sm:text-sm uppercase tracking-wide">{t.hero.stats.delivery}</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        role="button"
        aria-label="Scroll to explore more content"
      >
        <div className="flex flex-col items-center text-white/70">
          <span className="text-xs sm:text-sm mb-2 uppercase tracking-wide">{t.hero.scroll}</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center cursor-pointer"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <motion.div
              animate={{ y: [2, 18, 2] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}