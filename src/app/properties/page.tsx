'use client';

import { motion } from 'framer-motion';
import { FaFilter, FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useState, useEffect, useMemo } from 'react';
import { allProperties } from '@/lib/data/properties';
import PropertyCard from '@/components/ui/PropertyCard';


export default function PropertiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    priceRange: [100000, 2000000] as [number, number],
    sizeRange: [40, 250] as [number, number],
    blocks: [] as string[],
    types: [] as string[],
    floors: [] as number[],
    views: [] as string[],
    bathrooms: [] as number[],
    availableOnly: false,
    featuredOnly: false,
    parkingOnly: false,
    balconyOnly: false
  });
  const [showFilters, setShowFilters] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [propertiesPerPage] = useState(12);

  
  // Filter properties client-side
  const filteredProperties = useMemo(() => {
    let filtered = allProperties;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(property =>
        property.name.toLowerCase().includes(query) ||
        property.id.toLowerCase().includes(query) ||
        property.block.toLowerCase().includes(query) ||
        property.description?.toLowerCase().includes(query) ||
        property.features.some(feature => feature.toLowerCase().includes(query))
      );
    }

    // Apply all filters
    filtered = filtered.filter(property => {
      if (filters.availableOnly && !property.available) return false;
      if (filters.featuredOnly && !property.featured) return false;
      if (filters.parkingOnly && !property.parking) return false;
      if (filters.balconyOnly && !property.balcony) return false;
      
      if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) return false;
      if (property.size < filters.sizeRange[0] || property.size > filters.sizeRange[1]) return false;
      
      if (filters.blocks.length > 0 && !filters.blocks.includes(property.block)) return false;
      if (filters.types.length > 0 && !filters.types.includes(property.type)) return false;
      if (filters.floors.length > 0 && !filters.floors.includes(property.floor)) return false;
      if (filters.views.length > 0 && !filters.views.includes(property.view)) return false;
      if (filters.bathrooms.length > 0 && !filters.bathrooms.includes(property.bathrooms)) return false;
      
      return true;
    });

    return filtered;
  }, [searchQuery, filters]);

  // Static filter options and stats
  const propertyStats = useMemo(() => {
    const total = allProperties.length;
    const availableProperties = allProperties.filter(p => p.available);
    const available = availableProperties.length;
    const sold = total - available;
    const startingPrice = availableProperties.length > 0 
      ? Math.min(...availableProperties.map(p => p.price))
      : 0;
    
    return {
      totalUnits: total,
      availableUnits: available,
      soldUnits: sold,
      preSoldPercentage: Math.round((sold / total) * 100),
      startingPrice,
      availabilityStatus: available === 0 ? 'sold_out' : 'available'
    };
  }, []);
  
  const filterOptions = useMemo(() => ({
    blocks: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
    types: ['studio', '1-bedroom', '2-bedroom', '3-bedroom', 'penthouse'],
    floors: [1, 2, 3, 4],
    views: ['ocean', 'pool', 'garden', 'partial-ocean'],
    priceRange: { min: 100000, max: 2000000 },
    sizeRange: { min: 40, max: 250 }
  }), [])

  // Pagination calculations
  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);
  const paginatedProperties = useMemo(() => {
    const startIndex = (currentPage - 1) * propertiesPerPage;
    const endIndex = startIndex + propertiesPerPage;
    return filteredProperties.slice(startIndex, endIndex);
  }, [filteredProperties, currentPage, propertiesPerPage]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters]);


  const handleFilterChange = (key: string, value: string | number | boolean | string[] | number[]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      priceRange: [filterOptions.priceRange.min, filterOptions.priceRange.max],
      sizeRange: [filterOptions.sizeRange.min, filterOptions.sizeRange.max],
      blocks: [],
      types: [],
      floors: [],
      views: [],
      bathrooms: [],
      availableOnly: false,
      featuredOnly: false,
      parkingOnly: false,
      balconyOnly: false
    });
    setSearchQuery('');
    setCurrentPage(1);
  };

  // Pagination functions
  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  // Helper function to get page numbers for pagination
  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots.filter((item, index, arr) => arr.indexOf(item) === index);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] bg-gradient-to-r from-ocean-900 to-ocean-700 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            Available Properties
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            Discover your perfect luxury residence from our {propertyStats.totalUnits} exclusive properties
          </motion.p>
          
          {/* Real-time Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-2xl mx-auto"
          >
            <div className="text-center">
              <div className="text-2xl font-bold">{propertyStats.totalUnits}</div>
              <div className="text-sm text-white/80">Total Units</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{propertyStats.availableUnits}</div>
              <div className="text-sm text-white/80">Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{propertyStats.preSoldPercentage}%</div>
              <div className="text-sm text-white/80">Pre-Sold</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">${Math.round(propertyStats.startingPrice / 1000)}K</div>
              <div className="text-sm text-white/80">Starting Price</div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-fluid">
          <div className="mb-8">
            {/* Search Bar */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search properties by name, block, or features..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-6 py-3 bg-ocean-600 text-white rounded-lg hover:bg-ocean-700 transition-colors flex items-center gap-2"
              >
                <FaFilter />
                Filters
              </button>
            </div>

            {/* Filter Panel */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white p-6 rounded-lg shadow-md border mb-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {/* Price Range */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price Range
                    </label>
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="range"
                          min={filterOptions.priceRange.min}
                          max={filterOptions.priceRange.max}
                          value={filters.priceRange[0]}
                          onChange={(e) => handleFilterChange('priceRange', [Number(e.target.value), filters.priceRange[1]])}
                          className="flex-1"
                        />
                        <input
                          type="range"
                          min={filterOptions.priceRange.min}
                          max={filterOptions.priceRange.max}
                          value={filters.priceRange[1]}
                          onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], Number(e.target.value)])}
                          className="flex-1"
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>${filters.priceRange[0]?.toLocaleString()}</span>
                        <span>${filters.priceRange[1]?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Size Range */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Size (m²)
                    </label>
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="range"
                          min={filterOptions.sizeRange.min}
                          max={filterOptions.sizeRange.max}
                          value={filters.sizeRange[0]}
                          onChange={(e) => handleFilterChange('sizeRange', [Number(e.target.value), filters.sizeRange[1]])}
                          className="flex-1"
                        />
                        <input
                          type="range"
                          min={filterOptions.sizeRange.min}
                          max={filterOptions.sizeRange.max}
                          value={filters.sizeRange[1]}
                          onChange={(e) => handleFilterChange('sizeRange', [filters.sizeRange[0], Number(e.target.value)])}
                          className="flex-1"
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{filters.sizeRange[0]}m²</span>
                        <span>{filters.sizeRange[1]}m²</span>
                      </div>
                    </div>
                  </div>

                  {/* Property Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Property Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {filterOptions.types.map((type: string) => (
                        <button
                          key={type}
                          onClick={() => {
                            const newTypes = filters.types.includes(type)
                              ? filters.types.filter(t => t !== type)
                              : [...filters.types, type];
                            handleFilterChange('types', newTypes);
                          }}
                          className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                            filters.types.includes(type)
                              ? 'bg-ocean-600 text-white border-ocean-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-ocean-600'
                          }`}
                        >
                          {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Blocks */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Building Blocks
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {filterOptions.blocks.map((block: string) => (
                        <button
                          key={block}
                          onClick={() => {
                            const newBlocks = filters.blocks.includes(block)
                              ? filters.blocks.filter(b => b !== block)
                              : [...filters.blocks, block];
                            handleFilterChange('blocks', newBlocks);
                          }}
                          className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                            filters.blocks.includes(block)
                              ? 'bg-ocean-600 text-white border-ocean-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-ocean-600'
                          }`}
                        >
                          Block {block}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Floors */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Floor Level
                    </label>
                    <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                      {filterOptions.floors.map((floor: number) => (
                        <button
                          key={floor}
                          onClick={() => {
                            const newFloors = filters.floors.includes(floor)
                              ? filters.floors.filter(f => f !== floor)
                              : [...filters.floors, floor];
                            handleFilterChange('floors', newFloors);
                          }}
                          className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                            filters.floors.includes(floor)
                              ? 'bg-ocean-600 text-white border-ocean-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-ocean-600'
                          }`}
                        >
                          Floor {floor}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Views */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      View Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {filterOptions.views.map((view: string) => (
                        <button
                          key={view}
                          onClick={() => {
                            const newViews = filters.views.includes(view)
                              ? filters.views.filter(v => v !== view)
                              : [...filters.views, view];
                            handleFilterChange('views', newViews);
                          }}
                          className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                            filters.views.includes(view)
                              ? 'bg-ocean-600 text-white border-ocean-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-ocean-600'
                          }`}
                        >
                          {view.charAt(0).toUpperCase() + view.slice(1).replace('-', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bathrooms */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bathrooms
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 4].map((bathrooms: number) => (
                        <button
                          key={bathrooms}
                          onClick={() => {
                            const newBathrooms = filters.bathrooms.includes(bathrooms)
                              ? filters.bathrooms.filter(b => b !== bathrooms)
                              : [...filters.bathrooms, bathrooms];
                            handleFilterChange('bathrooms', newBathrooms);
                          }}
                          className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                            filters.bathrooms.includes(bathrooms)
                              ? 'bg-ocean-600 text-white border-ocean-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-ocean-600'
                          }`}
                        >
                          {bathrooms}+ Bath
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Special Features */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Features
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.availableOnly}
                          onChange={(e) => handleFilterChange('availableOnly', e.target.checked)}
                          className="mr-2 rounded"
                        />
                        <span className="text-sm">Available Only</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.featuredOnly}
                          onChange={(e) => handleFilterChange('featuredOnly', e.target.checked)}
                          className="mr-2 rounded"
                        />
                        <span className="text-sm">Featured Only</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.parkingOnly}
                          onChange={(e) => handleFilterChange('parkingOnly', e.target.checked)}
                          className="mr-2 rounded"
                        />
                        <span className="text-sm">Parking Included</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.balconyOnly}
                          onChange={(e) => handleFilterChange('balconyOnly', e.target.checked)}
                          className="mr-2 rounded"
                        />
                        <span className="text-sm">Private Balcony</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Filter Actions */}
                <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">{filteredProperties.length}</span> properties found
                  </div>
                  <button
                    onClick={clearFilters}
                    className="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-ocean-800">
                {searchQuery || 
                 filters.blocks.length > 0 ||
                 filters.types.length > 0 ||
                 filters.floors.length > 0 ||
                 filters.views.length > 0 ||
                 filters.bathrooms.length > 0 ||
                 filters.availableOnly ||
                 filters.featuredOnly ||
                 filters.parkingOnly ||
                 filters.balconyOnly ||
                 (filters.priceRange[0] !== filterOptions.priceRange.min || filters.priceRange[1] !== filterOptions.priceRange.max) ||
                 (filters.sizeRange[0] !== filterOptions.sizeRange.min || filters.sizeRange[1] !== filterOptions.sizeRange.max)
                  ? 'Search Results' 
                  : 'All Properties'}
              </h2>
              <div className="flex items-center gap-4">
                <div className="text-lg text-gray-600">
                  {filteredProperties.length} properties
                </div>
                {totalPages > 1 && (
                  <div className="text-sm text-gray-500">
                    Page {currentPage} of {totalPages}
                  </div>
                )}
              </div>
            </div>

            {filteredProperties.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-xl mb-4">No properties found</div>
                <p className="text-gray-600 mb-6">Try adjusting your search criteria or filters</p>
                <button
                  onClick={clearFilters}
                  className="btn-primary"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {paginatedProperties.map((property, index) => (
                    <PropertyCard 
                      key={property.id} 
                      property={property} 
                      index={index} 
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center mt-12 gap-2">
                    <button
                      onClick={goToPreviousPage}
                      disabled={currentPage === 1}
                      className={`p-2 rounded-lg border transition-colors ${
                        currentPage === 1
                          ? 'border-gray-300 text-gray-400 cursor-not-allowed'
                          : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <FaChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex gap-1">
                      {getPageNumbers().map((pageNum, index) => (
                        <button
                          key={index}
                          onClick={() => typeof pageNum === 'number' && goToPage(pageNum)}
                          disabled={pageNum === '...'}
                          className={`px-4 py-2 rounded-lg border transition-colors ${
                            pageNum === currentPage
                              ? 'bg-ocean-600 text-white border-ocean-600'
                              : pageNum === '...'
                              ? 'border-transparent text-gray-400 cursor-default'
                              : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={goToNextPage}
                      disabled={currentPage === totalPages}
                      className={`p-2 rounded-lg border transition-colors ${
                        currentPage === totalPages
                          ? 'border-gray-300 text-gray-400 cursor-not-allowed'
                          : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <FaChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Results Summary */}
                <div className="text-center mt-8 text-sm text-gray-600">
                  Showing {((currentPage - 1) * propertiesPerPage) + 1}-{Math.min(currentPage * propertiesPerPage, filteredProperties.length)} of {filteredProperties.length} properties
                </div>
              </>
            )}
          </motion.div>

        </div>
      </section>

    </div>
  );
}