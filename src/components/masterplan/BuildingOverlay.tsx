'use client';

import { motion } from 'framer-motion';
import { buildingCoordinates, polygonToSvgPoints, getAvailabilityColorClass } from './data/buildingCoordinates';
import { BuildingStats } from './hooks/useBuildingData';

interface BuildingOverlayProps {
  buildingData: Record<string, BuildingStats>;
  hoveredBuilding: string | null;
  selectedBuilding: string | null;
  onBuildingHover: (buildingId: string | null, event?: React.MouseEvent) => void;
  onBuildingClick: (buildingId: string) => void;
}

export default function BuildingOverlay({ 
  buildingData, 
  hoveredBuilding, 
  selectedBuilding,
  onBuildingHover,
  onBuildingClick 
}: BuildingOverlayProps) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {buildingCoordinates.map((building) => {
        const buildingStats = buildingData[building.id];
        const isHovered = hoveredBuilding === building.id;
        const isSelected = selectedBuilding === building.id;
        const hasData = !!buildingStats;
        
        // Color based on availability or default if no data
        const colorClass = hasData 
          ? getAvailabilityColorClass(buildingStats.availabilityRate)
          : 'fill-gray-300/30 stroke-gray-400';

        return (
          <g key={building.id}>
            {/* Building Area Polygon */}
            <motion.polygon
              points={polygonToSvgPoints(building.polygon)}
              className={`pointer-events-auto cursor-pointer transition-all duration-300 ${
                isHovered || isSelected
                  ? hasData 
                    ? getAvailabilityColorClass(buildingStats.availabilityRate).replace('/20', '/40').replace('stroke-', 'stroke-2 stroke-')
                    : 'fill-gray-400/50 stroke-2 stroke-gray-500'
                  : colorClass
              }`}
              strokeWidth={isHovered || isSelected ? "0.8" : "0.4"}
              onMouseEnter={(e) => onBuildingHover(building.id, e)}
              onMouseLeave={() => onBuildingHover(null)}
              onClick={() => onBuildingClick(building.id)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: Math.random() * 0.2 }}
            />
            
            {/* Building Label Circle */}
            <motion.circle
              cx={building.center.x}
              cy={building.center.y}
              r={isHovered || isSelected ? "3" : "2.5"}
              className={`pointer-events-none transition-all duration-300 ${
                isHovered || isSelected
                  ? 'fill-white stroke-2 stroke-ocean-600 drop-shadow-lg'
                  : 'fill-white/90 stroke-1 stroke-gray-600'
              }`}
              strokeWidth="0.5"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            />
            
            {/* Building Letter */}
            <motion.text
              x={building.center.x}
              y={building.center.y}
              textAnchor="middle"
              dominantBaseline="central"
              className={`pointer-events-none font-bold transition-all duration-300 ${
                isHovered || isSelected
                  ? 'text-[3.5px] fill-ocean-700'
                  : 'text-[3px] fill-gray-700'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              {building.id}
            </motion.text>
            
            {/* Availability indicator dot (if data available) */}
            {hasData && (
              <motion.circle
                cx={building.center.x + 4}
                cy={building.center.y - 3}
                r="1"
                className={`pointer-events-none ${
                  buildingStats.availabilityRate >= 70 ? 'fill-green-500' :
                  buildingStats.availabilityRate >= 40 ? 'fill-yellow-500' :
                  'fill-red-500'
                }`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              />
            )}
            
            {/* Hover glow effect */}
            {isHovered && (
              <motion.polygon
                points={polygonToSvgPoints(building.polygon)}
                className="pointer-events-none fill-white/20 stroke-white/40"
                strokeWidth="1.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}