'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface HeroSectionProps {
  posterSrc?: string;
}

export default function HeroSection({ 
  posterSrc = '/newhero-poster.jpg'
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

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
          preload="auto"
          poster={posterSrc}
          className="absolute inset-0 w-full h-full object-cover"
        >
          {/* Responsive video sources - optimized versions */}
          <source 
            src="/hero-720p-optimized.mp4" 
            type="video/mp4" 
            media="(max-width: 768px)" 
          />
          <source 
            src="/hero-1080p-optimized.mp4" 
            type="video/mp4" 
            media="(min-width: 769px)" 
          />
          {/* Fallback for older browsers */}
          <source src="/hero-1080p-optimized.mp4" type="video/mp4" />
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
            Pre-Construction Investment Opportunity
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: "easeOut" }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold mb-4 md:mb-6 leading-tight"
          >
            Ocean Paradise
            <span className="block text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-silver-300 mt-1 md:mt-2">
              Beach Condos
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-8 md:mb-12 font-light leading-relaxed max-w-3xl mx-auto px-4"
          >
            Luxury beachfront living in the heart of Punta Cana
            <span className="block mt-2">468 exclusive units • Multiple investment opportunities</span>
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
              Explore Properties
            </Link>
            <Link 
              href="/investment" 
              className="btn-hero-secondary"
              aria-label="View investment guide and ROI calculator"
            >
              Investment Guide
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
              <div className="text-white/80 text-xs sm:text-sm uppercase tracking-wide">Luxury Units</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-silver-400 mb-2">10</div>
              <div className="text-white/80 text-xs sm:text-sm uppercase tracking-wide">Building Blocks</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-silver-400 mb-2">2028</div>
              <div className="text-white/80 text-xs sm:text-sm uppercase tracking-wide">Delivery</div>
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
          <span className="text-xs sm:text-sm mb-2 uppercase tracking-wide">Discover More</span>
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