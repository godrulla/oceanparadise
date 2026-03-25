'use client';

import { useEffect, useRef } from 'react';

export function useBodyScrollLock(isActive: boolean) {
  const lockCountRef = useRef(0);
  const savedScrollYRef = useRef(0);

  useEffect(() => {
    if (!isActive) return;

    if (lockCountRef.current === 0) {
      savedScrollYRef.current = window.scrollY;
      document.body.style.overflow = 'hidden';
      // iOS needs position fixed to truly prevent scroll
      document.body.style.position = 'fixed';
      document.body.style.top = `-${savedScrollYRef.current}px`;
      document.body.style.width = '100%';
    }
    lockCountRef.current++;

    return () => {
      lockCountRef.current--;
      if (lockCountRef.current === 0) {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        window.scrollTo(0, savedScrollYRef.current);
      }
    };
  }, [isActive]);
}
