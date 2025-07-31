'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import propertiesData from '@/lib/data/properties.json';

// --- Logic moved from properties.ts to fix import errors ---

interface Property {
  id: string;
  name: string;
  type: 'studio' | '1-bedroom' | '2-bedroom' | '3-bedroom' | 'penthouse';
  modelType?: 'compact-studio' | 'extended-studio' | 'standard-1br' | 'premium-1br' | 'corner-1br' | 'luxury-1br' | 'standard-2br' | 'corner-2br' | 'standard-penthouse' | 'premium-penthouse';
  price: number;
  size: number;
  floor: number;
  block: string;
  features: string[];
  images: string[];
  available: boolean;
  featured: boolean;
  description?: string;
  floorPlan?: string | string[];
  view: 'ocean' | 'garden' | 'pool' | 'partial-ocean';
  bathrooms: number;
  balcony: boolean;
  parking: boolean;
  pricePerSqm?: number;
  sqFt?: number;
  interestedParties?: number;
  estimatedROI?: number;
  cornerUnit?: boolean;
  floorPremium?: number;
  availableViews?: ('ocean' | 'garden' | 'pool' | 'partial-ocean')[];
}

interface BuildingData {
  total: number;
  available: number;
  sold: number;
  types: Set<string>;
  priceRange: { min: number; max: number };
  sizeRange: { min: number; max: number };
}

interface ProcessedBuildingData {
  total: number;
  available: number;
  sold: number;
  types: string[];
  priceRange: { min: number; max: number };
  sizeRange: { min: number; max: number };
}


const allProperties: Property[] = propertiesData as Property[];

const getBuildingStats = (): Record<string, ProcessedBuildingData> => {
  const buildingBreakdown = allProperties.reduce((acc, p) => {
    if (!acc[p.block]) {
      acc[p.block] = {
        total: 0,
        available: 0,
        sold: 0,
        types: new Set<string>(),
        priceRange: { min: Infinity, max: 0 },
        sizeRange: { min: Infinity, max: 0 }
      };
    }
    
    acc[p.block].total++;
    if (p.available) {
      acc[p.block].available++;
    } else {
      acc[p.block].sold++;
    }
    
    acc[p.block].types.add(p.type);
    acc[p.block].priceRange.min = Math.min(acc[p.block].priceRange.min, p.price);
    acc[p.block].priceRange.max = Math.max(acc[p.block].priceRange.max, p.price);
    acc[p.block].sizeRange.min = Math.min(acc[p.block].sizeRange.min, p.size);
    acc[p.block].sizeRange.max = Math.max(acc[p.block].sizeRange.max, p.size);
    
    return acc;
  }, {} as Record<string, BuildingData>);
  
  // Convert to ProcessedBuildingData with types as string[]
  const processedData: Record<string, ProcessedBuildingData> = {};
  Object.keys(buildingBreakdown).forEach(block => {
    const blockData = buildingBreakdown[block];
    processedData[block] = {
      ...blockData,
      types: Array.from(blockData.types)
    };
  });
  
  return processedData;
};

// --- End of moved logic ---

const staticBuildingData = {
  A: { name: 'Building A', link: '/properties?building=A', coords: { top: '28%', left: '50%' } },
  B: { name: 'Building B', link: '/properties?building=B', coords: { top: '49%', left: '50%' } },
  C: { name: 'Building C', link: '/properties?building=C', coords: { top: '55.5%', left: '35.6%' } },
  D: { name: 'Building D', link: '/properties?building=D', coords: { top: '77.7%', left: '33.8%' } },
  E: { name: 'Building E', link: '/properties?building=E', coords: { top: '84.4%', left: '22%' } },
  F: { name: 'Building F', link: '/properties?building=F', coords: { top: '62.2%', left: '18.1%' } },
  G: { name: 'Building G', link: '/properties?building=G', coords: { top: '50%', left: '10%' } },
  H: { name: 'Building H', link: '/properties?building=H', coords: { top: '42.2%', left: '28.1%' } },
  I: { name: 'Building I', link: '/properties?building=I', coords: { top: '20%', left: '18%' } },
  J: { name: 'Building J', link: '/properties?building=J', coords: { top: '14.4%', left: '31.1%' } },
};

interface BuildingInfo {
  name: string;
  link: string;
  coords: { top: string; left: string };
  units: number;
  available: number;
}

interface ClickableAreaProps {
  info: BuildingInfo;
}

const ClickableArea = ({ info }: ClickableAreaProps) => {
  const [isHovered, setIsHovered] = useState(false);

  if (!info) return null;

  return (
    <div 
      className="absolute z-10"
      style={{ top: info.coords.top, left: info.coords.left, transform: 'translate(-50%, -50%)' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        href={info.link}
        className="block w-10 h-10 rounded-full bg-cyan-400/30 hover:bg-cyan-400/50 transition-colors duration-200 cursor-pointer border-2 border-cyan-200"
        title={`Click to view ${info.name} units`}
      >
        <span className="sr-only">{info.name}</span>
      </Link>
      
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-white/20 min-w-40"
          >
            <h4 className="font-semibold text-gray-800 text-sm">{info.name}</h4>
            <p className="text-xs text-gray-600 mt-1">
              {info.available} of {info.units} units available
            </p>
            <p className="text-xs text-blue-600 mt-1">Click to view units</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function InteractiveMasterplan() {
  const buildingData = useMemo(() => {
    const buildingStats = getBuildingStats();
    return Object.keys(staticBuildingData).reduce((acc, block) => {
      const key = block as keyof typeof staticBuildingData;
      if (buildingStats[key]) {
        acc[key] = {
          ...staticBuildingData[key],
          units: buildingStats[key].total,
          available: buildingStats[key].available,
        };
      } else {
        acc[key] = {
          ...staticBuildingData[key],
          units: 0,
          available: 0,
        };
      }
      return acc;
    }, {} as Record<string, BuildingInfo>);
  }, []);

  return (
    <div className="relative w-full">
      <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl">
        <Image
          src="/Masterplan-marked.png"
          alt="Ocean Paradise Interactive Masterplan"
          fill
          className="object-cover"
          sizes="100vw"
        />
        
        {Object.keys(buildingData).map((building) => (
          <ClickableArea key={building} info={buildingData[building]} />
        ))}
        
      </div>
    </div>
  );
}
