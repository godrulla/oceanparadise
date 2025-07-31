import { useState, useEffect, useMemo } from 'react';
import properties from '../../../lib/data/properties.json';

export interface BuildingStats {
  id: string;
  name: string;
  total: number;
  available: number;
  sold: number;
  availabilityRate: number;
  priceRange: {
    min: number;
    max: number;
  };
  unitTypes: string[];
}

export function useBuildingData() {
  const [buildingData, setBuildingData] = useState<Record<string, BuildingStats>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Calculate building statistics from properties data
    const calculateBuildingStats = () => {
      const stats: Record<string, BuildingStats> = {};
      
      // Group properties by building block
      const buildingGroups = properties.reduce((groups, property) => {
        const block = property.block;
        if (!groups[block]) {
          groups[block] = [];
        }
        groups[block].push(property);
        return groups;
      }, {} as Record<string, typeof properties>);

      // Calculate stats for each building
      Object.entries(buildingGroups).forEach(([blockId, blockProperties]) => {
        const available = blockProperties.filter(p => p.available).length;
        const sold = blockProperties.length - available;
        const prices = blockProperties.map(p => p.price);
        const unitTypes = [...new Set(blockProperties.map(p => p.type))];

        stats[blockId] = {
          id: blockId,
          name: `Building ${blockId}`,
          total: blockProperties.length,
          available,
          sold,
          availabilityRate: (available / blockProperties.length) * 100,
          priceRange: {
            min: Math.min(...prices),
            max: Math.max(...prices)
          },
          unitTypes: unitTypes.sort()
        };
      });

      setBuildingData(stats);
      setIsLoading(false);
    };

    calculateBuildingStats();
  }, []);

  // Memoized helper functions
  const formatPrice = useMemo(() => (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  }, []);

  const getBuilding = (id: string): BuildingStats | undefined => {
    return buildingData[id];
  };

  const getAllBuildings = (): BuildingStats[] => {
    return Object.values(buildingData).sort((a, b) => a.id.localeCompare(b.id));
  };

  const getTotalStats = () => {
    const allBuildings = getAllBuildings();
    return {
      totalUnits: allBuildings.reduce((sum, b) => sum + b.total, 0),
      totalAvailable: allBuildings.reduce((sum, b) => sum + b.available, 0),
      totalSold: allBuildings.reduce((sum, b) => sum + b.sold, 0),
      overallAvailability: allBuildings.length > 0
        ? (allBuildings.reduce((sum, b) => sum + b.available, 0) / 
           allBuildings.reduce((sum, b) => sum + b.total, 0)) * 100
        : 0
    };
  };

  return {
    buildingData,
    isLoading,
    getBuilding,
    getAllBuildings,
    getTotalStats,
    formatPrice
  };
}