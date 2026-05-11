'use client';

import { useEffect } from 'react';
import { captureUTMFromUrl, getSessionId } from '@/lib/analytics/track';

export default function UTMCapture() {
  useEffect(() => {
    captureUTMFromUrl();
    getSessionId();
  }, []);
  return null;
}
