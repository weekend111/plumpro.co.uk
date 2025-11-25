import React from 'react';
import { AlertTriangle, PhoneCall, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  onSearchEmergency: () => void;
}

const EmergencyBanner: React.FC<Props> = ({ onSearchEmergency }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="relative z-20 mb-12"
    >
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl shadow-red-900/5 border border-red-100 overflow-hidden flex flex-col md:flex-row group hover:border-red-200 transition-colors">
        
        {/* Urgent Visual Side */}
        <div className="bg-gradient-to-br from-red-600 to-orange-600 p-8 md:w-2/5 text-white flex flex-col justify-center relative overflow-hidden">
           <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10">
             <AlertTriangle size={180} />
           </div>
           <div className="relative z-10">
             <div className="flex items-center gap-2 font-bold bg-white/20 w-fit px-3 py-1 rounded-full text-xs backdrop-blur-md border border-white/20 mb-4 shadow-sm">
               <div className="w-2 h-2 bg-white rounded-full animate-pulse shadow-[0_0_8px_white]"></div>
               RAPID RESPONSE
             </div>
             <h2 className="text-3xl font-black leading-tight mb-2 tracking-tight">Plumbing Emergency?</h2>
             <p className="text-red-50 font-medium opacity-90">Don't panic. Find local experts available 24/7 immediately.</p>
           </div>
        </div>

        {/* Action Side */}
        <div className="p-8 md:w-3/5 flex flex-col justify-center items-start bg-white/50 backdrop-blur-sm">
           <div className="flex gap-4 mb-6 w-full">
              <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm">Water Leak?</h3>
                <p className="text-xs text-slate-500 mt-1">Turn off the mains stopcock immediately.</p>
              </div>
              <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm">Boiler Failure?</h3>
                <p className="text-xs text-slate-500 mt-1">Check pilot light and pressure gauge.</p>
              </div>
           </div>

           <button 
             onClick={onSearchEmergency}
             className="w-full md:w-auto bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] shadow-xl group/btn"
           >
             <PhoneCall size={20} className="text-red-400" />
             <span>Find Emergency Plumbers</span>
             <ArrowRight size={18} className="opacity-50 group-hover/btn:translate-x-1 transition-transform" />
           </button>
        </div>

      </div>
    </motion.div>
  );
};

export default EmergencyBanner;