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
  preload = 'none',
  onLoadStart,
  onCanPlay,
  children
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      setIsMobile(mobile);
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
    setVideoError(false);
    onCanPlay?.();
    
    // Auto-play when video is ready and should autoplay
    if (autoPlay && videoRef.current) {
      // Force play with more aggressive retry for mobile
      const playVideo = async () => {
        try {
          await videoRef.current?.play();
        } catch {
          // Autoplay blocked - try again after a short delay for mobile
          setTimeout(() => {
            videoRef.current?.play().catch(() => {
              // Still blocked, user interaction required
            });
          }, 100);
        }
      };
      playVideo();
    }
  }, [autoPlay, onCanPlay]);

  // Handle video errors
  const handleError = useCallback(() => {
    setVideoError(true);
    setIsLoaded(true); // Show poster on error
  }, []);

  // Determine video source
  const videoSrc = isMobile && mobileSrc ? mobileSrc : src;

  // Handle video source changes and force autoplay
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isIntersecting || !autoPlay) return;

    // When video source is set and we want autoplay
    const handleLoadedData = () => {
      if (autoPlay) {
        video.play().catch(() => {
          // Autoplay blocked, that's fine
        });
      }
    };

    // Mobile fallback: try to play on first user interaction
    const handleTouchStart = () => {
      if (autoPlay && video.paused) {
        video.play().catch(() => {
          // Still blocked
        });
      }
    };

    video.addEventListener('loadeddata', handleLoadedData);
    if (isMobile) {
      document.addEventListener('touchstart', handleTouchStart, { once: true });
    }
    
    return () => {
      video.removeEventListener('loadeddata', handleLoadedData);
      if (isMobile) {
        document.removeEventListener('touchstart', handleTouchStart);
      }
    };
  }, [videoSrc, isIntersecting, autoPlay, isMobile]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {/* Poster Image - Always visible as fallback */}
      <img
        src={poster}
        alt="Video poster"
        className={`${className} absolute inset-0 w-full h-full object-cover`}
        style={{
          opacity: (!isLoaded || videoError) ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out',
        }}
      />
      
      {/* Video Element */}
      {!videoError && (
        <video
          ref={videoRef}
          className={className}
          autoPlay={false} // We handle autoplay manually
          muted={muted}
          loop={loop}
          playsInline={playsInline}
          preload={isIntersecting ? 'auto' : 'none'} // Changed to 'auto' for better loading
          poster={poster}
          src={isIntersecting ? videoSrc : undefined}
          onLoadStart={handleLoadStart}
          onCanPlay={handleCanPlay}
          onError={handleError}
          {...(isMobile && { 'webkit-playsinline': 'true' })} // iOS Safari compatibility
          style={{
            opacity: isLoaded && !videoError ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out',
          }}
        >
          {children}
        </video>
      )}
    </div>
  );
}