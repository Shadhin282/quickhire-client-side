'use client';

import React, { useEffect, useState } from 'react';
import { BriefcaseIcon } from 'lucide-react';
import { SearchFilters } from '@/components/SearchFilters';
import { JobCard } from '@/components/JobCard';

// Interface for Job data from backend
interface Job {
  id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  description: string;
  [key: string]: any;
}

// Interface for filter parameters to send to backend
interface JobFilters {
  searchQuery: string;
  category: string;
  location: string;
  page?: number;
  limit?: number;
}

export default function JobListingsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalJobs, setTotalJobs] = useState(0);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  
  // Categories and locations
  const [categories, setCategories] = useState([
    'All Categories',
    'Technology',
    'Design',
    'Marketing',
    'Sales',
    'HR',
  ]);
  const [locations, setLocations] = useState([
    'All Locations',
    'New York',
    'San Francisco',
    'London',
    'Remote',
    'Tokyo',
  ]);

  // Fetch unique categories and locations from backend
  useEffect(() => {
    const fetchFiltersData = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        console.log('Fetching filters from:', apiUrl);
        
        const response = await fetch(`${apiUrl}/jobs`, { signal: AbortSignal.timeout(5000) });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success && result.data && result.data.length > 0) {
          // Extract unique categories and locations
          const uniqueCategories = ['All Categories', ...new Set(result.data.map((job: Job) => job.category))];
          const uniqueLocations = ['All Locations', ...new Set(result.data.map((job: Job) => job.location))];
          
          setCategories(uniqueCategories as string[]);
          setLocations(uniqueLocations as string[]);
        }
      } catch (err) {
        console.error('Error fetching filters:', err);
        // Keep default categories and locations if fetch fails
      }
    };

    fetchFiltersData();
  }, []);

  // Helper function to build filter object for backend API
  const buildFilters = (): JobFilters => {
    return {
      searchQuery: searchQuery,
      category: selectedCategory === 'All Categories' ? '' : selectedCategory,
      location: selectedLocation === 'All Locations' ? '' : selectedLocation,
      page: 1,
      limit: 9,
    };
  };

  // Fetch jobs from backend
  const fetchJobs = async (filters: JobFilters) => {
    try {
      setLoading(true);
      setError(null);

      const queryParams = new URLSearchParams();
      if (filters.searchQuery) queryParams.append('search', filters.searchQuery);
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.location) queryParams.append('location', filters.location);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      const url = `${apiUrl}/jobs?${queryParams.toString()}`;
      
      console.log('Fetching jobs from:', url);
      
      const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const result = await response.json();

      if (result.success && result.data) {
        setJobs(result.data);
        setTotalJobs(result.data.length);
      } else {
        setError(result.message || 'Failed to fetch jobs');
        setJobs([]);
        setTotalJobs(0);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      console.error('Error fetching jobs:', errorMsg);
      
      if (errorMsg.includes('Failed to fetch')) {
        setError('Cannot connect to backend. Make sure the backend server is running on port 3001.');
      } else if (errorMsg.includes('HTTP')) {
        setError(`Backend error: ${errorMsg}`);
      } else {
        setError('Failed to fetch jobs. Please check your connection and try again.');
      }
      
      setJobs([]);
      setTotalJobs(0);
    } finally {
      setLoading(false);
    }
  };

  // Fetch jobs when filters change
  useEffect(() => {
    const filters = buildFilters();
    fetchJobs(filters);
  }, [searchQuery, selectedCategory, selectedLocation]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setSelectedLocation('All Locations');
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Hero Section */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <BriefcaseIcon className="w-4 h-4" />
              {totalJobs}+ Open Positions
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-navy mb-4">
              Find Your{' '}
              <span className="font-serif italic text-primary font-normal">
                Dream Job
              </span>
            </h1>
            <p className="text-lg text-gray-600">
              Explore opportunities from top companies around the world. Your
              next career move starts here.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filters */}
        <SearchFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          categories={categories}
          locations={locations}
          resultCount={jobs.length}
        />

        {/* Loading State */}
        {loading && (
          <div className="text-center py-16">
            <div className="inline-block">
              <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            </div>
            <p className="text-gray-600 mt-4">Loading jobs...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center mb-8">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Job Grid */}
        {!loading && jobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          !loading && (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BriefcaseIcon className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">No jobs found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search or filter criteria to find more
                opportunities.
              </p>
              <button
                onClick={handleClearFilters}
                className="text-primary font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}