'use client';

import { useRef, useEffect, useState, useCallback } from 'react';

interface LazyVideoProps {
  src: string;
  mobileSrc?: string;
  poster: string;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  preload?: 'none' | 'metadata' | 'auto';
  onLoadStart?: () => void;
  onCanPlay?: () => void;
  children?: React.ReactNode;
}

export default function LazyVideo({
  src,
  mobileSrc,
  poster,
  className = '',
  autoPlay = false,
  muted = true,
  loop = false,
  playsInline = true,
  preload: _preload = 'none',
  onLoadStart,
  onCanPlay,
  children
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Intersection Observer for lazy loading
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.unobserve(video);
        }
      },
      {
        root: null,
        rootMargin: '100px', // Start loading when video is 100px away from viewport
        threshold: 0.1,
      }
    );

    observer.observe(video);

    return () => {
      if (video) observer.unobserve(video);
    };
  }, []);

  // Handle video loading and auto-play
  const handleLoadStart = useCallback(() => {
    onLoadStart?.();
  }, [onLoadStart]);

  const handleCanPlay = useCallback(() => {
    setIsLoaded(true);
    onCanPlay?.();
    
    // Auto-play when video is ready and should autoplay
    if (autoPlay && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay blocked, that's fine
      });
    }
  }, [autoPlay, onCanPlay]);

  // Determine video source
  const videoSrc = isMobile && mobileSrc ? mobileSrc : src;

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay={false} // We handle autoplay manually
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      preload={isIntersecting ? 'metadata' : 'none'}
      poster={poster}
      src={isIntersecting ? videoSrc : undefined}
      onLoadStart={handleLoadStart}
      onCanPlay={handleCanPlay}
      style={{
        opacity: isLoaded ? 1 : 0,
        transition: 'opacity 0.3s ease-in-out',
      }}
    >
      {children}
    </video>
  );
}