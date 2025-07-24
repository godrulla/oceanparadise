'use client';

import { useEffect, useRef, useState } from 'react';

interface UseLazyLoadOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export function useLazyLoad(options: UseLazyLoadOptions = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  const {
    threshold = 0.1,
    rootMargin = '100px',
    triggerOnce = true,
  } = options;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // If it has already intersected and triggerOnce is true, don't observe again
    if (hasIntersected && triggerOnce) {
      setIsIntersecting(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isCurrentlyIntersecting = entry.isIntersecting;
        setIsIntersecting(isCurrentlyIntersecting);

        if (isCurrentlyIntersecting && triggerOnce) {
          setHasIntersected(true);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin, triggerOnce, hasIntersected]);

  return {
    elementRef,
    isIntersecting: triggerOnce ? hasIntersected || isIntersecting : isIntersecting,
    hasIntersected,
  };
}

// Custom hook for lazy loading images with loading states
export function useLazyImage(src: string, options: UseLazyLoadOptions = {}) {
  const { elementRef, isIntersecting } = useLazyLoad(options);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>('');

  useEffect(() => {
    if (!isIntersecting) return;

    const img = new Image();
    img.onload = () => {
      setImageSrc(src);
      setImageLoaded(true);
      setImageError(false);
    };
    img.onerror = () => {
      setImageError(true);
      setImageLoaded(false);
    };
    img.src = src;
  }, [isIntersecting, src]);

  return {
    elementRef,
    imageSrc,
    imageLoaded,
    imageError,
    isIntersecting,
  };
}

// Hook for lazy loading components/sections
export function useLazySection(options: UseLazyLoadOptions = {}) {
  return useLazyLoad({
    threshold: 0.1,
    rootMargin: '200px',
    triggerOnce: true,
    ...options,
  });
}

// Hook for lazy loading data/API calls
export function useLazyData<T>(
  fetchFn: () => Promise<T>,
  options: UseLazyLoadOptions = {}
) {
  const { elementRef, isIntersecting } = useLazyLoad(options);
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!isIntersecting || data) return;

    setLoading(true);
    setError(null);

    fetchFn()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [isIntersecting, data, fetchFn]);

  return {
    elementRef,
    data,
    loading,
    error,
    isIntersecting,
  };
}