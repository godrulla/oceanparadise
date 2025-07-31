'use client';

interface StaticMapProps {
  height?: string;
  className?: string;
}

export default function StaticMap({ height = 'h-96', className = '' }: StaticMapProps) {
  return (
    <div className={`${height} w-full rounded-2xl shadow-lg overflow-hidden ${className} relative bg-gradient-to-br from-ocean-200 via-ocean-300 to-ocean-400 dark:from-midnight-200 dark:via-midnight-300 dark:to-midnight-400 transition-colors duration-300`}>
      {/* Map Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          {/* Ocean Paradise Marker */}
          <div className="w-8 h-8 bg-coral-500 rounded-full shadow-lg animate-pulse flex items-center justify-center mx-auto mb-4">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
          
          {/* Location Info */}
          <div className="bg-white/95 dark:bg-midnight-100/95 backdrop-blur-sm rounded-xl p-4 shadow-lg transition-colors duration-300">
            <h3 className="font-bold text-ocean-800 dark:text-dark-ocean-700 mb-2">Ocean Paradise</h3>
            <p className="text-sm text-gray-600 dark:text-dark-ocean-600 mb-2">Uvero Alto, Punta Cana</p>
            <div className="text-xs text-gray-500 dark:text-dark-ocean-500">
              18.832631°N, 68.6057665°W
            </div>
          </div>
        </div>
      </div>
      
      {/* View in Maps Button */}
      <div className="absolute top-4 right-4">
        <a
          href="https://maps.app.goo.gl/M4uZ6ArHd6neZbUy8"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-ocean-900/25 backdrop-blur-md border border-ocean-700/40 hover:bg-ocean-800/35 hover:border-ocean-600/50 text-white font-semibold px-3 py-2 rounded-lg text-sm transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-ocean-700/50"
          style={{ color: 'rgb(255 255 255 / 1.0)' }}
        >
          View in Maps
        </a>
      </div>
      
      {/* Nearby Locations Info */}
      <div className="absolute bottom-4 left-4 bg-white/95 dark:bg-midnight-100/95 backdrop-blur-sm rounded-xl p-3 shadow-lg max-w-xs transition-colors duration-300">
        <h4 className="font-bold text-ocean-800 dark:text-dark-ocean-700 text-sm mb-2">Nearby</h4>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-dark-ocean-600">Airport:</span>
            <span className="text-ocean-600 dark:text-dark-ocean-500 font-medium">15 min</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-dark-ocean-600">Beach:</span>
            <span className="text-ocean-600 dark:text-dark-ocean-500 font-medium">Direct</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-dark-ocean-600">Hotels:</span>
            <span className="text-ocean-600 dark:text-dark-ocean-500 font-medium">2-3 min</span>
          </div>
        </div>
      </div>
    </div>
  );
}