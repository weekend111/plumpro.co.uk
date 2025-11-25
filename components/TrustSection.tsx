import React from 'react';
import { ShieldCheck, Map, BadgePoundSterling } from 'lucide-react';

const TrustSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 mb-4">
      <div className="flex flex-col items-center text-center p-4">
        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
          <ShieldCheck size={24} />
        </div>
        <h3 className="font-bold text-slate-900 text-lg">Verified Independent</h3>
        <p className="text-slate-500 text-sm mt-2 max-w-xs">
          We manually check listings to ensure you deal with real, independent tradespeople, not call centres.
        </p>
      </div>

      <div className="flex flex-col items-center text-center p-4 relative">
         {/* Decorative separator for desktop */}
        <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-[1px] bg-slate-200"></div>
        <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-12 w-[1px] bg-slate-200"></div>

        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
          <Map size={24} />
        </div>
        <h3 className="font-bold text-slate-900 text-lg">Hyper-Local Search</h3>
        <p className="text-slate-500 text-sm mt-2 max-w-xs">
          Our regional sorting means you find plumbers actually based in your area, reducing call-out wait times.
        </p>
      </div>

      <div className="flex flex-col items-center text-center p-4">
        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4">
          <BadgePoundSterling size={24} />
        </div>
        <h3 className="font-bold text-slate-900 text-lg">Zero Agency Fees</h3>
        <p className="text-slate-500 text-sm mt-2 max-w-xs">
          PLUM PRO is 100% free for users. You pay your plumber directly, ensuring the best possible rates.
        </p>
      </div>
    </div>
  );
};

export default TrustSection;