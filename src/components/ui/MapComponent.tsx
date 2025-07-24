'use client';

import { useState } from 'react';
import StaticMap from './StaticMap';

interface MapComponentProps {
  height?: string;
  className?: string;
  interactive?: boolean;
}

export default function MapComponent({ height = 'h-96', className = '', interactive = false }: MapComponentProps) {
  const [mapLoaded, setMapLoaded] = useState(false);

  // Ocean Paradise coordinates - kept for potential future use
  // const lat = 18.832631;
  // const lng = -68.6057665;

  if (interactive) {
    return (
      <div className={`${height} w-full rounded-2xl shadow-lg overflow-hidden ${className} relative`}>
        {!mapLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-ocean-200 via-ocean-300 to-ocean-400 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="animate-spin w-8 h-8 border-2 border-white border-t-transparent rounded-full mx-auto mb-4"></div>
              <p>Loading interactive map...</p>
            </div>
          </div>
        )}
        <iframe
          src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3733.2!2d-68.6057665!3d18.832631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDQ5JzU3LjUiTiA2OMKwMzYnMjAuOCJX!5e1!3m2!1sen!2sus!4v1640995200000!5m2!1sen!2sus`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setMapLoaded(true)}
          className="w-full h-full"
        />
      </div>
    );
  }

  // Use static map for homepage and other non-interactive uses
  return <StaticMap height={height} className={className} />;
}