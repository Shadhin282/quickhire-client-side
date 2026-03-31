import React from 'react';
import {
  ArrowRight,
  Palette,
  BarChart3,
  Megaphone,
  PieChart,
  Monitor,
  Code2,
  Briefcase,
  Users } from
'lucide-react';
const categories = [
{
  name: 'Design',
  jobs: 235,
  icon: Palette,
  highlighted: false
},
{
  name: 'Sales',
  jobs: 756,
  icon: BarChart3,
  highlighted: false
},
{
  name: 'Marketing',
  jobs: 140,
  icon: Megaphone,
  highlighted: true
},
{
  name: 'Finance',
  jobs: 325,
  icon: PieChart,
  highlighted: false
},
{
  name: 'Technology',
  jobs: 436,
  icon: Monitor,
  highlighted: false
},
{
  name: 'Engineering',
  jobs: 542,
  icon: Code2,
  highlighted: false
},
{
  name: 'Business',
  jobs: 211,
  icon: Briefcase,
  highlighted: false
},
{
  name: 'Human Resource',
  jobs: 346,
  icon: Users,
  highlighted: false
}];

export function CategorySection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-bold text-navy">
            Explore by{' '}
            <span className="font-serif italic text-[#26A4FF] font-normal">
              category
            </span>
          </h2>
          <a
            href="#"
            className="hidden sm:flex items-center text-[#4640DE] font-bold hover:underline">
            
            Show all jobs <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) =>
          <div
            key={index}
            className={`p-6 rounded-xl border transition-all cursor-pointer group
                ${cat.highlighted ? 'bg-[#4640DE] border-[#4640DE] text-white shadow-lg shadow-[#4640DE]/20 scale-105 z-10' : 'bg-white border-gray-100 text-[#25324B] hover:border-[#4640DE]/30 hover:shadow-md'}
              `}>
            
              <cat.icon
              className={`w-8 h-8 mb-6 ${cat.highlighted ? 'text-white' : 'text-[#4640DE]'}`} />
            
              <h3
              className={`text-xl font-bold mb-2 ${cat.highlighted ? 'text-white' : 'text-[#25324B]'}`}>
              
                {cat.name}
              </h3>
              <div className="flex items-center justify-between mt-4">
                <p
                className={`text-sm ${cat.highlighted ? 'text-white/80' : 'text-gray-500'}`}>
                
                  {cat.jobs} jobs available
                </p>
                <ArrowRight
                className={`w-5 h-5 ${cat.highlighted ? 'text-white' : 'text-gray-400 group-hover:text-primary'} transition-colors`} />
              
              </div>
            </div>
          )}
        </div>

        <a
          href="#"
          className="sm:hidden mt-8 flex items-center justify-center text-primary font-medium hover:underline">
          
          Show all jobs <ArrowRight className="ml-2 w-4 h-4" />
        </a>
      </div>
    </section>);

}