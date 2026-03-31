import { ChevronDown, MapPin, Search } from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import bannerImg from '../public/heroBannerImg.png';
import VectorImg from '../public/Vector.png';

const HeroSection = () => {
    return (
        <section className="relative bg-[#F8F8FD] pt-16 pb-24 overflow-hidden">
      {/* Background decorative elements could go here */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50/50 -skew-x-12 translate-x-1/4 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left z-10">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Discover <br />
              more than <br />
              <span className="text-[#26A4FF] relative inline-block">
                5000+ Jobs
                {/* <svg
                  className="absolute w-full h-4 -bottom-2 left-0 text-blue-400"
                  viewBox="0 0 200 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  
                  <path
                    d="M2 15C35.5 2 85.5 2 198 15"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round" />
                  
                  <path
                    d="M15 18C45 8 90 8 185 18"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round" />
                  
                </svg> */}
                <Image alt='Vector Image' src={VectorImg} width={400} height={50}></Image>
              </span>
            </h1>

            <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto lg:mx-0">
              Great platform for the job seeker that searching for new career
              heights and passionate about startups.
            </p>

            {/* Search Bar */}
            <div className="bg-white p-2 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex flex-col sm:flex-row items-center gap-2 max-w-3xl mx-auto lg:mx-0">
              <div className="flex-1 flex items-center px-4 py-3 w-full sm:w-auto border-b sm:border-b-0 sm:border-r border-gray-100">
                <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
                <input
                  type="text"
                  placeholder="Job title or keyword"
                  className="w-full outline-none text-gray-700 placeholder-gray-400 bg-transparent" />
                
              </div>

              <div className="flex-1 flex items-center px-4 py-3 w-full sm:w-auto cursor-pointer">
                <MapPin className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
                <span className="text-gray-700 flex-1 truncate">
                  Florence, Italy
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400 ml-2 shrink-0" />
              </div>

              <button className="w-full sm:w-auto bg-[#4640DE] hover:bg-[#4640DE]/90 text-white px-8 py-4 rounded-lg font-medium transition-colors whitespace-nowrap">
                Search my job
              </button>
            </div>

            <div className="mt-6 text-sm text-gray-500">
              <span className="font-medium text-gray-700">Popular :</span> UI
              Designer, UX Researcher, Android, Admin
            </div>
          </div>

          {/* Right Image Placeholder */}
          <div className="flex-1 relative w-full max-w-lg mx-auto lg:max-w-none">
            <div className="aspect-4/5 rounded-3xl overflow-hidden  relative">
              {/* Placeholder for the person image */}
              <div className="absolute inset-0 flex items-center justify-center text-primary/40">
                <span className="text-lg font-medium">
                  <Image alt='Hero Banner Image' width={500} height={700} src={bannerImg}></Image>
                </span>
              </div>
              {/* Decorative circle */}
              <div className="absolute top-10 -right-10 w-40 h-40 bg-white/40 rounded-full blur-2xl"></div>
              <div className="absolute bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
    );
};

export default HeroSection;