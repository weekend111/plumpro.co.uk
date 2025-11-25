import React, { useState, useEffect } from 'react';
import { RegionConfig } from '../types';
import { getPlumbersByRegion } from '../services/plumberData';
import PlumberCard from './PlumberCard';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface Props {
  config: RegionConfig;
  filter: string;
}

const RegionSection: React.FC<Props> = ({ config, filter }) => {
  const plumbers = getPlumbersByRegion(config.dataKey);
  const [visibleCount, setVisibleCount] = useState(12);
  
  const filteredPlumbers = plumbers.filter(p => {
    if (!filter) return true;
    const search = filter.toLowerCase();
    return (
      p.name.toLowerCase().includes(search) ||
      p.area.toLowerCase().includes(search) ||
      p.phone.includes(search) ||
      (p.postcode && p.postcode.toLowerCase().includes(search))
    );
  });

  // Reset visible count when filter changes to ensure relevance
  useEffect(() => {
    setVisibleCount(12);
  }, [filter]);

  if (filteredPlumbers.length === 0) return null;

  const displayedPlumbers = filteredPlumbers.slice(0, visibleCount);

  return (
    <div id={config.id} className="scroll-mt-36">
      {/* Premium Header Bar */}
      <div className={`bg-gradient-to-r ${config.gradient} p-6 rounded-t-3xl shadow-lg relative overflow-hidden`}>
        {/* Subtle shine effect overlay */}
        <div className="absolute inset-0 bg-white/10 opacity-50 skew-x-12 translate-x-[-50%]"></div>
        
        <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center text-white gap-2">
          <h2 className="text-3xl font-bold tracking-tight text-shadow-sm">{config.name}</h2>
          <span className="bg-white/20 px-4 py-1.5 rounded-full text-sm font-bold backdrop-blur-md border border-white/20 shadow-sm">
            {filteredPlumbers.length} Professionals
          </span>
        </div>
      </div>
      
      {/* Glass Panel Body */}
      <div className="glass-panel p-8 rounded-b-3xl border-t-0 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {displayedPlumbers.map((plumber, idx) => (
              <motion.div
                key={`${plumber.name}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (idx % 12) * 0.03, ease: "easeOut" }}
              >
                <PlumberCard plumber={plumber} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {visibleCount < filteredPlumbers.length && (
          <div className="mt-10 text-center relative z-10">
             <div className="text-sm font-medium text-slate-500 mb-5 tracking-wide uppercase">
                Showing {displayedPlumbers.length} of {filteredPlumbers.length} plumbers in {config.name}
             </div>
             <button 
                onClick={() => setVisibleCount(prev => prev + 24)}
                className="group bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 px-8 py-3.5 rounded-full font-bold shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center mx-auto"
             >
                <span>Load More Professionals</span>
                <ChevronDown size={18} className="ml-2 group-hover:translate-y-1 transition-transform text-slate-400 group-hover:text-slate-600" />
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegionSection;