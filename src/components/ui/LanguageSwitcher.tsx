'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      {/* US Flag */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setLanguage('en')}
        className={`relative w-8 h-6 rounded-sm overflow-hidden transition-all duration-200 ${
          language === 'en' ? 'ring-2 ring-ocean-600 dark:ring-ocean-400' : 'opacity-60 hover:opacity-100'
        }`}
        aria-label="Switch to English"
        title="English"
      >
        <div className="absolute inset-0">
          {/* US Flag SVG */}
          <svg viewBox="0 0 60 40" className="w-full h-full">
            {/* Red stripes */}
            {[0, 6.15, 12.31, 18.46, 24.62, 30.77, 36.92].map((y, i) => (
              <rect key={`red-${i}`} x="0" y={y} width="60" height="3.08" fill="#B22234" />
            ))}
            {/* White stripes */}
            {[3.08, 9.23, 15.38, 21.54, 27.69, 33.85].map((y, i) => (
              <rect key={`white-${i}`} x="0" y={y} width="60" height="3.08" fill="#FFFFFF" />
            ))}
            {/* Blue canton */}
            <rect x="0" y="0" width="24" height="21.54" fill="#3C3B6E" />
            {/* Stars (simplified) */}
            <g fill="#FFFFFF">
              {/* Create a simplified star pattern */}
              {[...Array(9)].map((_, i) => {
                const row = Math.floor(i / 5);
                const col = i % 5;
                const x = 2.4 + col * 4.2 + (row % 2 ? 2.1 : 0);
                const y = 2.2 + row * 3.6;
                return (
                  <circle key={`star-${i}`} cx={x} cy={y} r="0.8" />
                );
              })}
            </g>
          </svg>
        </div>
      </motion.button>

      {/* Dominican Republic Flag */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setLanguage('es')}
        className={`relative w-8 h-6 rounded-sm overflow-hidden transition-all duration-200 ${
          language === 'es' ? 'ring-2 ring-ocean-600 dark:ring-ocean-400' : 'opacity-60 hover:opacity-100'
        }`}
        aria-label="Cambiar a Español"
        title="Español"
      >
        <div className="absolute inset-0">
          {/* Dominican Republic Flag SVG */}
          <svg viewBox="0 0 60 40" className="w-full h-full">
            {/* Blue quadrants */}
            <rect x="0" y="0" width="30" height="20" fill="#002D62" />
            <rect x="30" y="20" width="30" height="20" fill="#002D62" />
            {/* Red quadrants */}
            <rect x="30" y="0" width="30" height="20" fill="#CE1126" />
            <rect x="0" y="20" width="30" height="20" fill="#CE1126" />
            {/* White cross */}
            <rect x="25" y="0" width="10" height="40" fill="#FFFFFF" />
            <rect x="0" y="15" width="60" height="10" fill="#FFFFFF" />
            {/* Coat of arms (simplified center emblem) */}
            <g transform="translate(30, 20)">
              <circle cx="0" cy="0" r="4" fill="#FFFFFF" stroke="#000000" strokeWidth="0.2" />
              <circle cx="0" cy="0" r="3" fill="#002D62" />
            </g>
          </svg>
        </div>
      </motion.button>
    </div>
  );
}