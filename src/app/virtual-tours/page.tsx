'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { FaChevronLeft, FaChevronRight, FaArrowLeft } from 'react-icons/fa';
import Link from 'next/link';

interface VirtualTour {
  id: string;
  url: string;
  unitId: string;
  unitType: string;
  modelType: string;
  building: string;
  size: string;
  view: string;
}

const virtualTours: VirtualTour[] = [
  {
    id: 'b201',
    url: 'https://clientes.ppgstudios.com/ocean_paradise/tour/B201/',
    unitId: 'b-201',
    unitType: '2-bedroom',
    modelType: 'corner-2br',
    building: 'B',
    size: '227 m²',
    view: 'partial-ocean',
  },
  {
    id: 'h205',
    url: 'https://clientes.ppgstudios.com/ocean_paradise/tour/H205/',
    unitId: 'h-205',
    unitType: '2-bedroom',
    modelType: 'standard-2br',
    building: 'H',
    size: '87 m²',
    view: 'pool',
  },
  {
    id: 'f107',
    url: 'https://clientes.ppgstudios.com/ocean_paradise/tour/F107/',
    unitId: 'f-107',
    unitType: '1-bedroom',
    modelType: 'standard-1br',
    building: 'F',
    size: '44 m²',
    view: 'pool',
  },
];

export default function VirtualToursPage() {
  const { language } = useLanguage();
  const [activeTourIndex, setActiveTourIndex] = useState(0);
  const [showUI, setShowUI] = useState(true);
  const uiTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const activeTour = virtualTours[activeTourIndex];

  const getModelLabel = (modelType: string) => {
    const labels: Record<string, Record<string, string>> = {
      'corner-2br': { en: 'Corner 2-Bedroom', es: '2 Hab. Esquinero' },
      'standard-2br': { en: 'Standard 2-Bedroom', es: '2 Hab. Estándar' },
      'standard-1br': { en: 'Standard 1-Bedroom', es: '1 Hab. Estándar' },
    };
    return labels[modelType]?.[language] || modelType;
  };

  // Auto-hide UI after 3 seconds of no mouse movement
  const resetUITimer = useCallback(() => {
    setShowUI(true);
    if (uiTimeoutRef.current) clearTimeout(uiTimeoutRef.current);
    uiTimeoutRef.current = setTimeout(() => setShowUI(false), 3000);
  }, []);

  useEffect(() => {
    // Start the auto-hide timer on mount
    uiTimeoutRef.current = setTimeout(() => setShowUI(false), 3000);
    return () => {
      if (uiTimeoutRef.current) clearTimeout(uiTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleInteraction = () => resetUITimer();
    window.addEventListener('mousemove', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);
    return () => {
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };
  }, [resetUITimer]);

  const goNext = () => {
    setActiveTourIndex((prev) => (prev + 1) % virtualTours.length);
    resetUITimer();
  };

  const goPrev = () => {
    setActiveTourIndex((prev) => (prev - 1 + virtualTours.length) % virtualTours.length);
    resetUITimer();
  };

  return (
    <div className="fixed inset-0 z-40 bg-black">
      {/* Full-viewport iframe — always loaded */}
      <AnimatePresence mode="wait">
        <motion.iframe
          key={activeTour.id}
          src={activeTour.url}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; gyroscope; fullscreen"
          allowFullScreen
          title={`${getModelLabel(activeTour.modelType)} — ${activeTour.unitId.toUpperCase()}`}
        />
      </AnimatePresence>

      {/* Minimal floating UI — auto-hides */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          showUI ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Top bar: back button + tour label */}
        <div className="absolute top-0 left-0 right-0 pointer-events-auto">
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/60 to-transparent">
            <Link
              href="/"
              className="flex items-center gap-2 text-white/80 hover:text-white text-sm transition-colors"
            >
              <FaArrowLeft className="text-xs" />
              <span className="hidden sm:inline">Ocean Paradise</span>
            </Link>

            <div className="text-white text-center">
              <span className="text-sm font-medium">{getModelLabel(activeTour.modelType)}</span>
              <span className="text-white/50 mx-2">|</span>
              <span className="text-xs text-white/70">
                {activeTour.unitId.toUpperCase()} · {activeTour.size}
              </span>
            </div>

            <div className="text-white/60 text-xs">
              {activeTourIndex + 1}/{virtualTours.length}
            </div>
          </div>
        </div>

        {/* Left/Right navigation arrows */}
        {virtualTours.length > 1 && (
          <>
            <button
              onClick={goPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-auto w-10 h-10 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white/80 hover:text-white transition-all"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={goNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-auto w-10 h-10 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white/80 hover:text-white transition-all"
            >
              <FaChevronRight />
            </button>
          </>
        )}

        {/* Bottom: tiny tour switcher dots + subtle CTA */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-auto">
          <div className="flex items-center justify-center gap-6 px-4 py-3 bg-gradient-to-t from-black/60 to-transparent">
            {/* Tour dots */}
            <div className="flex items-center gap-2">
              {virtualTours.map((tour, index) => (
                <button
                  key={tour.id}
                  onClick={() => { setActiveTourIndex(index); resetUITimer(); }}
                  className={`transition-all duration-300 rounded-full ${
                    index === activeTourIndex
                      ? 'w-8 h-2 bg-white'
                      : 'w-2 h-2 bg-white/40 hover:bg-white/70'
                  }`}
                  title={getModelLabel(tour.modelType)}
                />
              ))}
            </div>

            {/* Subtle contact link */}
            <Link
              href={`/contact?property=${activeTour.unitId}&action=schedule-viewing`}
              className="text-xs text-white/50 hover:text-white/90 transition-colors"
            >
              {language === 'en' ? 'Schedule a visit' : 'Agendar visita'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
