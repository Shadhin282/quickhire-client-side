/**
 * API Service Module
 * Centralized API calls for the client application
 */

import type {
  Job,
  Application,
  ApiResponse,
  LoginResponse,
  JobApplicationRequest,
} from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

/**
 * Fetch all jobs with optional filters
 */
export const fetchJobs = async (
  search?: string,
  category?: string,
  location?: string
): Promise<Job[]> => {
  try {
    const queryParams = new URLSearchParams();
    if (search) queryParams.append('search', search);
    if (category) queryParams.append('category', category);
    if (location) queryParams.append('location', location);

    const response = await fetch(
      `${API_URL}/jobs?${queryParams.toString()}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json() as ApiResponse<Job[]>;

    if (result.success) {
      return result.data || [];
    } else {
      throw new Error(result.message || 'Failed to fetch jobs');
    }
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
};

/**
 * Fetch a single job by ID
 */
export const fetchJobById = async (id: string): Promise<Job> => {
  try {
    const response = await fetch(`${API_URL}/jobs/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json() as ApiResponse<Job>;

    if (result.success) {
      return result.data;
    } else {
      throw new Error(result.message || 'Failed to fetch job');
    }
  } catch (error) {
    console.error('Error fetching job:', error);
    throw error;
  }
};

/**
 * Create a new job (Admin only)
 */
export const createJob = async (jobData: Partial<Job>): Promise<Job> => {
  try {
    const response = await fetch(`${API_URL}/jobs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json() as ApiResponse<Job>;

    if (result.success) {
      return result.data;
    } else {
      throw new Error(result.message || 'Failed to create job');
    }
  } catch (error) {
    console.error('Error creating job:', error);
    throw error;
  }
};

/**
 * Delete a job (Admin only)
 */
export const deleteJob = async (id: string): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}/jobs/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json() as ApiResponse<any>;

    if (!result.success) {
      throw new Error(result.message || 'Failed to delete job');
    }
  } catch (error) {
    console.error('Error deleting job:', error);
    throw error;
  }
};

/**
 * Apply for a job
 */
export const applyForJob = async (applicationData: JobApplicationRequest): Promise<Application> => {
  try {
    const response = await fetch(`${API_URL}/applications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(applicationData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json() as ApiResponse<Application>;

    if (result.success) {
      return result.data;
    } else {
      throw new Error(result.message || 'Failed to apply for job');
    }
  } catch (error) {
    console.error('Error applying for job:', error);
    throw error;
  }
};
