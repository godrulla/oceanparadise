'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { BuildingStats } from './hooks/useBuildingData';

interface BuildingTooltipProps {
  building: BuildingStats | null;
  position: { x: number; y: number } | null;
  isVisible: boolean;
}

export default function BuildingTooltip({ building, position, isVisible }: BuildingTooltipProps) {
  if (!building || !position) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="absolute pointer-events-none z-20"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="bg-white/95 backdrop-blur-sm rounded-lg px-4 py-3 shadow-xl border border-gray-200">
            <div className="flex items-center space-x-2 mb-2">
              <h4 className="font-semibold text-gray-800">
                {building.name}
              </h4>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                building.availabilityRate >= 70 ? 'bg-green-100 text-green-700' :
                building.availabilityRate >= 40 ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {Math.round(building.availabilityRate)}% Available
              </span>
            </div>
            
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-sm font-semibold text-gray-700">{building.total}</div>
                <div className="text-xs text-gray-500">Total</div>
              </div>
              <div>
                <div className="text-sm font-semibold text-green-600">{building.available}</div>
                <div className="text-xs text-gray-500">Available</div>
              </div>
              <div>
                <div className="text-sm font-semibold text-red-600">{building.sold}</div>
                <div className="text-xs text-gray-500">Sold</div>
              </div>
            </div>
            
            <div className="mt-2 pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-600 text-center">Click for details</p>
            </div>
          </div>
          
          {/* Tooltip arrow */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-2">
            <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-white/95"></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}