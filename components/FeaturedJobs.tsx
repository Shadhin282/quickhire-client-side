import React from 'react';
import { ArrowRight } from 'lucide-react';
const featuredJobs = [
{
  id: 1,
  title: 'Email Marketing',
  company: 'Revolut',
  location: 'Madrid, Spain',
  desc: 'Revolut is looking for Email Marketing to help team ma...',
  tags: ['Marketing', 'Design'],
  logo: 'R',
  logoColor: 'bg-black text-white'
},
{
  id: 2,
  title: 'Brand Designer',
  company: 'Dropbox',
  location: 'San Francisco, US',
  desc: 'Dropbox is looking for Brand Designer to help the team t...',
  tags: ['Design', 'Business'],
  logo: '❖',
  logoColor: 'bg-blue-600 text-white text-xl'
},
{
  id: 3,
  title: 'Email Marketing',
  company: 'Pitch',
  location: 'Berlin, Germany',
  desc: 'Pitch is looking for Customer Manager to join marketing t...',
  tags: ['Marketing'],
  logo: 'P',
  logoColor: 'bg-black text-white'
},
{
  id: 4,
  title: 'Visual Designer',
  company: 'Blinkist',
  location: 'Granada, Spain',
  desc: 'Blinkist is looking for Visual Designer to help team desi...',
  tags: ['Design'],
  logo: 'B',
  logoColor: 'bg-green-500 text-white'
},
{
  id: 5,
  title: 'Product Designer',
  company: 'ClassPass',
  location: 'Manchester, UK',
  desc: 'ClassPass is looking for Product Designer to help us...',
  tags: ['Marketing', 'Design'],
  logo: 'C',
  logoColor: 'bg-blue-500 text-white'
},
{
  id: 6,
  title: 'Lead Designer',
  company: 'Canva',
  location: 'Ontario, Canada',
  desc: 'Canva is looking for Lead Engineer to help develop n...',
  tags: ['Design', 'Business'],
  logo: 'C',
  logoColor: 'bg-teal-500 text-white'
},
{
  id: 7,
  title: 'Brand Strategist',
  company: 'GoDaddy',
  location: 'Marseille, France',
  desc: 'GoDaddy is looking for Brand Strategist to join the team...',
  tags: ['Marketing'],
  logo: 'G',
  logoColor: 'bg-gray-800 text-white'
},
{
  id: 8,
  title: 'Data Analyst',
  company: 'Twitter',
  location: 'San Diego, US',
  desc: 'Twitter is looking for Data Analyst to help team desi...',
  tags: ['Technology'],
  logo: 'T',
  logoColor: 'bg-blue-400 text-white'
}];

const getTagColor = (tag: string) => {
  switch (tag) {
    case 'Marketing':
      return 'bg-amber-50 text-amber-600';
    case 'Design':
      return 'bg-purple-50 text-purple-600';
    case 'Business':
      return 'bg-blue-50 text-blue-600';
    case 'Technology':
      return 'bg-green-50 text-green-600';
    default:
      return 'bg-gray-50 text-gray-600';
  }
};
export function FeaturedJobs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-bold text-navy">
            Featured{' '}
            <span className="font-serif italic text-[#26A4FF] font-normal">
              jobs
            </span>
          </h2>
          <a
            href="#"
            className="hidden sm:flex items-center text-[#4640DE] font-medium hover:underline">
            
            Show all jobs <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredJobs.map((job) =>
          <div
            key={job.id}
            className="border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-shadow bg-white flex flex-col h-full">
            
              <div className="flex justify-between items-start mb-4">
                <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${job.logoColor}`}>
                
                  {job.logo}
                </div>
                <span className="px-3 py-1 text-xs font-medium text-[#4640DE] border border-primary/30 rounded-full">
                  Full Time
                </span>
              </div>

              <h3 className="text-lg font-bold text-navy mb-1">{job.title}</h3>
              <p className="text-sm text-gray-500 mb-4">
                {job.company} · {job.location}
              </p>

              <p className="text-sm text-gray-600 mb-6 flex-1">{job.desc}</p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {job.tags.map((tag) =>
              <span
                key={tag}
                className={`px-3 py-1 text-xs font-medium rounded-full ${getTagColor(tag)}`}>
                
                    {tag}
                  </span>
              )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}