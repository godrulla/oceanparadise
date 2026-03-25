'use client';

import { motion } from 'framer-motion';
import { FaFilter, FaChevronLeft, FaChevronRight, FaSort } from 'react-icons/fa';
import { useState, useEffect, useMemo, Suspense, memo, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { allProperties } from '@/lib/data/properties';
import PropertyCard from '@/components/ui/PropertyCard';
import PropertySearch from '@/components/ui/PropertySearch';
import { useLanguage } from '@/contexts/LanguageContext';


// Memoized PropertyCard for better performance
const MemoizedPropertyCard = memo(PropertyCard);

function PropertiesPageContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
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
  const [sortBy, setSortBy] = useState('default');
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [propertiesPerPage] = useState(12);

  // Handle URL parameters for building filtering
  useEffect(() => {
    const building = searchParams.get('building');
    if (building) {
      setFilters(prev => ({
        ...prev,
        blocks: [building.toUpperCase()]
      }));
      setShowFilters(true); // Show filters to indicate filtering is active
    }
  }, [searchParams]);

  
  // Filter and sort properties client-side
  const filteredProperties = useMemo(() => {
    let filtered = allProperties;

    // Enhanced search filter with multi-criteria support
    if (searchQuery) {
      const query = searchQuery.toLowerCase().trim();
      
      // Check for complex multi-criteria searches
      const searchTerms = query.split(/\s+/);
      const hasMultipleTerms = searchTerms.length > 1;
      
      filtered = filtered.filter(property => {
        // For multi-term searches, check if ALL terms match
        if (hasMultipleTerms) {
          const propertyText = [
            property.name,
            property.id,
            property.block,
            `block ${property.block}`,
            property.type,
            property.type.replace('-', ' '),
            property.type.replace('-', ''),
            property.view,
            property.view.replace('-', ' '),
            `${property.view} view`,
            `floor ${property.floor}`,
            `${property.floor}st floor`,
            `${property.floor}nd floor`,
            `${property.floor}rd floor`,
            `${property.floor}th floor`,
            `first floor`,
            `second floor`,
            `third floor`,
            `fourth floor`,
            property.bathrooms === 1 ? '1 bathroom' : `${property.bathrooms} bathrooms`,
            `${property.bathrooms} bath`,
            ...property.features,
            property.description || ''
          ].join(' ').toLowerCase();
          
          // Special handling for floor numbers
          const floorMapping: { [key: string]: number } = {
            'first': 1, '1st': 1,
            'second': 2, '2nd': 2,
            'third': 3, '3rd': 3,
            'fourth': 4, '4th': 4
          };
          
          // Check if all search terms are found
          let allTermsMatch = true;
          
          for (const term of searchTerms) {
            let termMatches = false;
            
            // Check floor number matches
            if (floorMapping[term]) {
              termMatches = property.floor === floorMapping[term];
            }
            // Check direct floor number
            else if (/^\d+$/.test(term) && parseInt(term) <= 4) {
              termMatches = property.floor === parseInt(term);
            }
            // Check bedroom count variations
            else if (term === '1' || term === '2' || term === '3') {
              const bedroomCount = term;
              termMatches = property.type.includes(`${bedroomCount}-bedroom`) || 
                           (bedroomCount === '1' && property.type === 'studio') ||
                           (bedroomCount === '1' && property.type === 'penthouse'); // Penthouses are typically 1-bedroom
            }
            // Check for "bedroom" or "bed" terms
            else if (term === 'bedroom' || term === 'bed' || term === 'br') {
              termMatches = property.type.includes('bedroom') || property.type === 'penthouse';
            }
            // Check for penthouse
            else if (term === 'penthouse' || term === 'pent' || term === 'ph') {
              termMatches = property.type === 'penthouse';
            }
            // Check for studio
            else if (term === 'studio' || term === 'std') {
              termMatches = property.type === 'studio';
            }
            // General text search
            else {
              termMatches = propertyText.includes(term);
            }
            
            if (!termMatches) {
              allTermsMatch = false;
              break;
            }
          }
          
          return allTermsMatch;
        }
        
        // Single term search - original logic
        // Search in property name
        if (property.name.toLowerCase().includes(query)) return true;
        
        // Search in property ID
        if (property.id.toLowerCase().includes(query)) return true;
        
        // Search in block (including "Block X" format)
        if (property.block.toLowerCase().includes(query)) return true;
        if (`block ${property.block}`.toLowerCase().includes(query)) return true;
        
        // Search in property type (handle different formats)
        const typeVariations = [
          property.type,
          property.type.replace('-', ' '),
          property.type.replace('-', ''),
          property.type.charAt(0).toUpperCase() + property.type.slice(1).replace('-', ' ')
        ];
        if (typeVariations.some(type => type.toLowerCase().includes(query))) return true;
        
        // Search in view type
        const viewVariations = [
          property.view,
          property.view.replace('-', ' '),
          `${property.view} view`,
          property.view.charAt(0).toUpperCase() + property.view.slice(1).replace('-', ' ')
        ];
        if (viewVariations.some(view => view.toLowerCase().includes(query))) return true;
        
        // Search in floor
        const floorVariations = [
          `floor ${property.floor}`,
          `${property.floor}st floor`,
          `${property.floor}nd floor`,
          `${property.floor}rd floor`,
          `${property.floor}th floor`
        ];
        if (floorVariations.some(floor => floor.toLowerCase().includes(query))) return true;
        
        // Search in features
        if (property.features.some(feature => feature.toLowerCase().includes(query))) return true;
        
        // Search in description if available
        if (property.description && property.description.toLowerCase().includes(query)) return true;
        
        // Search in price range (if user types "$" or price numbers)
        if (query.includes('$') || /^\d+k?$/i.test(query)) {
          const numericQuery = query.replace(/[$,k]/gi, '');
          const priceInK = Math.round(property.price / 1000);
          if (priceInK.toString().includes(numericQuery)) return true;
        }
        
        // Search in size (if user types "m²" or size numbers)
        if (query.includes('m²') || query.includes('sqm') || (/^\d+$/i.test(query) && parseInt(query) < 1000)) {
          const numericQuery = query.replace(/[m²sqm\s]/gi, '');
          if (property.size.toString().includes(numericQuery)) return true;
        }
        
        return false;
      });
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

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'size-small':
          return a.size - b.size;
        case 'size-large':
          return b.size - a.size;
        case 'type-studio':
          return a.type.localeCompare(b.type);
        case 'type-penthouse':
          return b.type.localeCompare(a.type);
        case 'name-az':
          return a.name.localeCompare(b.name);
        case 'name-za':
          return b.name.localeCompare(a.name);
        case 'block-az':
          return a.block.localeCompare(b.block);
        case 'block-za':
          return b.block.localeCompare(a.block);
        case 'floor-low':
          return a.floor - b.floor;
        case 'floor-high':
          return b.floor - a.floor;
        case 'featured':
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
        case 'available':
          if (a.available && !b.available) return -1;
          if (!a.available && b.available) return 1;
          return 0;
        default:
          // Default sorting: featured first, then available, then by name
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          if (a.available && !b.available) return -1;
          if (!a.available && b.available) return 1;
          return a.name.localeCompare(b.name);
      }
    });

    return sorted;
  }, [searchQuery, filters, sortBy]);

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
    types: ['studio', '1-bedroom', '2-bedroom', 'penthouse'],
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

  // Reset to page 1 when filters or sorting change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters, sortBy]);


  const handleFilterChange = useCallback((key: string, value: string | number | boolean | string[] | number[]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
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
    setSortBy('default');
    setCurrentPage(1);
  }, [filterOptions]);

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
      {/* SEO Optimized Hero Section */}
      <section className="relative h-[45vh] supports-[height:1dvh]:h-[45dvh] bg-gradient-ocean flex items-center justify-center">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            {t.properties.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            {t.properties.subtitle}
          </motion.p>
          
          {/* Real-time Stats Bar - SEO Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-2xl mx-auto"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold tracking-tight">{propertyStats.totalUnits}</div>
              <div className="text-sm text-white/80">{t.properties.card.total || 'Total Units'}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold tracking-tight">{propertyStats.availableUnits}</div>
              <div className="text-sm text-white/80">{t.properties.card.available}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold tracking-tight">{propertyStats.preSoldPercentage}%</div>
              <div className="text-sm text-white/80">{t.properties.card.preSold || 'Pre-Sold'}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold tracking-tight">${Math.round(propertyStats.startingPrice / 1000)}K</div>
              <div className="text-sm text-white/80">{t.properties.card.starting}</div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="section-padding bg-silver-50">
        <div className="max-w-7xl mx-auto container-fluid">
          <div className="mb-8">
            {/* Enhanced Search Bar and Controls */}
            <div className="flex flex-col lg:flex-row gap-4 mb-6">
              <PropertySearch
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                placeholder={t.properties.search.placeholder}
                className="flex-1"
              />
              
              {/* Sort Dropdown */}
              <div className="relative">
                <FaSort className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 z-10" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full lg:w-64 pl-12 pr-10 py-3 border border-warm-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent bg-luxury-white appearance-none cursor-pointer"
                >
                  <option value="default">{t.properties.search.sort}: {t.properties.sort.default}</option>
                  <optgroup label="Price">
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </optgroup>
                  <optgroup label="Size">
                    <option value="size-small">Size: Smallest First</option>
                    <option value="size-large">Size: Largest First</option>
                  </optgroup>
                  <optgroup label="Property Type">
                    <option value="type-studio">Type: Studio to Penthouse</option>
                    <option value="type-penthouse">Type: Penthouse to Studio</option>
                  </optgroup>
                  <optgroup label="Name">
                    <option value="name-az">Name: A to Z</option>
                    <option value="name-za">Name: Z to A</option>
                  </optgroup>
                  <optgroup label="Building">
                    <option value="block-az">Block: A to J</option>
                    <option value="block-za">Block: J to A</option>
                  </optgroup>
                  <optgroup label="Floor">
                    <option value="floor-low">Floor: Low to High</option>
                    <option value="floor-high">Floor: High to Low</option>
                  </optgroup>
                  <optgroup label="Status">
                    <option value="featured">Featured First</option>
                    <option value="available">Available First</option>
                  </optgroup>
                </select>
                {/* Custom dropdown arrow */}
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-6 py-3 text-ocean-700 bg-ocean-100 border border-ocean-200 hover:bg-ocean-200 font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ocean-500 flex items-center gap-2 justify-center lg:justify-start"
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
                className="bg-luxury-white p-6 rounded-xl shadow-luxury border border-warm-gray-200 mb-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {/* Price Range */}
                  <div>
                    <label className="block text-sm font-medium text-warm-gray-700 mb-2">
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
                      <div className="flex justify-between text-xs text-warm-gray-500">
                        <span>${filters.priceRange[0]?.toLocaleString()}</span>
                        <span>${filters.priceRange[1]?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Size Range */}
                  <div>
                    <label className="block text-sm font-medium text-warm-gray-700 mb-2">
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
                      <div className="flex justify-between text-xs text-warm-gray-500">
                        <span>{filters.sizeRange[0]}m²</span>
                        <span>{filters.sizeRange[1]}m²</span>
                      </div>
                    </div>
                  </div>

                  {/* Property Type */}
                  <div>
                    <label className="block text-sm font-medium text-warm-gray-700 mb-2">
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
                              ? 'bg-ocean-700 text-white border-ocean-700'
                              : 'bg-luxury-white text-warm-gray-600 border-warm-gray-300 hover:border-ocean-600'
                          }`}
                        >
                          {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Blocks */}
                  <div>
                    <label className="block text-sm font-medium text-warm-gray-700 mb-2">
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
                              ? 'bg-ocean-700 text-white border-ocean-700'
                              : 'bg-luxury-white text-warm-gray-600 border-warm-gray-300 hover:border-ocean-600'
                          }`}
                        >
                          Block {block}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Floors */}
                  <div>
                    <label className="block text-sm font-medium text-warm-gray-700 mb-2">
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
                              ? 'bg-ocean-700 text-white border-ocean-700'
                              : 'bg-luxury-white text-warm-gray-600 border-warm-gray-300 hover:border-ocean-600'
                          }`}
                        >
                          Floor {floor}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Views */}
                  <div>
                    <label className="block text-sm font-medium text-warm-gray-700 mb-2">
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
                              ? 'bg-ocean-700 text-white border-ocean-700'
                              : 'bg-luxury-white text-warm-gray-600 border-warm-gray-300 hover:border-ocean-600'
                          }`}
                        >
                          {view.charAt(0).toUpperCase() + view.slice(1).replace('-', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bathrooms */}
                  <div>
                    <label className="block text-sm font-medium text-warm-gray-700 mb-2">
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
                              ? 'bg-ocean-700 text-white border-ocean-700'
                              : 'bg-luxury-white text-warm-gray-600 border-warm-gray-300 hover:border-ocean-600'
                          }`}
                        >
                          {bathrooms}+ Bath
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Special Features */}
                  <div>
                    <label className="block text-sm font-medium text-warm-gray-700 mb-2">
                      Special Features
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.availableOnly}
                          onChange={(e) => handleFilterChange('availableOnly', e.target.checked)}
                          className="mr-2 rounded accent-ocean-600"
                        />
                        <span className="text-sm">Available Only</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.featuredOnly}
                          onChange={(e) => handleFilterChange('featuredOnly', e.target.checked)}
                          className="mr-2 rounded accent-ocean-600"
                        />
                        <span className="text-sm">Featured Only</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.parkingOnly}
                          onChange={(e) => handleFilterChange('parkingOnly', e.target.checked)}
                          className="mr-2 rounded accent-ocean-600"
                        />
                        <span className="text-sm">Parking Included</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.balconyOnly}
                          onChange={(e) => handleFilterChange('balconyOnly', e.target.checked)}
                          className="mr-2 rounded accent-ocean-600"
                        />
                        <span className="text-sm">Private Balcony</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Filter Actions */}
                <div className="flex justify-between items-center mt-6 pt-6 border-t border-warm-gray-200">
                  <div className="text-sm text-warm-gray-600">
                    <span className="font-medium">{filteredProperties.length}</span> properties found
                  </div>
                  <button
                    onClick={clearFilters}
                    className="px-4 py-2 text-sm border border-warm-gray-300 text-warm-gray-600 rounded-lg hover:bg-warm-gray-50 transition-colors"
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
      <section className="section-padding bg-luxury-white">
        <div className="max-w-7xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
              <div>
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
                    ? 'Search Results - Uvero Alto Properties' 
                    : 'All Beachfront Properties - Ocean Paradise'}
                </h2>
                {sortBy !== 'default' && (
                  <div className="text-sm text-ocean-600 mt-1">
                    Sorted by: {sortBy.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4">
                <div className="text-lg text-warm-gray-600">
                  {filteredProperties.length} properties
                </div>
                {totalPages > 1 && (
                  <div className="text-sm text-warm-gray-500">
                    Page {currentPage} of {totalPages}
                  </div>
                )}
              </div>
            </div>

            {filteredProperties.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-warm-gray-400 text-xl mb-4">No properties found</div>
                <p className="text-warm-gray-600 mb-6">Try adjusting your search criteria or filters</p>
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
                    <MemoizedPropertyCard 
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
                          ? 'border-warm-gray-200 text-warm-gray-300 cursor-not-allowed'
                          : 'border-warm-gray-300 text-warm-gray-600 hover:bg-warm-gray-50'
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
                              ? 'bg-ocean-700 text-white border-ocean-700'
                              : pageNum === '...'
                              ? 'border-transparent text-warm-gray-400 cursor-default'
                              : 'border-warm-gray-300 text-warm-gray-600 hover:bg-warm-gray-50'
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
                          ? 'border-warm-gray-200 text-warm-gray-300 cursor-not-allowed'
                          : 'border-warm-gray-300 text-warm-gray-600 hover:bg-warm-gray-50'
                      }`}
                    >
                      <FaChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Results Summary */}
                <div className="text-center mt-8 text-sm text-warm-gray-500">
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

export default function PropertiesClient() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-ocean-600"></div>
    </div>}>
      <PropertiesPageContent />
    </Suspense>
  );
}