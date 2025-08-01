'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  FaEye,
  FaArrowRight,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCrown
} from 'react-icons/fa';

export default function AboutClient() {
  const [isMobile, setIsMobile] = useState(false);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const video3Ref = useRef<HTMLVideoElement>(null);
  const video4Ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-play videos when they load (like hero)
  useEffect(() => {
    const playVideoWhenReady = (video: HTMLVideoElement) => {
      const attemptPlay = () => {
        if (video && video.readyState >= 3) {
          video.play().catch(() => {
            // Autoplay blocked, that's fine
          });
        }
      };
      
      if (video.readyState >= 3) {
        attemptPlay();
      } else {
        video.addEventListener('canplay', attemptPlay, { once: true });
      }
    };

    const videos = [video1Ref.current, video2Ref.current, video3Ref.current, video4Ref.current];
    videos.forEach(video => {
      if (video) playVideoWhenReady(video);
    });
  }, [isMobile]);

  return (
    <div className="min-h-screen bg-white dark:bg-midnight-100">
      
      {/* Section 1: Hero/Introduction - Dark Background, Text Left, Image Right */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-700 via-blue-800 to-blue-950 dark:bg-gradient-to-br dark:from-blue-800 dark:via-blue-900 dark:to-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 min-h-screen items-center">
            
            {/* Text Content - Left Side */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8 py-16 sm:py-20 lg:py-32">
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-6"
              >
                <div className="w-16 h-1 bg-gradient-to-r from-ocean-300 to-ocean-400 rounded-full"></div>
                
                <h1 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-light leading-[1.1]">
                  Ocean
                  <span className="block font-serif italic text-ocean-300">Paradise</span>
                </h1>
                
                <p className="text-lg sm:text-xl lg:text-2xl text-ocean-100 font-light leading-relaxed">
                  Where architectural brilliance meets the pristine beauty of <strong>Uvero Alto beaches</strong>, 
                  creating an unparalleled luxury beachfront living experience in <strong>Punta Cana</strong>.
                </p>
                
                <div className="space-y-3 sm:space-y-4 text-ocean-200 text-sm sm:text-base">
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <FaCrown className="text-ocean-300 flex-shrink-0" />
                    <span>468 luxury pre-construction residences</span>
                  </div>
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <FaMapMarkerAlt className="text-ocean-300 flex-shrink-0" />
                    <span>Premium beachfront location in Uvero Alto</span>
                  </div>
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <FaCalendarAlt className="text-ocean-300 flex-shrink-0" />
                    <span>Expected completion December 2028</span>
                  </div>
                </div>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-6">
                  <div className="text-center p-3 sm:p-4 bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl">
                    <div className="text-2xl sm:text-3xl font-light text-ocean-200 mb-1">$147.5K</div>
                    <div className="text-xs sm:text-sm text-ocean-300 uppercase tracking-wider">Starting From</div>
                  </div>
                  <div className="text-center p-3 sm:p-4 bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl">
                    <div className="text-2xl sm:text-3xl font-light text-ocean-200 mb-1">15 Min</div>
                    <div className="text-xs sm:text-sm text-ocean-300 uppercase tracking-wider">To Airport</div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Video - Right Side */}
            <div className="lg:col-span-6 flex items-center justify-center mt-6 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                className="relative w-full aspect-[16/10] sm:aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-2xl"
              >
                <video
                  ref={video1Ref}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/videos/overall-views-flyover-poster.jpg"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src={isMobile ? "/videos/overall-views-flyover-mobile.mp4" : "/videos/overall-views-flyover-optimized.mp4"}
                >
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Vision & Excellence - Light Background, Image Left, Text Right */}
      <section className="relative min-h-screen flex items-center bg-white dark:bg-warm-gray-50 text-gray-800 dark:text-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 min-h-screen items-center">
            
            {/* Video - Left Side */}
            <div className="lg:col-span-6 flex items-center justify-center order-2 lg:order-1 mb-6 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative w-full aspect-[16/10] sm:aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-2xl"
              >
                <video
                  ref={video2Ref}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/videos/beachfront-2bedroom-condo-poster.jpg"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src={isMobile ? "/videos/beachfront-2bedroom-condo-mobile.mp4" : "/videos/beachfront-2bedroom-condo-optimized.mp4"}
                >
                  Your browser does not support the video tag.
                </video>
              </motion.div>
            </div>
            
            {/* Text Content - Right Side */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8 py-16 sm:py-20 lg:py-32 order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-5 sm:space-y-6"
              >
                <div className="w-16 h-1 bg-gradient-to-r from-ocean-500 to-ocean-700 rounded-full"></div>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light leading-[1.1]">
                  Where the Best
                  <span className="block font-serif italic text-ocean-600">Memories Begin</span>
                </h2>
                
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 font-light leading-relaxed">
                  Ocean Paradise is not just a residence—it's a daily invitation to live immersed in natural beauty. 
                  The refined comfort and effortless rhythm of <strong>Caribbean coastal life</strong> create an experience where 
                  intelligent design meets fluidity and aesthetics.
                </p>
                
                <div className="space-y-3 sm:space-y-4 text-gray-700 text-sm sm:text-base">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="w-2 h-2 bg-ocean-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <div>
                      <strong>Premium European Finishes:</strong> Modular kitchen cabinets with soft-close system, 
                      large-format porcelain floors, and waterproof countertops
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="w-2 h-2 bg-ocean-600 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <div>
                      <strong>Smart Home Technology:</strong> LED lighting systems, USB outlets, 
                      110V/220V compatibility, and pre-installed Split A/C
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="w-2 h-2 bg-ocean-700 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <div>
                      <strong>Anti-Seismic Construction:</strong> Reinforced concrete with sustainable, 
                      energy-efficient materials and tempered glass railings
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Location & Lifestyle - Dark Background, Text Left, Image Right */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-700 via-blue-800 to-blue-950 dark:bg-gradient-to-br dark:from-blue-800 dark:via-blue-900 dark:to-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 min-h-screen items-center">
            
            {/* Text Content - Left Side */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8 py-16 sm:py-20 lg:py-32">
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-5 sm:space-y-6"
              >
                <div className="w-16 h-1 bg-gradient-to-r from-ocean-300 to-ocean-400 rounded-full"></div>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light leading-[1.1]">
                  Premium
                  <span className="block font-serif italic text-ocean-300">Caribbean Lifestyle</span>
                </h2>
                
                <p className="text-lg sm:text-xl lg:text-2xl text-ocean-100 font-light leading-relaxed">
                  From the moment you arrive, experience our <strong>premium arrival service</strong> - 
                  from our elegant, climatized lobby to <strong>golf cart transportation directly to your unit</strong>. 
                  A comfortable, personalized experience full of Caribbean charm.
                </p>
                
                <div className="space-y-3 sm:space-y-4 text-ocean-200 text-sm sm:text-base">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="w-2 h-2 bg-ocean-300 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <div>
                      <strong>Golf Cart Reception Service:</strong> Premium transportation from elegant lobby 
                      directly to your unit with personalized Caribbean hospitality
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="w-2 h-2 bg-ocean-300 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <div>
                      <strong>Commercial Complex:</strong> Integrated restaurants, cafés, boutiques, 
                      supermarket, and business center within the development
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="w-2 h-2 bg-ocean-300 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <div>
                      <strong>Rooftop Amenities:</strong> Exclusive bar lounge areas with panoramic ocean views, 
                      rest areas, outdoor dining, and optional BBQ zones
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 sm:pt-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6">
                    <p className="text-ocean-200 text-sm sm:text-base lg:text-lg">
                      <strong className="text-ocean-100">Uvero Alto Location Benefits:</strong> Pristine beaches, 
                      world-class resorts, championship golf courses, and exclusive privacy away from crowds.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Video - Right Side */}
            <div className="lg:col-span-6 flex items-center justify-center mt-6 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative w-full aspect-[16/10] sm:aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-2xl"
              >
                <video
                  ref={video3Ref}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/videos/beachside-pool-poster.jpg"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src={isMobile ? "/videos/beachside-pool-mobile.mp4" : "/videos/beachside-pool-optimized.mp4"}
                >
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Investment & Future - Light Background, Image Left, Text Right */}
      <section className="relative min-h-screen flex items-center bg-silver-50 dark:bg-warm-gray-100 text-gray-800 dark:text-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 min-h-screen items-center">
            
            {/* Video - Left Side */}
            <div className="lg:col-span-6 flex items-center justify-center order-2 lg:order-1 mb-6 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative w-full aspect-[16/10] sm:aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-2xl"
              >
                <video
                  ref={video4Ref}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/videos/beach-penthouse-poster.jpg"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src={isMobile ? "/videos/beach-penthouse-mobile.mp4" : "/videos/beach-penthouse-optimized.mp4"}
                >
                  Your browser does not support the video tag.
                </video>
              </motion.div>
            </div>
            
            {/* Text Content - Right Side */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8 py-16 sm:py-20 lg:py-32 order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-5 sm:space-y-6"
              >
                <div className="w-16 h-1 bg-gradient-to-r from-ocean-500 to-ocean-700 rounded-full"></div>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light leading-[1.1]">
                  Your Caribbean
                  <span className="block font-serif italic text-ocean-600">Investment Legacy</span>
                </h2>
                
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 font-light leading-relaxed">
                  Secure your piece of paradise with <strong>pre-construction pricing starting from $147,500</strong>. 
                  Ocean Paradise represents more than luxury real estate—it's a carefully curated lifestyle and 
                  investment opportunity in the heart of the Caribbean.
                </p>
                
                <div className="space-y-5 sm:space-y-6">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg">
                    <h3 className="text-xl sm:text-2xl font-medium text-ocean-700 mb-3 sm:mb-4">Pre-Construction Advantages</h3>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-light text-ocean-600 mb-1">9.6%</div>
                        <div className="text-xs sm:text-sm text-gray-600">Expected Annual ROI</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-light text-ocean-600 mb-1">468</div>
                        <div className="text-xs sm:text-sm text-gray-600">Select Residences</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 sm:space-y-3 text-sm sm:text-base">
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className="w-2 h-2 bg-ocean-500 rounded-full flex-shrink-0"></div>
                      <span>Studios, 1BR, 2BR, and exclusive penthouses available</span>
                    </div>
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className="w-2 h-2 bg-ocean-600 rounded-full flex-shrink-0"></div>
                      <span>Ocean, pool, garden, and partial ocean views</span>
                    </div>
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className="w-2 h-2 bg-ocean-700 rounded-full flex-shrink-0"></div>
                      <span>Completion scheduled for December 2028</span>
                    </div>
                  </div>
                </div>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 sm:pt-8">
                  <Link 
                    href="/properties" 
                    className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-ocean-600 to-ocean-500 text-white font-semibold text-base sm:text-lg rounded-lg hover:from-ocean-700 hover:to-ocean-600 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group touch-manipulation"
                  >
                    <FaEye className="mr-2 text-sm sm:text-base" />
                    <span>Explore Properties</span>
                    <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300 text-sm sm:text-base" />
                  </Link>
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-white/80 backdrop-blur-sm text-ocean-700 font-semibold text-base sm:text-lg rounded-lg border-2 border-ocean-200 hover:bg-ocean-50 hover:border-ocean-300 transition-all duration-300 group touch-manipulation"
                  >
                    <FaPhone className="mr-2 text-sm sm:text-base" />
                    <span>Schedule Tour</span>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}