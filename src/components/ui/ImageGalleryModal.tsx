'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand, FaDownload } from 'react-icons/fa';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

interface ImageGalleryModalProps {
  images: string[];
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
  propertyName?: string;
}

export default function ImageGalleryModal({
  images,
  isOpen,
  onClose,
  initialIndex = 0,
  propertyName = 'Property'
}: ImageGalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  useBodyScrollLock(isOpen);

  // Update current index when initialIndex changes
  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setIsZoomed(false);
  }, [images.length]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setIsZoomed(false);
  }, [images.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          goToPrevious();
          break;
        case 'ArrowRight':
          goToNext();
          break;
        case '+':
        case '=':
          setIsZoomed(true);
          break;
        case '-':
          setIsZoomed(false);
          break;
        default:
          break;
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, goToNext, goToPrevious]);

  const goToImage = (index: number) => {
    setCurrentIndex(index);
    setIsZoomed(false);
  };

  // Touch/Swipe handlers for mobile
  const minSwipeDistance = 50;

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

    if (isLeftSwipe && images.length > 1) {
      goToNext();
    } else if (isRightSwipe && images.length > 1) {
      goToPrevious();
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(images[currentIndex]);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${propertyName}-image-${currentIndex + 1}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch {
      // Download failed silently
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-midnight-900/90 backdrop-blur-xl"
        role="dialog"
        aria-modal="true"
        aria-label={`${propertyName} image gallery`}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {/* Header Controls */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-gradient-to-b from-midnight-900/80 to-transparent">
          <div className="text-white">
            <h3 className="text-lg font-serif font-semibold">{propertyName}</h3>
            <p className="text-sm text-white/80">
              {currentIndex + 1} of {images.length}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleDownload}
              className="p-2.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200"
              title="Download image"
            >
              <FaDownload className="text-lg" />
            </button>
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              className="p-2.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200"
              title={isZoomed ? "Zoom out" : "Zoom in"}
            >
              <FaExpand className="text-lg" />
            </button>
            <button
              onClick={onClose}
              className="p-2.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200"
              title="Close gallery"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>
        </div>

        {/* Main Image */}
        <div 
          className="flex items-center justify-center h-full pt-16 pb-24"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              scale: isZoomed ? 1.5 : 1,
              transition: { 
                scale: { duration: 0.3 },
                opacity: { duration: 0.2 }
              }
            }}
            className={`relative max-w-[90vw] max-h-[75vh] ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            <Image
              src={images[currentIndex]}
              alt={`${propertyName} - Image ${currentIndex + 1}`}
              width={1200}
              height={800}
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
              priority
            />
          </motion.div>
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white opacity-70 hover:opacity-100 hover:bg-white/10 rounded-full transition-all duration-200 hover:scale-110"
              title="Previous image"
              aria-label="Previous image"
            >
              <FaChevronLeft className="text-2xl" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white opacity-70 hover:opacity-100 hover:bg-white/10 rounded-full transition-all duration-200 hover:scale-110"
              title="Next image"
              aria-label="Next image"
            >
              <FaChevronRight className="text-2xl" />
            </button>
          </>
        )}

        {/* Thumbnail Strip */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-midnight-900/80 to-transparent">
          <div className="flex items-center justify-center p-4 space-x-2 overflow-x-auto max-w-full">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={`relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden transition-all duration-200 ${
                  index === currentIndex
                    ? 'ring-2 ring-white scale-110 shadow-lg'
                    : 'opacity-60 hover:opacity-100 hover:scale-105'
                }`}
              >
                <Image
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Keyboard Shortcuts Info */}
        <div className="absolute bottom-4 left-4 text-white/40 text-xs">
          <div>← → Navigate • Esc Close • +/- Zoom • Swipe on Mobile</div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// Separate hook for gallery functionality
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function useImageGallery(_images: string[]) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openGallery = (index: number = 0) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeGallery = () => {
    setIsOpen(false);
  };

  return {
    isOpen,
    currentIndex,
    openGallery,
    closeGallery
  };
}