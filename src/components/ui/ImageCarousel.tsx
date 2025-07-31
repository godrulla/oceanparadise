'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';

interface CarouselImage {
  src: string;
  alt: string;
  title?: string;
  description?: string;
}

interface ImageCarouselProps {
  images: CarouselImage[];
  autoPlay?: boolean;
  autoPlayDelay?: number;
  showThumbnails?: boolean;
  className?: string;
  onImageClick?: (index: number) => void;
}

export default function ImageCarousel({
  images,
  autoPlay = true,
  autoPlayDelay = 5000,
  showThumbnails = true,
  className = '',
  onImageClick
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // The required distance between touchStart and touchEnd to be detected as a swipe
  const minSwipeDistance = 50;

  const nextImage = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  }, [images.length]);

  const prevImage = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  }, [images.length]);

  const goToImage = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || isFullscreen) return;

    const interval = setInterval(nextImage, autoPlayDelay);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayDelay, nextImage, isFullscreen]);

  // Touch handlers
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextImage();
    } else if (isRightSwipe) {
      prevImage();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        prevImage();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      } else if (e.key === 'Escape') {
        setIsFullscreen(false);
      }
    };

    if (isFullscreen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isFullscreen, nextImage, prevImage]);

  const handleImageClick = (index: number) => {
    if (onImageClick) {
      onImageClick(index);
    } else {
      setIsFullscreen(true);
    }
  };

  if (images.length === 0) {
    return (
      <div className={`bg-gray-100 rounded-2xl flex items-center justify-center h-96 ${className}`}>
        <p className="text-gray-500">No images to display</p>
      </div>
    );
  }

  return (
    <>
      {/* Main Carousel with Floating Effect - No White Overflow */}
      <div 
        className={`relative group cursor-pointer overflow-hidden rounded-2xl shadow-2xl ${className}`}
        style={{
          filter: 'drop-shadow(0 25px 50px rgba(0, 0, 0, 0.15))',
          transform: 'translateY(-4px)'
        }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onClick={() => handleImageClick(currentIndex)}
      >
        {/* Main Image Display - Full Container */}
        <div className="relative aspect-[16/9] w-full h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={images[currentIndex].src}
                alt={images[currentIndex].alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                priority={currentIndex === 0}
              />
              
              {/* Overlay gradient and info */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Image Info Overlay */}
              {images[currentIndex].title && (
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-lg font-semibold mb-1">{images[currentIndex].title}</h3>
                  {images[currentIndex].description && (
                    <p className="text-sm text-white/90">{images[currentIndex].description}</p>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100"
            aria-label="Previous image"
          >
            <FaChevronLeft className="text-xl" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100"
            aria-label="Next image"
          >
            <FaChevronRight className="text-xl" />
          </button>

          {/* Image Info */}
          {(images[currentIndex].title || images[currentIndex].description) && (
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
              {images[currentIndex].title && (
                <h3 className="text-white text-xl font-semibold mb-2">
                  {images[currentIndex].title}
                </h3>
              )}
              {images[currentIndex].description && (
                <p className="text-white/90 text-sm">
                  {images[currentIndex].description}
                </p>
              )}
            </div>
          )}

          {/* Image Counter */}
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md rounded-full px-3 py-1 text-white text-sm">
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        {/* Floating Thumbnails at Bottom Center */}
        {showThumbnails && images.length > 1 && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="flex space-x-4 bg-black/30 backdrop-blur-lg rounded-3xl p-4 shadow-2xl border border-white/10">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`relative flex-shrink-0 w-16 h-12 md:w-20 md:h-14 rounded-2xl overflow-hidden transition-all duration-500 ease-out transform ${
                    index === currentIndex
                      ? 'ring-2 ring-white/80 shadow-2xl scale-110 -translate-y-1'
                      : 'opacity-60 hover:opacity-100 hover:scale-105 hover:shadow-xl'
                  }`}
                  style={{
                    filter: index === currentIndex 
                      ? 'drop-shadow(0 15px 25px rgba(0, 0, 0, 0.4)) drop-shadow(0 0 15px rgba(255, 255, 255, 0.2))'
                      : 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.25))'
                  }}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-300"
                    sizes="80px"
                  />
                  {/* Elegant glow effect for active thumbnail */}
                  {index === currentIndex && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-white/5 via-transparent to-white/10 rounded-2xl"></div>
                      <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-2xl"></div>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Progress Dots */}
        {!showThumbnails && images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-white scale-125'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center"
            onClick={() => setIsFullscreen(false)}
          >
            <button
              onClick={() => setIsFullscreen(false)}
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-10"
              aria-label="Close fullscreen"
            >
              <FaTimes className="text-xl" />
            </button>

            <div
              className="relative max-w-7xl max-h-full w-full h-full flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full"
              >
                <Image
                  src={images[currentIndex].src}
                  alt={images[currentIndex].alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </motion.div>

              {/* Fullscreen Navigation */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                aria-label="Previous image"
              >
                <FaChevronLeft className="text-2xl" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                aria-label="Next image"
              >
                <FaChevronRight className="text-2xl" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}