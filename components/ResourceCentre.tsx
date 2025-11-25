import React from 'react';
import { 
  FileText, SearchCheck, PenTool, BookOpen, ExternalLink, ShieldAlert
} from 'lucide-react';

const ResourceCentre: React.FC = () => {
  const verifiedResources = [
    {
      title: "Gas Safe Register",
      desc: "Check if a engineer is legally permitted to work on gas.",
      url: "https://www.gassaferegister.co.uk/",
      icon: <ShieldAlert className="text-yellow-500" size={20} />,
      color: "hover:border-yellow-200 hover:bg-yellow-50"
    },
    {
      title: "WRAS Approvals",
      desc: "Water Regulations Advisory Scheme product search.",
      url: "https://www.wras.co.uk/",
      icon: <SearchCheck className="text-blue-500" size={20} />,
      color: "hover:border-blue-200 hover:bg-blue-50"
    },
    {
      title: "Free Boiler Manuals",
      desc: "Database of UK boiler manuals and fault codes.",
      url: "https://www.freeboilermanuals.com/",
      icon: <FileText className="text-red-500" size={20} />,
      color: "hover:border-red-200 hover:bg-red-50"
    },
    {
      title: "DIY Doctor Guides",
      desc: "Expert tips for simple home plumbing maintenance.",
      url: "https://www.diydoctor.org.uk/projects/plumbing.htm",
      icon: <PenTool className="text-green-500" size={20} />,
      color: "hover:border-green-200 hover:bg-green-50"
    }
  ];

  return (
    <div className="py-8 relative z-10 h-full">
      {/* Header */}
      <div className="flex flex-col items-start md:items-center mb-8 md:text-center px-2">
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 flex items-center gap-3">
          <span className="bg-slate-900 text-white p-2 rounded-lg">
             <BookOpen size={20} />
          </span>
          Resource Centre
        </h2>
        <p className="text-slate-500 mt-2 max-w-lg">
          Official verification tools and safety guides for homeowners.
        </p>
      </div>

      {/* Grid Layout - Consumer Only */}
      <div>
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {verifiedResources.map((item, idx) => (
            <a
              key={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                group block bg-white border border-slate-200 rounded-xl p-5 shadow-sm 
                transition-all duration-300 ${item.color} hover:shadow-md hover:-translate-y-0.5
              `}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-white transition-colors">
                  {item.icon}
                </div>
                <ExternalLink size={16} className="text-slate-300 group-hover:text-slate-500" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                {item.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                {item.desc}
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResourceCentre;