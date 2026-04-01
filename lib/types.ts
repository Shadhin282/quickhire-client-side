/**
 * Centralized Type Definitions for QuickHire Client
 * Matches the server-side Prisma schema
 */

// Enums
export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

// User Type
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole | string;
  createdAt?: string;
  updatedAt?: string;
}

// Job Type
export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  type: string;
  description: string;
  shortDescription: string;
  requirements: string[];
  benefits: string[];
  salary: string;
  postedDate: string;
  logo: string;
  logoColor: string;
  tags: string[];
  createdAt?: string;
  updatedAt?: string;
}

// Application Type
export interface Application {
  id: string;
  jobId: string;
  job?: Job;
  name: string;
  email: string;
  phone: string;
  coverLetter: string;
  resumeLink: string;
  appliedAt?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiListResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  total?: number;
  page?: number;
  limit?: number;
}

// Component Props Types
export interface JobCardProps {
  job: Job;
  onApply?: (jobId: string) => void;
}

export interface SearchFiltersProps {
  onSearch?: (filters: JobFilters) => void;
}

export interface JobFilters {
  searchQuery: string;
  category: string;
  location: string;
  page?: number;
  limit?: number;
}

// Auth Types
export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

// Login/Register Request Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role?: UserRole | string;
}

// Login/Register Response Types
export interface LoginResponse {
  token: string;
  user: User;
}

// Job Application Request Type
export interface JobApplicationRequest {
  jobId: string;
  name: string;
  email: string;
  phone: string;
  coverLetter: string;
  resumeLink: string;
}
