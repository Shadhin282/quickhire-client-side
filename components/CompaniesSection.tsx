export function CompaniesSection() {
  return (
    <section className="py-12 bg-[#F9FAFB] border-y border-gray-100">
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .marquee-container {
          overflow: hidden;
          background: #F9FAFB;
        }
        .marquee-content {
          display: flex;
          gap: 6rem;
          animation: marquee 40s linear infinite;
        }
        .marquee-content:hover {
          animation-play-state: paused;
        }
        .marquee-item {
          flex-shrink: 0;
          white-space: nowrap;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-gray-500 mb-8 text-center lg:text-left">
          Companies we helped grow
        </p>

        <div className="marquee-container">
          <div className="marquee-content opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300">
            {/* Repeated set for seamless continuous loop */}
            <div className="marquee-item text-2xl font-bold tracking-tighter flex items-center gap-1">
              <div className="w-6 h-6 rounded-full border-4 border-current"></div>
              vodafone
            </div>
            <div className="marquee-item text-3xl font-bold tracking-widest text-blue-600">
              intel.
            </div>
            <div className="marquee-item text-2xl font-bold tracking-[0.3em] uppercase">
              Tesla
            </div>
            <div className="marquee-item text-3xl font-black tracking-tighter">AMD</div>
            <div className="marquee-item text-2xl font-bold flex items-center">Talkit</div>
            
            {/* Duplicate set for seamless loop */}
            <div className="marquee-item text-2xl font-bold tracking-tighter flex items-center gap-1">
              <div className="w-6 h-6 rounded-full border-4 border-current"></div>
              vodafone
            </div>
            <div className="marquee-item text-3xl font-bold tracking-widest text-blue-600">
              intel.
            </div>
            <div className="marquee-item text-2xl font-bold tracking-[0.3em] uppercase">
              Tesla
            </div>
            <div className="marquee-item text-3xl font-black tracking-tighter">AMD</div>
            <div className="marquee-item text-2xl font-bold flex items-center">Talkit</div>

            {/* Third set for even smoother loop */}
            <div className="marquee-item text-2xl font-bold tracking-tighter flex items-center gap-1">
              <div className="w-6 h-6 rounded-full border-4 border-current"></div>
              vodafone
            </div>
            <div className="marquee-item text-3xl font-bold tracking-widest text-blue-600">
              intel.
            </div>
            <div className="marquee-item text-2xl font-bold tracking-[0.3em] uppercase">
              Tesla
            </div>
            <div className="marquee-item text-3xl font-black tracking-tighter">AMD</div>
            <div className="marquee-item text-2xl font-bold flex items-center">Talkit</div>
          </div>
        </div>
      </div>
    </section>);

}