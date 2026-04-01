import React from 'react';

import { MapPinIcon, ClockIcon, ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';
import type { Job } from '@/lib/types';

interface JobCardProps {
  job: Job;
}
const getTagColor = (tag: string) => {
  switch (tag) {
    case 'Marketing':
      return 'bg-amber-50 text-amber-600 border-amber-200';
    case 'Design':
      return 'bg-purple-50 text-purple-600 border-purple-200';
    case 'Business':
      return 'bg-blue-50 text-blue-600 border-blue-200';
    case 'Technology':
      return 'bg-green-50 text-green-600 border-green-200';
    default:
      return 'bg-gray-50 text-gray-600 border-gray-200';
  }
};
export function JobCard({ job }: JobCardProps) {
  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group block border border-gray-100 rounded-xl p-6 bg-white hover:shadow-lg hover:border-primary/20 transition-all duration-200">
      
      <div className="flex justify-between items-start mb-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${job.logoColor}`}>
          
          {job.logo}
        </div>
        <span className="px-3 py-1.5 text-xs font-medium text-[#4640DE] border border-[#4640DE]/30 rounded-full bg-primary/5">
          {job.type}
        </span>
      </div>

      <h3 className="text-lg font-bold text-navy mb-2 group-hover:text-primary transition-colors">
        {job.title}
      </h3>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <span className="font-medium text-gray-700">{job.company}</span>
        <span className="flex items-center gap-1">
          <MapPinIcon className="w-3.5 h-3.5" />
          {job.location}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {job.shortDescription}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div className="flex flex-wrap gap-2">
          {job.tags.slice(0, 2).map((tag) =>
          <span
            key={tag}
            className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getTagColor(tag)}`}>
            
              {tag}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-400 group-hover:text-primary transition-colors">
          <ClockIcon className="w-3.5 h-3.5" />
          {job.postedDate}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
        View Details
        <ArrowRightIcon className="w-4 h-4" />
      </div>
    </Link>);

}