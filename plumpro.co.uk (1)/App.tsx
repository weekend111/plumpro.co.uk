import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TradeBar from './components/TradeBar';
import RegionSection from './components/RegionSection';
import ChatBot from './components/ChatBot';
import ImageEditor from './components/ImageEditor';
import PriceGuide from './components/PriceGuide';
import EmergencyBanner from './components/EmergencyBanner';
import TrustSection from './components/TrustSection';
import ResourceCentre from './components/ResourceCentre';
import TradePortal from './components/TradePortal';
import PipeSeparator from './components/PipeSeparator';
import VoiceAgentDemo from './components/VoiceAgentDemo';
import { REGIONS } from './constants';
import { getAllPlumbers } from './services/plumberData';
import { Map, ArrowDown, Mail } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [totalPlumbers, setTotalPlumbers] = useState(0);
  const [isTradeOpen, setIsTradeOpen] = useState(false);
  const [isVoiceDemoOpen, setIsVoiceDemoOpen] = useState(false);

  useEffect(() => {
    // Calculate total plumbers efficiently
    const all = getAllPlumbers();
    setTotalPlumbers(all.length);
  }, []);

  const handleEmergencySearch = () => {
    setSearchTerm('Emergency');
    // Smooth scroll to first region
    const firstRegion = document.getElementById(REGIONS[0].id);
    if (firstRegion) {
      firstRegion.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToRegion = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenVoiceDemo = () => {
    setIsTradeOpen(false); // Close the portal so the demo takes focus
    setIsVoiceDemoOpen(true);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50">
      {/* Premium Mesh Background applied via CSS in index.html, but we add a texture overlay here */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage: `linear-gradient(#E2E8F0 1px, transparent 1px), linear-gradient(90deg, #E2E8F0 1px, transparent 1px)`,
          backgroundSize: '4rem 4rem',
          zIndex: 0
        }}
      />

      <Header 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        totalCount={totalPlumbers}
      />

      {/* Trade Portal Overlay */}
      <AnimatePresence>
        {isTradeOpen && (
          <TradePortal 
            isOpen={isTradeOpen} 
            onClose={() => setIsTradeOpen(false)} 
            onOpenVoiceDemo={handleOpenVoiceDemo}
          />
        )}
      </AnimatePresence>

      {/* Voice Agent Demo Overlay */}
      <AnimatePresence>
        {isVoiceDemoOpen && (
          <VoiceAgentDemo onClose={() => setIsVoiceDemoOpen(false)} />
        )}
      </AnimatePresence>

      {/* Adjusted padding: reduced to pt-36 to pull TradeBar closer to the header */}
      <main className="pt-36 relative z-10">
        
        {/* Trade Bar - The "Second Header" */}
        <div className="w-full shadow-2xl mb-12">
           <TradeBar onOpen={() => setIsTradeOpen(true)} />
        </div>

        <div className="max-w-7xl mx-auto px-4 pb-12">
          {/* Premium Sections Top */}
          <EmergencyBanner onSearchEmergency={handleEmergencySearch} />
          
          <PipeSeparator />
          
          <TrustSection />
          
          <PipeSeparator />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4">
            <PriceGuide />
            <ResourceCentre />
          </div>

          <PipeSeparator />

          {/* THE WALL: Distinct visual separation with Quick Nav */}
          <div className="relative py-8 my-8">
            <div className="relative flex flex-col items-center gap-8">
              <div className="bg-white px-8 py-3 rounded-full border border-slate-200 shadow-lg flex items-center gap-3 mt-1">
                <Map className="text-indigo-600" size={24} />
                <span className="text-xl font-black text-slate-900 tracking-tight uppercase">
                  UK Regional Directory
                </span>
                <div className="bg-slate-100 p-1 rounded-full">
                  <ArrowDown size={16} className="text-slate-500" />
                </div>
              </div>

              {/* Quick Navigation Chips */}
              <div className="bg-white/60 backdrop-blur-sm p-6 rounded-3xl border border-white/50 shadow-sm max-w-5xl w-full">
                 <div className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Jump to Region</div>
                 <div className="flex flex-wrap justify-center gap-3">
                  {REGIONS.map((region) => (
                    <button
                      key={region.id}
                      onClick={() => scrollToRegion(region.id)}
                      className={`
                        bg-gradient-to-r ${region.gradient} 
                        text-white px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-sm 
                        hover:shadow-lg hover:scale-105 hover:-translate-y-0.5 active:scale-95
                        transition-all duration-300 border border-white/20
                      `}
                    >
                      {region.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Directory Grid */}
          <div className="grid gap-16">
            {REGIONS.map((region) => (
              <RegionSection 
                key={region.id} 
                config={region} 
                filter={searchTerm} 
              />
            ))}
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 text-white py-16 text-center relative z-10 mt-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center mb-6 text-6xl drop-shadow-lg">🪠</div>
          <div className="flex items-baseline justify-center gap-1 mb-4">
            <h2 className="text-4xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-400">PLUM PRO</h2>
            <span className="text-slate-500 font-bold text-lg tracking-wide">.co.uk</span>
          </div>
          <p className="text-slate-400 mb-6 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            The United Kingdom's definitive directory for independent plumbing professionals. 
            Connecting homeowners with trusted tradespeople across every region with AI-powered precision.
          </p>
          
          <div className="mb-10">
            <a href="mailto:plumpro@protonmail.com" className="inline-flex items-center gap-2 text-indigo-300 hover:text-white transition-colors font-medium text-lg bg-indigo-900/20 px-6 py-2 rounded-full border border-indigo-500/30 hover:border-indigo-400 group">
               <Mail size={18} className="group-hover:scale-110 transition-transform" />
               plumpro@protonmail.com
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mb-12 text-sm text-slate-400 font-medium">
            <a href="#" className="hover:text-white transition-colors hover:underline">Directory Rules</a>
            <button onClick={() => setIsTradeOpen(true)} className="hover:text-white transition-colors hover:underline">Trade Portal</button>
            <a href="#" className="hover:text-white transition-colors hover:underline">Review Policy</a>
            <a href="#" className="hover:text-white transition-colors hover:underline">Privacy</a>
          </div>

          <div className="border-t border-slate-800/50 pt-8 text-sm text-slate-500 font-medium">
            &copy; {new Date().getFullYear()} www.plumpro.co.uk. All rights reserved.
          </div>
        </div>
      </footer>

      <ChatBot />
      <ImageEditor />
    </div>
  );
};

export default App;