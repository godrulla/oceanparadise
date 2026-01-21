'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { allProperties } from '@/lib/data/properties';
import { useLanguage } from '@/contexts/LanguageContext';

interface PropertySearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  placeholder?: string;
  className?: string;
}

interface SearchSuggestion {
  type: 'property' | 'block' | 'type' | 'view' | 'feature';
  value: string;
  label: string;
  count?: number;
}

export default function PropertySearch({
  searchQuery,
  onSearchChange,
  placeholder,
  className = ""
}: PropertySearchProps) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionRefs = useRef<(HTMLDivElement | null)[]>([]);
  
  const defaultPlaceholder = placeholder || t.properties.search.placeholder;

  // Generate comprehensive search suggestions
  const allSuggestions = useMemo(() => {
    const suggestions: SearchSuggestion[] = [];
    
    // Add natural language search examples
    const naturalLanguageExamples: SearchSuggestion[] = [
      { type: 'feature', value: '1 bedroom penthouse', label: '1 bedroom penthouse' },
      { type: 'feature', value: '2 bedroom first floor', label: '2 bedroom first floor' },
      { type: 'feature', value: '2 bedroom penthouse', label: '2 bedroom penthouse' },
      { type: 'view', value: 'ocean view', label: 'ocean view' },
      { type: 'view', value: 'pool view', label: 'pool view' },
      { type: 'feature', value: '3rd floor', label: '3rd floor' },
      { type: 'feature', value: 'first floor ocean view', label: 'first floor ocean view' },
      { type: 'feature', value: 'penthouse with pool view', label: 'penthouse with pool view' },
    ];
    
    // Add natural language examples first
    suggestions.push(...naturalLanguageExamples);
    
    // Get unique values and their counts
    const propertyNames = new Set<string>();
    const blocks = new Map<string, number>();
    const types = new Map<string, number>();
    const views = new Map<string, number>();
    const features = new Set<string>();

    allProperties.forEach(property => {
      // Property names
      propertyNames.add(property.name);
      
      // Blocks
      blocks.set(property.block, (blocks.get(property.block) || 0) + 1);
      
      // Types
      const typeLabel = property.type.charAt(0).toUpperCase() + property.type.slice(1).replace('-', ' ');
      types.set(typeLabel, (types.get(typeLabel) || 0) + 1);
      
      // Views
      const viewLabel = property.view.charAt(0).toUpperCase() + property.view.slice(1).replace('-', ' ');
      views.set(viewLabel, (views.get(viewLabel) || 0) + 1);
      
      // Features
      property.features.forEach(feature => features.add(feature));
    });

    // Add property name suggestions
    Array.from(propertyNames).forEach(name => {
      suggestions.push({
        type: 'property',
        value: name,
        label: name
      });
    });

    // Add block suggestions
    Array.from(blocks.entries()).forEach(([block, count]) => {
      suggestions.push({
        type: 'block',
        value: block,
        label: `Block ${block}`,
        count
      });
    });

    // Add type suggestions
    Array.from(types.entries()).forEach(([type, count]) => {
      suggestions.push({
        type: 'type',
        value: type.toLowerCase().replace(' ', '-'),
        label: type,
        count
      });
    });

    // Add view suggestions
    Array.from(views.entries()).forEach(([view, count]) => {
      suggestions.push({
        type: 'view',
        value: view.toLowerCase().replace(' ', '-'),
        label: `${view} View`,
        count
      });
    });

    // Add popular features
    const popularFeatures = Array.from(features)
      .filter(feature => feature.length > 3) // Filter out short/unclear features
      .slice(0, 10); // Limit to top 10 features

    popularFeatures.forEach(feature => {
      suggestions.push({
        type: 'feature',
        value: feature,
        label: feature
      });
    });

    return suggestions;
  }, []);

  // Filter suggestions based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = allSuggestions
      .filter(suggestion => 
        suggestion.label.toLowerCase().includes(query) ||
        suggestion.value.toLowerCase().includes(query)
      )
      .slice(0, 8); // Limit to 8 suggestions

    setSuggestions(filtered);
  }, [searchQuery, allSuggestions]);

  // Define handleSuggestionClick before useEffect that uses it
  const handleSuggestionClick = useCallback((suggestion: SearchSuggestion) => {
    onSearchChange(suggestion.label);
    setIsOpen(false);
    setHighlightedIndex(-1);
  }, [onSearchChange]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setHighlightedIndex(prev =>
            prev < suggestions.length - 1 ? prev + 1 : prev
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setHighlightedIndex(prev => prev > 0 ? prev - 1 : prev);
          break;
        case 'Enter':
          e.preventDefault();
          if (highlightedIndex >= 0 && highlightedIndex < suggestions.length) {
            handleSuggestionClick(suggestions[highlightedIndex]);
          }
          break;
        case 'Escape':
          setIsOpen(false);
          setHighlightedIndex(-1);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, suggestions, highlightedIndex, handleSuggestionClick]);

  // Scroll highlighted suggestion into view
  useEffect(() => {
    if (highlightedIndex >= 0 && suggestionRefs.current[highlightedIndex]) {
      suggestionRefs.current[highlightedIndex]?.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth'
      });
    }
  }, [highlightedIndex]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onSearchChange(value);
    setIsOpen(value.length > 0);
    setHighlightedIndex(-1);
  };

  const handleClearSearch = () => {
    onSearchChange('');
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'property': return '🏠';
      case 'block': return '🏢';
      case 'type': return '📐';
      case 'view': return '👁️';
      case 'feature': return '⭐';
      default: return '🔍';
    }
  };

  const getSuggestionTypeLabel = (type: string) => {
    switch (type) {
      case 'property': return 'Property';
      case 'block': return 'Building';
      case 'type': return 'Type';
      case 'view': return 'View';
      case 'feature': return 'Feature';
      default: return '';
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 z-10" />
        <input
          ref={inputRef}
          type="text"
          placeholder={defaultPlaceholder}
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          onBlur={() => {
            // Delay closing to allow clicks on suggestions
            setTimeout(() => setIsOpen(false), 200);
          }}
          className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent transition-all duration-200"
        />
        {searchQuery && (
          <button
            onClick={handleClearSearch}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Clear search"
          >
            <FaTimes />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {isOpen && (searchQuery.length > 0 ? suggestions.length > 0 : true) && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
          <div className="py-2">
            {searchQuery.length === 0 ? (
              // Show example searches when input is empty
              <>
                <div className="px-4 py-2 text-xs text-gray-500 uppercase tracking-wider">Try searching for:</div>
                {[
                  '1 bedroom penthouse',
                  '2 bedroom first floor', 
                  'ocean view',
                  'pool view',
                  '3rd floor',
                  'Block A',
                  'Studio'
                ].map((example) => (
                  <div
                    key={example}
                    onClick={() => {
                      onSearchChange(example);
                      setIsOpen(false);
                    }}
                    className="px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors text-gray-700"
                  >
                    <span className="text-sm">{example}</span>
                  </div>
                ))}
              </>
            ) : (
              // Show filtered suggestions
              suggestions.map((suggestion, index) => (
              <div
                key={`${suggestion.type}-${suggestion.value}`}
                ref={(el) => {
                  suggestionRefs.current[index] = el;
                }}
                onClick={() => handleSuggestionClick(suggestion)}
                className={`px-4 py-3 cursor-pointer flex items-center justify-between hover:bg-gray-50 transition-colors ${
                  index === highlightedIndex ? 'bg-ocean-50 border-l-2 border-ocean-500' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{getSuggestionIcon(suggestion.type)}</span>
                  <div>
                    <div className="font-medium text-gray-900">{suggestion.label}</div>
                    <div className="text-xs text-gray-500">
                      {getSuggestionTypeLabel(suggestion.type)}
                      {suggestion.count && ` • ${suggestion.count} properties`}
                    </div>
                  </div>
                </div>
                <FaSearch className="text-gray-300 text-sm" />
              </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}