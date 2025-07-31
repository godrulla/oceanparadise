// Single source of truth for building positions on the masterplan
// Coordinates are in percentages (0-100) for responsive scaling

export interface BuildingCoordinate {
  id: string;
  name: string;
  polygon: Array<[number, number]>; // Percentage coordinates [x, y]
  center: { x: number; y: number };  // Center point for label/focus
  labelOffset?: { x: number; y: number }; // Optional offset for label positioning
}

// Building coordinates based on the marked masterplan image
// These coordinates define larger, more accurate clickable areas
export const buildingCoordinates: BuildingCoordinate[] = [
  // Left complex buildings (3x2 grid layout)
  {
    id: 'C',
    name: 'Building C',
    polygon: [[15, 30], [30, 30], [30, 45], [15, 45]],
    center: { x: 22.5, y: 37.5 }
  },
  {
    id: 'D',
    name: 'Building D',
    polygon: [[15, 46], [30, 46], [30, 61], [15, 61]],
    center: { x: 22.5, y: 53.5 }
  },
  {
    id: 'E',
    name: 'Building E',
    polygon: [[15, 62], [30, 62], [30, 77], [15, 77]],
    center: { x: 22.5, y: 69.5 }
  },
  {
    id: 'F',
    name: 'Building F',
    polygon: [[31, 30], [46, 30], [46, 45], [31, 45]],
    center: { x: 38.5, y: 37.5 }
  },
  {
    id: 'H',
    name: 'Building H',
    polygon: [[31, 46], [46, 46], [46, 61], [31, 61]],
    center: { x: 38.5, y: 53.5 }
  },
  {
    id: 'I',
    name: 'Building I',
    polygon: [[31, 62], [46, 62], [46, 77], [31, 77]],
    center: { x: 38.5, y: 69.5 }
  },
  
  // Center building (large horizontal structure)
  {
    id: 'G',
    name: 'Building G',
    polygon: [[50, 40], [75, 40], [75, 65], [50, 65]],
    center: { x: 62.5, y: 52.5 }
  },
  
  // Right beachfront buildings
  {
    id: 'A',
    name: 'Building A',
    polygon: [[80, 25], [93, 25], [93, 45], [80, 45]],
    center: { x: 86.5, y: 35 }
  },
  {
    id: 'B',
    name: 'Building B',
    polygon: [[80, 50], [93, 50], [93, 70], [80, 70]],
    center: { x: 86.5, y: 60 }
  },
  
  // Top structure (smaller building)
  {
    id: 'J',
    name: 'Building J',
    polygon: [[42, 18], [55, 18], [55, 28], [42, 28]],
    center: { x: 48.5, y: 23 }
  }
];

// Helper function to convert polygon coordinates to SVG points string
export function polygonToSvgPoints(polygon: Array<[number, number]>): string {
  return polygon.map(([x, y]) => `${x},${y}`).join(' ');
}

// Helper function to get building by ID
export function getBuildingById(id: string): BuildingCoordinate | undefined {
  return buildingCoordinates.find(building => building.id === id);
}

// Get availability color class based on rate
export function getAvailabilityColorClass(rate: number): string {
  if (rate >= 70) return 'fill-green-500/20 stroke-green-600';
  if (rate >= 40) return 'fill-yellow-500/20 stroke-yellow-600';
  return 'fill-red-500/20 stroke-red-600';
}

// Get availability status color for badges
export function getAvailabilityStatusColor(rate: number): string {
  if (rate >= 70) return 'text-green-600 bg-green-100';
  if (rate >= 40) return 'text-yellow-600 bg-yellow-100';
  return 'text-red-600 bg-red-100';
}