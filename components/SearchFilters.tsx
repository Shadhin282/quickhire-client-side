import React from 'react';
import {
  SearchIcon,
  MapPinIcon,
  GridIcon,
  ChevronDownIcon,
  XIcon } from
'lucide-react';
interface SearchFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedLocation: string;
  setSelectedLocation: (location: string) => void;
  categories: string[];
  locations: string[];
  resultCount: number;
}
export function SearchFilters({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedLocation,
  setSelectedLocation,
  categories,
  locations,
  resultCount
}: SearchFiltersProps) {
  const hasActiveFilters =
  searchQuery ||
  selectedCategory !== 'All Categories' ||
  selectedLocation !== 'All Locations';
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setSelectedLocation('All Locations');
  };
  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search job title or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-700 placeholder-gray-400" />
          
        </div>

        {/* Category Filter */}
        <div className="relative min-w-50">
          <GridIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full pl-12 pr-10 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-700 appearance-none bg-white cursor-pointer">
            
            {categories.map((category) =>
            <option key={category} value={category}>
                {category}
              </option>
            )}
          </select>
          <ChevronDownIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        {/* Location Filter */}
        <div className="relative min-w-50">
          <MapPinIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full pl-12 pr-10 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-700 appearance-none bg-white cursor-pointer">
            
            {locations.map((location) =>
            <option key={location} value={location}>
                {location}
              </option>
            )}
          </select>
          <ChevronDownIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Results count and clear filters */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <p className="text-sm text-gray-500">
          Showing <span className="font-semibold text-navy">{resultCount}</span>{' '}
          jobs
          {hasActiveFilters && ' matching your criteria'}
        </p>
        {hasActiveFilters &&
        <button
          onClick={clearFilters}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors">
          
            <XIcon className="w-4 h-4" />
            Clear filters
          </button>
        }
      </div>
    </div>);

}