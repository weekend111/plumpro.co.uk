import React from 'react';
import { motion } from 'framer-motion';
import { X, Bot, ShoppingBag, GraduationCap, ArrowRight, TrendingUp, Sparkles, Mail } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onOpenVoiceDemo: () => void;
}

const TradePortal: React.FC<Props> = ({ isOpen, onClose, onOpenVoiceDemo }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[60] bg-slate-950 text-white overflow-y-auto"
    >
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-950/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="text-3xl">🪠</div>
          <div>
            <h2 className="text-2xl font-black tracking-tighter">PLUM PRO <span className="text-amber-500">TRADE</span></h2>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Partner Network</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors group flex items-center gap-2 pr-4 pl-2"
        >
          <div className="bg-white text-slate-900 rounded-full p-1">
            <X size={16} />
          </div>
          <span className="text-sm font-bold pr-2">Exit Trade Mode</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6"
          >
            <TrendingUp size={16} />
            Grow Your Business
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            Built for the <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Modern Tradesperson</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Stop chasing leads and paperwork. Join the PLUM PRO Trade Network to automate your admin, save on supplies, and dominate your local area.
          </p>
        </div>

        {/* Feature Grid - Crown Jewel Highlighted */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          
          {/* CROWN JEWEL: AI Voice Agent */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-8 border border-indigo-500/50 hover:border-indigo-400 transition-colors group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 p-40 opacity-20 rounded-full blur-3xl bg-indigo-500 -mr-20 -mt-20 pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                 <div className="w-16 h-16 bg-indigo-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-900/50">
                    <Bot size={36} />
                 </div>
                 <div className="bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                   <Sparkles size={12} /> Flagship
                 </div>
              </div>
              
              <h3 className="text-indigo-300 font-bold uppercase tracking-widest mb-2">AI Receptionist</h3>
              <h4 className="text-3xl md:text-4xl font-bold mb-4 text-white">The "Never-Sleep" Lead Machine</h4>
              <p className="text-indigo-100/70 leading-relaxed mb-8 max-w-lg text-lg">
                Our advanced AI answers calls, qualifies leads, and books jobs directly into your calendar 24/7. It sounds incredibly human, knows plumbing jargon, and ensures you never miss a payday while you're under a sink.
              </p>
            </div>

            <button 
              onClick={onOpenVoiceDemo}
              className="self-start bg-indigo-500 hover:bg-indigo-400 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all hover:scale-[1.02]"
            >
              See Demo <ArrowRight size={20} />
            </button>
          </motion.div>

          {/* Pro Store */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-900 rounded-3xl p-8 border border-emerald-400/20 hover:border-emerald-400/50 transition-colors group relative overflow-hidden"
          >
            <div className="w-14 h-14 bg-emerald-400/10 text-emerald-400 rounded-2xl flex items-center justify-center mb-6">
              <ShoppingBag size={32} />
            </div>
            
            <h3 className="text-sm font-bold uppercase tracking-widest mb-2 text-emerald-400">Trade Prices</h3>
            <h4 className="text-2xl font-bold mb-4 text-white">Pro Store</h4>
            <p className="text-slate-400 leading-relaxed mb-8">
              Exclusive access to wholesale prices on boilers, fittings, and tools. Curated by industry veterans for maximum margin.
            </p>

            <button className="flex items-center gap-2 text-white font-bold group-hover:gap-3 transition-all">
              View Catalog <ArrowRight size={18} className="text-emerald-400" />
            </button>
          </motion.div>

          {/* Trade Academy */}
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.5 }}
             className="bg-slate-900 rounded-3xl p-8 border border-amber-400/20 hover:border-amber-400/50 transition-colors group relative overflow-hidden"
           >
             <div className="w-14 h-14 bg-amber-400/10 text-amber-400 rounded-2xl flex items-center justify-center mb-6">
               <GraduationCap size={32} />
             </div>
             
             <h3 className="text-sm font-bold uppercase tracking-widest mb-2 text-amber-400">Scale Up</h3>
             <h4 className="text-2xl font-bold mb-4 text-white">Trade Academy</h4>
             <p className="text-slate-400 leading-relaxed mb-8">
               Masterclasses on pricing, marketing, and team management. E-books and courses to take you from van to fleet.
             </p>
 
             <button className="flex items-center gap-2 text-white font-bold group-hover:gap-3 transition-all">
               Join Waitlist <ArrowRight size={18} className="text-amber-400" />
             </button>
           </motion.div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-indigo-900 to-slate-900 rounded-3xl p-8 md:p-16 border border-indigo-500/30 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to upgrade your workflow?</h2>
            <div className="flex flex-col md:flex-row justify-center gap-4 max-w-md mx-auto">
               <input 
                 type="email" 
                 placeholder="Enter your email" 
                 className="bg-slate-950/50 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
               />
               <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
                 Get Early Access
               </button>
            </div>
            <p className="mt-4 text-slate-500 text-sm">Limited spots available for the beta program.</p>
          </div>
        </div>
        
        <div className="mt-16 text-center text-slate-600 text-sm">
           &copy; {new Date().getFullYear()} PLUM PRO TRADE. All rights reserved. <br/>
           <div className="mt-3 flex items-center justify-center gap-2">
             <Mail size={14} className="text-slate-500" />
             <span className="text-slate-500">Partnership Enquiries:</span>
             <a href="mailto:plumpro@protonmail.com" className="text-indigo-400 hover:text-indigo-300 hover:underline transition-colors font-medium">plumpro@protonmail.com</a>
           </div>
        </div>

      </div>
    </motion.div>
  );
};

export default TradePortal;