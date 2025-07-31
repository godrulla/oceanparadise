'use client';

import { motion } from 'framer-motion';

export default function MasterplanLegend() {
  const legendItems = [
    {
      color: 'bg-green-500',
      label: 'High Availability',
      description: '70%+ units available',
      textColor: 'text-green-700'
    },
    {
      color: 'bg-yellow-500',
      label: 'Medium Availability',
      description: '40-69% units available',
      textColor: 'text-yellow-700'
    },
    {
      color: 'bg-red-500',
      label: 'Low Availability',
      description: '0-39% units available',
      textColor: 'text-red-700'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
    >
      <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
        <span className="w-1 h-5 bg-ocean-500 rounded-full mr-3"></span>
        Building Availability Legend
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        {legendItems.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 * index }}
            className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <div className={`w-4 h-4 ${item.color} rounded-full shadow-sm`}></div>
            <div className="flex-1">
              <div className={`font-medium text-sm ${item.textColor}`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-500">
                {item.description}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="bg-ocean-50 rounded-lg p-4 border border-ocean-100">
        <div className="flex items-start space-x-3">
          <div className="w-5 h-5 rounded-full bg-ocean-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <div className="w-2 h-2 bg-ocean-600 rounded-full"></div>
          </div>
          <div>
            <p className="text-sm text-ocean-800 font-medium mb-1">
              Interactive Building Map
            </p>
            <p className="text-xs text-ocean-600">
              Hover over any building letter to see quick stats, or click for detailed information and available units.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}