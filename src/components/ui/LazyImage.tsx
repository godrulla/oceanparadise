'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useLazyImage } from '@/hooks/useLazyLoad';

interface LazyImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  onLoad?: () => void;
  onError?: () => void;
  showSkeleton?: boolean;
  skeletonClassName?: string;
}

export default function LazyImage({
  src,
  alt,
  width,
  height,
  className = '',
  fill = false,
  priority = false,
  sizes,
  quality = 75,
  placeholder = 'blur',
  blurDataURL,
  onLoad,
  onError,
  showSkeleton = true,
  skeletonClassName = '',
  ...props
}: LazyImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { elementRef, imageSrc, isIntersecting } = useLazyImage(src, {
    threshold: 0.1,
    rootMargin: '50px',
  });

  const handleLoad = () => {
    setImageLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    onError?.();
  };

  // Generate a simple blur placeholder if none provided (client-side only)
  const generateBlurDataURL = (w: number = 10, h: number = 10) => {
    if (typeof window === 'undefined') {
      // Return a simple data URL for SSR
      return `data:image/svg+xml;base64,${btoa(
        `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#f3f4f6"/></svg>`
      )}`;
    }
    
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#f3f4f6';
      ctx.fillRect(0, 0, w, h);
    }
    return canvas.toDataURL();
  };

  const defaultBlurDataURL = blurDataURL || generateBlurDataURL();

  return (
    <div
      ref={elementRef}
      className={`relative overflow-hidden ${className}`}
      style={!fill ? { width, height } : undefined}
    >
      {/* Skeleton/Loading State */}
      {showSkeleton && !imageLoaded && (
        <div
          className={`absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse ${skeletonClassName}`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-shimmer" />
        </div>
      )}

      {/* Image */}
      {(isIntersecting || priority) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: imageLoaded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="relative w-full h-full"
        >
          <Image
            src={imageSrc || src}
            alt={alt}
            width={!fill ? width : undefined}
            height={!fill ? height : undefined}
            fill={fill}
            priority={priority}
            sizes={sizes}
            quality={quality}
            placeholder={placeholder}
            blurDataURL={defaultBlurDataURL}
            className={className}
            onLoad={handleLoad}
            onError={handleError}
            {...props}
          />
        </motion.div>
      )}

      {/* Low-quality placeholder for immediate display */}
      {!priority && !imageLoaded && (
        <div
          className="absolute inset-0 bg-gray-200"
          style={{
            backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width || 400} ${height || 300}'%3E%3Crect width='${width || 400}' height='${height || 300}' fill='%23f3f4f6'/%3E%3C/svg%3E")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}
    </div>
  );
}

// Shimmer animation styles (add to globals.css)
export const shimmerStyles = `
@keyframes shimmer {
  0% {
    transform: translateX(-100%) skewX(-12deg);
  }
  100% {
    transform: translateX(200%) skewX(-12deg);
  }
}

.animate-shimmer {
  animation: shimmer 2s infinite;
}
`;