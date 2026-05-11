'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaTimes, FaVideo } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/analytics/track';

const STORAGE_KEY = 'op_zoom_popup_dismissed_at';
const DISMISSAL_DAYS = 7;
const TRIGGER_DELAY_MS = 12000;
const SUPPRESSED_PATHS = ['/zoom-call', '/contact'];

export default function ZoomCallPopup() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const dismissedRecently = useCallback((): boolean => {
    if (typeof window === 'undefined') return false;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const ts = parseInt(raw, 10);
      if (Number.isNaN(ts)) return false;
      const elapsed = Date.now() - ts;
      return elapsed < DISMISSAL_DAYS * 24 * 60 * 60 * 1000;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    if (SUPPRESSED_PATHS.some(p => pathname?.startsWith(p))) return;
    if (dismissedRecently()) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
      trackEvent({ event: 'popup_open', label: 'zoom_popup_open' });
    }, TRIGGER_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [pathname, dismissedRecently]);

  const closeAndRemember = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, Date.now().toString());
    } catch {
      // ignore quota / private mode
    }
    trackEvent({ event: 'popup_dismiss', label: 'zoom_popup_dismiss' });
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAndRemember();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeAndRemember]);

  const handleCtaClick = () => {
    try {
      localStorage.setItem(STORAGE_KEY, Date.now().toString());
    } catch {
      // ignore
    }
    trackEvent({ event: 'cta', label: 'zoom_popup_cta' });
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-sophisticated-dark/75 backdrop-blur-sm"
          onClick={closeAndRemember}
          role="dialog"
          aria-modal="true"
          aria-labelledby="zoom-popup-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-3xl"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeAndRemember}
              aria-label={t.common.close}
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-sophisticated-dark shadow-lg hover:bg-warm-gray-100 transition-colors flex items-center justify-center"
            >
              <FaTimes className="text-sm" />
            </button>

            <div className="relative rounded-2xl overflow-hidden bg-white shadow-luxury">
              <Link
                href="/zoom-call"
                onClick={handleCtaClick}
                aria-labelledby="zoom-popup-title"
                className="block group"
              >
                <Image
                  src="/images/zoom-call-popup.png"
                  alt={t.zoomCall.popup.title}
                  width={2100}
                  height={1500}
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="w-full h-auto"
                />
                <span id="zoom-popup-title" className="sr-only">
                  {t.zoomCall.popup.title}
                </span>
              </Link>

              <div className="px-5 sm:px-8 pt-4 pb-5 sm:pb-6 bg-white">
                <Link
                  href="/zoom-call"
                  onClick={handleCtaClick}
                  data-track="zoom_popup_cta"
                  className="group inline-flex w-full items-center justify-center gap-3 px-6 py-3.5 sm:py-4 rounded-full bg-ocean-600 hover:bg-ocean-700 text-white text-base sm:text-lg font-semibold tracking-wide shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.01]"
                >
                  <FaVideo className="text-sm sm:text-base" />
                  <span>{t.zoomCall.popup.cta}</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
