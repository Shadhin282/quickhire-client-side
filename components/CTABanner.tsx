import React from 'react';
export function CTABanner() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#4640DE] rounded-3xl overflow-hidden relative flex flex-col lg:flex-row items-center ">
        {/* Background decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse">
                
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="white"
                  strokeWidth="1" />
                
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Left Content */}
        <div className="flex-1 p-12 lg:p-20 relative z-10 text-center lg:text-left">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Start posting <br /> jobs today
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Start posting jobs for only $10.
          </p>
          <button className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-50 transition-colors">
            Sign Up For Free
          </button>
        </div>

        {/* Right Content - Dashboard Mockup */}
        <div className="flex-1 w-full p-8 lg:p-0 relative z-10 hidden mr-10 md:block">
          <div className="bg-white rounded-tl-xl rounded-tr-xl lg:rounded-tr-none lg:rounded-l-xl shadow-2xl p-4 transform translate-y-8 lg:translate-y-0 lg:translate-x-8 h-full min-h-[300px]">
            {/* Mockup Header */}
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-primary rounded-full"></div>
                <span className="font-bold text-sm">QuickHire</span>
              </div>
              <div className="flex gap-2">
                <div className="w-16 h-6 bg-gray-100 rounded text-[10px] flex items-center justify-center text-gray-500">
                  + Post a job
                </div>
              </div>
            </div>

            {/* Mockup Body */}
            <div className="flex gap-4">
              {/* Sidebar */}
              <div className="w-24 space-y-3 hidden lg:block">
                {[1, 2, 3, 4, 5].map((i) =>
                <div key={i} className="h-4 bg-gray-100 rounded w-full"></div>
                )}
              </div>

              {/* Main Content */}
              <div className="flex-1 space-y-4">
                <div className="h-6 bg-gray-100 rounded w-1/3"></div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-primary text-white p-3 rounded-lg">
                    <div className="text-[10px] opacity-80">New candidates</div>
                    <div className="text-xl font-bold">76</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                    <div className="text-[10px] text-gray-500">
                      Schedule for today
                    </div>
                    <div className="text-xl font-bold text-navy">3</div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                    <div className="text-[10px] text-gray-500">
                      Messages received
                    </div>
                    <div className="text-xl font-bold text-navy">24</div>
                  </div>
                </div>

                {/* Chart Area */}
                <div className="flex gap-4 mt-4">
                  <div className="flex-1 border rounded-lg p-3">
                    <div className="h-4 bg-gray-100 rounded w-1/4 mb-4"></div>
                    <div className="flex items-end gap-2 h-24">
                      {[40, 70, 45, 90, 60, 80, 50].map((h, i) =>
                      <div
                        key={i}
                        className="flex-1 bg-yellow-400 rounded-t-sm"
                        style={{
                          height: `${h}%`
                        }}>
                      </div>
                      )}
                    </div>
                  </div>
                  <div className="w-1/3 space-y-2">
                    <div className="border rounded-lg p-3">
                      <div className="text-[10px] text-gray-500">Job Views</div>
                      <div className="text-lg font-bold">2,342</div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <div className="text-[10px] text-gray-500">
                        Job Applied
                      </div>
                      <div className="text-lg font-bold">654</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}