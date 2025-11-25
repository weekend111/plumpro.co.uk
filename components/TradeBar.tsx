import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Lock } from 'lucide-react';

interface Props {
  onOpen: () => void;
}

const TradeBar: React.FC<Props> = ({ onOpen }) => {
  return (
    <motion.div 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="relative z-40 bg-amber-400 border-b-4 border-slate-900 shadow-xl"
    >
      {/* Hazard/Construction Striping pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 10px, transparent 10px, transparent 20px)'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 py-4 md:py-5 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
        
        {/* Pro Trade Logo Identity */}
        <div className="flex items-center gap-4 group cursor-pointer" onClick={onOpen}>
          <div className="bg-slate-900 text-amber-400 p-2 rounded-lg">
            <Lock size={24} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <h2 className="text-2xl md:text-3xl font-black tracking-tighter text-slate-900 leading-none flex items-center gap-2">
              PLUM PRO 
              <span className="bg-slate-900 text-amber-400 px-2 py-0.5 rounded-md text-lg md:text-xl tracking-widest shadow-lg transform -skew-x-12">
                TRADE
              </span>
            </h2>
            <span className="text-xs md:text-sm text-slate-900 font-bold uppercase tracking-widest mt-1 opacity-80">
              Restricted: Independent Pros Only
            </span>
          </div>
        </div>

        {/* Action Area */}
        <button 
          onClick={onOpen}
          className="w-full sm:w-auto flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white px-8 py-3.5 rounded-xl font-bold text-base transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-slate-900/20"
        >
          <Briefcase size={18} strokeWidth={2.5} className="text-amber-400" />
          <span>ENTER TRADE ZONE</span>
          <ArrowRight size={18} className="text-amber-400" />
        </button>
      </div>
    </motion.div>
  );
};

export default TradeBar;