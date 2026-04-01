'use client';

import React, { useState, useEffect } from 'react';
import {
  Trash2Icon,
  PlusIcon,
  BuildingIcon,
  MapPinIcon,
  Loader2Icon,
} from 'lucide-react';
import { useToast } from '@/lib/toast';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  type: string;
  description: string;
  shortDescription?: string;
  salary?: string;
  logo?: string;
  logoColor?: string;
  requirements?: string[];
  benefits?: string[];
  tags?: string[];
  postedDate?: string;
}

interface FormData {
  title: string;
  company: string;
  location: string;
  category: string;
  type: string;
  description: string;
  shortDescription: string;
  salary: string;
  requirements: string;
  benefits: string;
}

const CATEGORIES = ['Technology', 'Design', 'Marketing', 'Sales', 'HR'];
const LOCATIONS = ['New York', 'San Francisco', 'London', 'Remote', 'Tokyo'];
const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance'];

export default function AdminDashboard() {
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    title: '',
    company: '',
    location: LOCATIONS[0],
    category: CATEGORIES[0],
    type: JOB_TYPES[0],
    description: '',
    shortDescription: '',
    salary: '',
    requirements: 'Requirement 1\nRequirement 2',
    benefits: 'Benefit 1\nBenefit 2',
  });

  // Fetch jobs from backend
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      const response = await fetch(`${apiUrl}/jobs`);
      const result = await response.json();

      if (result.success && result.data) {
        setJobs(result.data);
      } else {
        showToast('Failed to fetch jobs', 'error');
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
      showToast('Error: Could not connect to backend', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Fetch jobs on mount
  useEffect(() => {
    fetchJobs();
  }, []);

  // Handle form input change
  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission - Create Job
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim()) {
      showToast('Job title is required', 'warning');
      return;
    }
    if (!formData.company.trim()) {
      showToast('Company name is required', 'warning');
      return;
    }
    if (!formData.description.trim()) {
      showToast('Job description is required', 'warning');
      return;
    }

    try {
      setSubmitting(true);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      const token = localStorage.getItem('token');

      if (!token) {
        showToast('Authentication token not found. Please login again.', 'error');
        return;
      }

      // Parse requirements and benefits from textarea
      const requirements = formData.requirements
        .split('\n')
        .map((r) => r.trim())
        .filter((r) => r.length > 0);

      const benefits = formData.benefits
        .split('\n')
        .map((b) => b.trim())
        .filter((b) => b.length > 0);

      const jobData = {
        title: formData.title,
        company: formData.company,
        location: formData.location,
        category: formData.category,
        type: formData.type,
        description: formData.description,
        shortDescription:
          formData.shortDescription ||
          (formData.description.length > 100
            ? formData.description.substring(0, 100) + '...'
            : formData.description),
        salary: formData.salary || 'Not specified',
        requirements: requirements.length > 0 ? requirements : [''],
        benefits: benefits.length > 0 ? benefits : [''],
        tags: [formData.category],
        logo: formData.company.charAt(0).toUpperCase(),
        logoColor: '#3B82F6',
        postedDate: new Date().toISOString().split('T')[0],
      };

      const response = await fetch(`${apiUrl}/jobs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token,
        },
        body: JSON.stringify(jobData),
      });

      const result = await response.json();

      if (result.success) {
        showToast('Job created successfully!', 'success');
        setJobs([...jobs, result.data]);
        setIsAdding(false);
        // Reset form
        setFormData({
          title: '',
          company: '',
          location: LOCATIONS[0],
          category: CATEGORIES[0],
          type: JOB_TYPES[0],
          description: '',
          shortDescription: '',
          salary: '',
          requirements: 'Requirement 1\nRequirement 2',
          benefits: 'Benefit 1\nBenefit 2',
        });
      } else {
        showToast(result.message || 'Failed to create job', 'error');
      }
    } catch (error) {
      console.error('Error creating job:', error);
      showToast('Error: Failed to create job', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle delete job
  const handleDeleteJob = async (jobId: string) => {
    try {
      setDeleting(jobId);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      const token = localStorage.getItem('token');

      if (!token) {
        showToast('Authentication token not found. Please login again.', 'error');
        setDeleting(null);
        return;
      }

      const response = await fetch(`${apiUrl}/jobs/${jobId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': token,
        },
      });

      const result = await response.json();

      if (result.success) {
        showToast('Job deleted successfully!', 'success');
        setJobs(jobs.filter((j) => j.id !== jobId));
      } else {
        showToast(result.message || 'Failed to delete job', 'error');
      }
    } catch (error) {
      console.error('Error deleting job:', error);
      showToast('Error: Failed to delete job', 'error');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-navy">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Manage job listings. Total: {jobs.length} jobs
            </p>
          </div>
          <button
            onClick={() => setIsAdding(!isAdding)}
            disabled={submitting || deleting !== null}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
          >
            {isAdding ? (
              <>
                <PlusIcon className="w-5 h-5" /> Cancel
              </>
            ) : (
              <>
                <PlusIcon className="w-5 h-5" /> Add New Job
              </>
            )}
          </button>
        </div>

        {/* Add Job Form */}
        {isAdding && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8 animate-in fade-in slide-in-from-top-4">
            <h2 className="text-xl font-bold text-navy mb-6">
              Create New Job Listing
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Job Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Job Title *
                  </label>
                  <input
                    required
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                    placeholder="e.g. Senior Frontend Developer"
                  />
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Company Name *
                  </label>
                  <input
                    required
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                    placeholder="e.g. Acme Corp"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Location
                  </label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Job Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Employment Type
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white"
                  >
                    {JOB_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Salary */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Salary Range
                  </label>
                  <input
                    type="text"
                    name="salary"
                    value={formData.salary}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                    placeholder="e.g. $80k - $100k"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Full Description *
                </label>
                <textarea
                  required
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none"
                  placeholder="Describe the role, responsibilities, and ideal candidate..."
                />
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Short Description (Optional - Auto-generated if empty)
                </label>
                <input
                  type="text"
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  placeholder="Brief summary of the job"
                />
              </div>

              {/* Requirements */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Requirements (One per line)
                </label>
                <textarea
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none"
                  placeholder="5+ years of experience&#10;TypeScript proficiency"
                />
              </div>

              {/* Benefits */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Benefits (One per line)
                </label>
                <textarea
                  name="benefits"
                  value={formData.benefits}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none"
                  placeholder="Health insurance&#10;401k matching"
                />
              </div>

              {/* Form Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  disabled={submitting}
                  className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {submitting && <Loader2Icon className="w-4 h-4 animate-spin" />}
                  {submitting ? 'Publishing...' : 'Publish Job'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Jobs List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div>
                <Loader2Icon className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
                <p className="text-gray-600">Loading jobs...</p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-sm font-medium text-gray-500">
                    <th className="px-6 py-4">Job Title</th>
                    <th className="px-6 py-4">Company</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {jobs.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-12 text-center text-gray-500"
                      >
                        No jobs found. Click "Add New Job" to create one.
                      </td>
                    </tr>
                  ) : (
                    jobs.map((job) => (
                      <tr
                        key={job.id}
                        className="hover:bg-gray-50/50 transition-colors group"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 bg-blue-100 text-blue-600">
                              {job.logo || job.company.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-semibold text-navy">
                                {job.title}
                              </div>
                              <div className="text-xs text-gray-500 mt-0.5">
                                {job.type}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 text-gray-600 text-sm">
                            <BuildingIcon className="w-4 h-4 text-gray-400" />
                            {job.company}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 text-gray-600 text-sm">
                            <MapPinIcon className="w-4 h-4 text-gray-400" />
                            {job.location}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                            {job.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDeleteJob(job.id)}
                            disabled={deleting === job.id}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 disabled:opacity-50"
                            title="Delete Job"
                          >
                            {deleting === job.id ? (
                              <Loader2Icon className="w-5 h-5 animate-spin" />
                            ) : (
                              <Trash2Icon className="w-5 h-5" />
                            )}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}