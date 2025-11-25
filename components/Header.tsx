import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle2 } from 'lucide-react';

interface Props {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  totalCount: number;
}

const Header: React.FC<Props> = ({ searchTerm, setSearchTerm, totalCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-white/5 ${
      isScrolled ? 'py-2 bg-slate-950/98 shadow-2xl' : 'py-5 md:py-6 bg-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-12 relative">
        
        {/* Logo Section */}
        <div className="flex items-center gap-4 shrink-0 mt-2 md:mt-0">
          <motion.div 
            animate={{ y: [0, -6, 0] }} 
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="text-4xl md:text-5xl filter drop-shadow-[0_0_20px_rgba(99,102,241,0.4)]"
          >
            🪠
          </motion.div>
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1">
              <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-white drop-shadow-2xl leading-none">
                <span className="bg-clip-text text-transparent bg-gradient-to-br from-white via-slate-100 to-indigo-100 filter drop-shadow-sm">PLUM</span>
                <span className="bg-clip-text text-transparent bg-gradient-to-br from-indigo-400 to-purple-500 ml-1">PRO</span>
              </h1>
              <span className="text-sm md:text-lg font-bold text-indigo-300/80 tracking-wide">.co.uk</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-300 uppercase tracking-[0.25em] mt-1 pl-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span>
              {totalCount.toLocaleString()} Verified Pros
            </div>
          </div>
        </div>

        {/* Search Dock */}
        <div className={`w-full max-w-2xl transition-all duration-300 ${isScrolled ? 'scale-95 origin-right' : 'scale-100'}`}>
          <div className="relative group">
            {/* Glow effect behind search */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            
            <div className="relative flex items-center bg-white rounded-full shadow-2xl p-1 border border-indigo-50 ring-1 ring-black/5">
              <div className="pl-4 text-indigo-400">
                <Search size={20} strokeWidth={2.5} />
              </div>
              <input
                type="text"
                placeholder="Find by name, location, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 px-3 py-2 text-slate-800 placeholder-slate-400 font-medium text-base md:text-lg outline-none"
              />
              <button className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-indigo-200 transition-all hover:scale-105 active:scale-95">
                <span>Search</span>
              </button>
            </div>
          </div>
          
          {/* Tagline - Only visible when not scrolled */}
          <div className={`mt-2 flex justify-center gap-6 text-[10px] font-medium text-slate-400 transition-opacity duration-300 ${isScrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
             <span className="flex items-center gap-1.5"><CheckCircle2 size={10} className="text-green-400" /> Free Directory</span>
             <span className="flex items-center gap-1.5"><CheckCircle2 size={10} className="text-green-400" /> No Middlemen</span>
             <span className="flex items-center gap-1.5"><CheckCircle2 size={10} className="text-green-400" /> AI Verified</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;