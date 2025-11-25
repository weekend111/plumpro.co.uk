import React from 'react';

const PipeSeparator: React.FC = () => {
  return (
    <div className="w-full py-10 flex justify-center items-center my-4 select-none pointer-events-none overflow-hidden">
      <div className="relative w-full max-w-7xl mx-auto flex items-center px-4">
        
        {/* The Pipe Body - Big Chrome Gradient */}
        <div className="w-full h-6 md:h-8 bg-gradient-to-b from-slate-500 via-slate-100 to-slate-500 rounded-full shadow-xl border border-slate-400 relative z-0">
            {/* Shine lines for metallic effect */}
            <div className="absolute top-[20%] left-0 right-0 h-[30%] bg-gradient-to-b from-white/90 to-transparent blur-[1px]"></div>
            
            {/* Pipe texture (vertical grooves) */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(0,0,0,0.1) 50px, rgba(0,0,0,0.1) 51px)' }}></div>
        </div>

        {/* Left Joint Coupling - Chunky */}
        <div className="absolute left-[15%] md:left-[20%] w-8 md:w-12 h-8 md:h-12 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 rounded-md shadow-[0_10px_20px_rgba(0,0,0,0.3)] border-x-2 border-slate-500/50 z-10 flex flex-col justify-between py-1 top-1/2 -translate-y-1/2">
            <div className="w-full h-[1px] bg-slate-600/30"></div>
            <div className="w-full h-[1px] bg-slate-600/30"></div>
            <div className="w-full h-[1px] bg-slate-600/30"></div>
        </div>
        
        {/* Right Joint Coupling - Chunky */}
        <div className="absolute right-[15%] md:right-[20%] w-8 md:w-12 h-8 md:h-12 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 rounded-md shadow-[0_10px_20px_rgba(0,0,0,0.3)] border-x-2 border-slate-500/50 z-10 flex flex-col justify-between py-1 top-1/2 -translate-y-1/2">
            <div className="w-full h-[1px] bg-slate-600/30"></div>
            <div className="w-full h-[1px] bg-slate-600/30"></div>
            <div className="w-full h-[1px] bg-slate-600/30"></div>
        </div>

        {/* Center Plunger Badge - Big and Bold */}
        <div className="absolute left-1/2 -translate-x-1/2 z-20 top-1/2 -translate-y-1/2">
           <div className="bg-white p-4 rounded-full shadow-[0_10px_25px_-5px_rgba(0,0,0,0.3)] border-4 border-slate-200 flex items-center justify-center relative">
             <div className="absolute inset-0 rounded-full border border-slate-100 animate-pulse"></div>
             <div className="text-4xl md:text-5xl filter drop-shadow-md transform -rotate-12 hover:rotate-12 transition-transform duration-300">🪠</div>
           </div>
           {/* Connecting Ring behind the badge */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-8 bg-slate-800 -z-10 rounded-full opacity-20 blur-sm"></div>
        </div>

      </div>
    </div>
  );
};

export default PipeSeparator;