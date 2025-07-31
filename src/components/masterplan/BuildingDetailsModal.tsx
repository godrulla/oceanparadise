'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { FaBuilding, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import { BuildingStats } from './hooks/useBuildingData';
import { getAvailabilityStatusColor } from './data/buildingCoordinates';

interface BuildingDetailsModalProps {
  building: BuildingStats | null;
  isOpen: boolean;
  onClose: () => void;
  formatPrice: (price: number) => string;
}

export default function BuildingDetailsModal({ 
  building, 
  isOpen, 
  onClose,
  formatPrice 
}: BuildingDetailsModalProps) {
  if (!building) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-ocean-100 rounded-lg">
                  <FaBuilding className="text-ocean-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {building.name}
                  </h3>
                  <p className="text-sm text-gray-500">Click below to view available units</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors group"
              >
                <FaTimes className="text-gray-400 group-hover:text-gray-600" />
              </button>
            </div>

            <div className="space-y-5">
              {/* Availability Overview */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-5">
                <h4 className="font-semibold text-gray-700 mb-4 flex items-center">
                  <span className="w-1 h-4 bg-ocean-500 rounded-full mr-2"></span>
                  Availability Overview
                </h4>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-800">{building.total}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Total Units</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{building.available}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Available</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">{building.sold}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Sold</div>
                  </div>
                </div>
                
                {/* Availability Bar */}
                <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${building.availabilityRate}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`absolute left-0 top-0 h-full rounded-full ${
                      building.availabilityRate >= 70 ? 'bg-green-500' :
                      building.availabilityRate >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                  />
                </div>
                
                <div className="mt-3 flex justify-between items-center">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getAvailabilityStatusColor(building.availabilityRate)}`}>
                    {building.availabilityRate.toFixed(1)}% Available
                  </span>
                  <span className="text-xs text-gray-500">
                    {building.available} of {building.total} units
                  </span>
                </div>
              </div>

              {/* Price Range */}
              <div className="bg-gradient-to-br from-ocean-50 to-ocean-100 rounded-xl p-5">
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                  <span className="w-1 h-4 bg-ocean-500 rounded-full mr-2"></span>
                  Price Range
                </h4>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-500">Starting from</div>
                    <div className="text-lg font-bold text-ocean-700">
                      {formatPrice(building.priceRange.min)}
                    </div>
                  </div>
                  <div className="text-gray-400">—</div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">Up to</div>
                    <div className="text-lg font-bold text-ocean-700">
                      {formatPrice(building.priceRange.max)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Unit Types */}
              <div>
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                  <span className="w-1 h-4 bg-ocean-500 rounded-full mr-2"></span>
                  Available Unit Types
                </h4>
                <div className="flex flex-wrap gap-2">
                  {building.unitTypes.map((type) => (
                    <span
                      key={type}
                      className="px-3 py-1.5 bg-white border border-ocean-200 text-ocean-700 rounded-lg text-sm font-medium"
                    >
                      {type.split('-').map(word => 
                        word.charAt(0).toUpperCase() + word.slice(1)
                      ).join(' ')}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-2">
                <Link
                  href={`/properties?building=${building.id}`}
                  className="flex-1 bg-ocean-900/25 backdrop-blur-md border border-ocean-700/40 hover:bg-ocean-800/35 hover:border-ocean-600/50 text-white font-semibold text-center py-3 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-ocean-700/50 flex items-center justify-center space-x-2 group"
                  style={{ color: 'rgb(255 255 255 / 1.0)' }}
                  onClick={onClose}
                >
                  <span>View Available Units</span>
                  <FaExternalLinkAlt className="text-sm group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/#contact"
                  className="flex-1 bg-gray-100 text-gray-700 text-center py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                  onClick={onClose}
                >
                  Contact Agent
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}