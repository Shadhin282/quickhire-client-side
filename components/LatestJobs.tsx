import React from 'react';
import { ArrowRight } from 'lucide-react';
const latestJobs = [
{
  id: 1,
  title: 'Social Media Assistant',
  company: 'Nomad',
  location: 'Paris, France',
  tags: ['Full-Time', 'Marketing', 'Design'],
  logoColor: 'bg-emerald-100 text-emerald-600'
},
{
  id: 2,
  title: 'Social Media Assistant',
  company: 'Netlify',
  location: 'Paris, France',
  tags: ['Full-Time', 'Marketing', 'Design'],
  logoColor: 'bg-teal-100 text-teal-600'
},
{
  id: 3,
  title: 'Brand Designer',
  company: 'Dropbox',
  location: 'San Francisco, USA',
  tags: ['Full-Time', 'Marketing', 'Design'],
  logoColor: 'bg-blue-100 text-blue-600'
},
{
  id: 4,
  title: 'Brand Designer',
  company: 'Maze',
  location: 'San Francisco, USA',
  tags: ['Full-Time', 'Marketing', 'Design'],
  logoColor: 'bg-blue-600 text-white'
},
{
  id: 5,
  title: 'Interactive Developer',
  company: 'Terraform',
  location: 'Hamburg, Germany',
  tags: ['Full-Time', 'Marketing', 'Design'],
  logoColor: 'bg-cyan-100 text-cyan-600'
},
{
  id: 6,
  title: 'Interactive Developer',
  company: 'Udacity',
  location: 'Hamburg, Germany',
  tags: ['Full-Time', 'Marketing', 'Design'],
  logoColor: 'bg-cyan-500 text-white'
},
{
  id: 7,
  title: 'HR Manager',
  company: 'Packer',
  location: 'Lucern, Switzerland',
  tags: ['Full-Time', 'Marketing', 'Design'],
  logoColor: 'bg-red-100 text-red-500'
},
{
  id: 8,
  title: 'HR Manager',
  company: 'Webflow',
  location: 'Lucern, Switzerland',
  tags: ['Full-Time', 'Marketing', 'Design'],
  logoColor: 'bg-blue-600 text-white'
}];

const getTagStyle = (tag: string) => {
  switch (tag) {
    case 'Full-Time':
      return 'text-emerald-600 border-emerald-200 bg-emerald-50';
    case 'Marketing':
      return 'text-amber-600 border-amber-200 bg-amber-50';
    case 'Design':
      return 'text-primary border-primary/30 bg-primary/5';
    default:
      return 'text-gray-600 border-gray-200 bg-gray-50';
  }
};
export function LatestJobs() {
  return (
    <section className="py-20 bg-[#F9FAFB] relative overflow-hidden">
      {/* Decorative background lines */}
      <div className="absolute top-0 right-0 w-1/2 h-full border-l border-gray-200/50 -skew-x-12 translate-x-1/4 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-1/2 h-full border-r border-gray-200/50 skew-x-12 -translate-x-1/4 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-bold text-navy">
            Latest{' '}
            <span className="font-serif italic text-[#26A4FF] font-normal">
              jobs open
            </span>
          </h2>
          <a
            href="#"
            className="hidden sm:flex items-center text-[#4640DE] font-medium hover:underline">
            
            Show all jobs <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4">
          {latestJobs.map((job) =>
          <div
            key={job.id}
            className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center gap-4">
            
              <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl shrink-0 ${job.logoColor}`}>
              
                {/* Placeholder for logo icon */}
                <div className="w-6 h-6 border-2 border-current rounded-sm opacity-80"></div>
              </div>

              <div className='space-y-3'>
                <div className="flex-1">
                <h3 className="text-lg font-bold text-navy">{job.title}</h3>
                <p className="text-sm text-gray-500">
                  {job.company} · {job.location}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-4 sm:mt-0">
                {job.tags.map((tag) =>
              <span
                key={tag}
                className={`px-3 py-1 text-xs font-medium rounded-full border ${getTagStyle(tag)}`}>
                
                    {tag}
                  </span>
              )}
              </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}