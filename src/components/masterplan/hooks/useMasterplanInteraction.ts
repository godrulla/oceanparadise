import { useState, useCallback } from 'react';

export function useMasterplanInteraction() {
  const [hoveredBuilding, setHoveredBuilding] = useState<string | null>(null);
  const [selectedBuilding, setSelectedBuilding] = useState<string | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<{ x: number; y: number } | null>(null);

  const handleBuildingHover = useCallback((buildingId: string | null, event?: React.MouseEvent) => {
    setHoveredBuilding(buildingId);
    
    if (buildingId && event) {
      // Calculate tooltip position based on mouse position
      const rect = event.currentTarget.getBoundingClientRect();
      setTooltipPosition({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top - 40 // Offset above cursor
      });
    } else {
      setTooltipPosition(null);
    }
  }, []);

  const handleBuildingClick = useCallback((buildingId: string) => {
    setSelectedBuilding(buildingId);
    setHoveredBuilding(null);
    setTooltipPosition(null);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedBuilding(null);
  }, []);

  const clearHover = useCallback(() => {
    setHoveredBuilding(null);
    setTooltipPosition(null);
  }, []);

  return {
    hoveredBuilding,
    selectedBuilding,
    tooltipPosition,
    handleBuildingHover,
    handleBuildingClick,
    closeModal,
    clearHover
  };
}