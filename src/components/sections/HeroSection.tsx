'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface HeroSectionProps {
  videoSrc?: string;
  posterSrc?: string;
  fallbackImage?: string;
}

export default function HeroSection({ 
  videoSrc = '/hero-desktop.mp4',
  posterSrc = '/aerialview.jpg',
  fallbackImage = '/aerialview.jpg'
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoState, setVideoState] = useState<'loading' | 'playing' | 'error' | 'fallback'>(
    videoSrc ? 'loading' : 'fallback'
  );
  const [, setIsIntersecting] = useState(false);

  // Intersection Observer for performance
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.1 }
    );

    const heroElement = document.getElementById('hero-section');
    if (heroElement) observer.observe(heroElement);

    return () => {
      if (heroElement) observer.unobserve(heroElement);
      observer.disconnect();
    };
  }, []);

  // Video loading and error handling
  const handleVideoLoad = useCallback(() => {
    setVideoState('playing');
  }, []);

  const handleVideoError = useCallback(() => {
    console.error('Hero video failed to load');
    setVideoState('error');
  }, []);

  // Auto-play with error handling and timeout
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    let playTimeout: NodeJS.Timeout;
    let loadTimeout: NodeJS.Timeout;

    const playVideo = async () => {
      try {
        console.log('Attempting to play hero video:', videoSrc);
        await video.play();
        setVideoState('playing');
        console.log('Hero video playing successfully');
      } catch (error) {
        console.error('Video autoplay failed:', error);
        setVideoState('fallback');
      }
    };

    const handleLoadStart = () => {
      console.log('Hero video load started');
      setVideoState('loading');
    };

    const handleCanPlay = () => {
      console.log('Hero video can play');
      clearTimeout(playTimeout);
      playTimeout = setTimeout(playVideo, 100);
    };

    const handleLoadedData = () => {
      console.log('Hero video data loaded');
      handleVideoLoad();
    };

    const handleError = (e: Event) => {
      console.error('Hero video error:', e);
      handleVideoError();
    };

    // Set up event listeners
    video.addEventListener('loadstart', handleLoadStart);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);
    
    // Fallback timeout in case video takes too long to load
    // eslint-disable-next-line prefer-const
    loadTimeout = setTimeout(() => {
      if (video.readyState < 3) {
        console.log('Hero video load timeout, using image background');
        setVideoState('fallback');
      }
    }, 3000); // 3 second timeout (reduced for better UX)

    // Try to play if already ready
    if (video.readyState >= 3) {
      console.log('Hero video already ready, playing immediately');
      playVideo();
    }

    return () => {
      video.removeEventListener('loadstart', handleLoadStart);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('error', handleError);
      clearTimeout(playTimeout);
      clearTimeout(loadTimeout);
    };
  }, [videoSrc, handleVideoLoad, handleVideoError]);

  return (
    <section 
      id="hero-section" 
      className="relative h-screen flex items-center justify-center overflow-hidden"
      role="banner"
      aria-label="Ocean Paradise Hero Section"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        {/* Fallback background - always visible with subtle animation */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-20000 ease-linear"
          style={{ 
            backgroundImage: `url(${fallbackImage})`,
            transform: `scale(${videoState === 'fallback' ? '1.05' : '1'})`,
            animation: videoState === 'fallback' ? 'heroZoom 20s ease-in-out infinite alternate' : 'none'
          }}
        />
        
        {/* Video overlay when ready */}
        <AnimatePresence>
          {videoSrc && (videoState === 'playing' || videoState === 'loading') && (
            <motion.video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={posterSrc}
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={handleVideoLoad}
              onError={handleVideoError}
              onCanPlay={() => console.log('Hero video ready to play')}
              initial={{ opacity: 0 }}
              animate={{ opacity: videoState === 'playing' ? 1 : 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <source src="/hero-desktop.mp4" type="video/mp4" media="(min-width: 768px)" />
              <source src="/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </motion.video>
          )}
        </AnimatePresence>
        
        {/* Loading indicator */}
        {videoSrc && videoState === 'loading' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <div className="flex items-center space-x-3 text-white">
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm font-medium">Loading video...</span>
            </div>
          </div>
        )}
        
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
          {/* Pre-construction Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-8 border border-white/20"
          >
            <span className="w-2 h-2 bg-coral-400 rounded-full mr-3 animate-pulse" aria-hidden="true"></span>
            Pre-Construction Investment Opportunity
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight"
          >
            Ocean Paradise
            <span className="block text-3xl md:text-4xl lg:text-5xl text-silver-300 mt-2">
              Beach Condos
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-white/90 mb-12 font-light leading-relaxed max-w-3xl mx-auto"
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
            transition={{ duration: 1, delay: 1.6, ease: "easeOut" }} // Adjusted ease
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/20"
          >
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-silver-400 mb-2">468</div>
              <div className="text-white/80 text-sm uppercase tracking-wide">Luxury Units</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-silver-400 mb-2">10</div>
              <div className="text-white/80 text-sm uppercase tracking-wide">Building Blocks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-silver-400 mb-2">2028</div>
              <div className="text-white/80 text-sm uppercase tracking-wide">Delivery</div>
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
          <span className="text-sm mb-2 uppercase tracking-wide">Discover More</span>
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