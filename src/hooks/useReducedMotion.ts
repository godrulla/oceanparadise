'use client';

import { useState, useEffect } from 'react';

export function useReducedMotion() {
  const [shouldReduce, setShouldReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setShouldReduce(mq.matches || window.innerWidth <= 768);

    const handler = () => setShouldReduce(mq.matches || window.innerWidth <= 768);
    mq.addEventListener('change', handler);
    window.addEventListener('resize', handler);

    return () => {
      mq.removeEventListener('change', handler);
      window.removeEventListener('resize', handler);
    };
  }, []);

  return shouldReduce;
}
