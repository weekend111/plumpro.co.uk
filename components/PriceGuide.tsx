import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Flame, Droplets, Clock, Banknote } from 'lucide-react';

const PriceGuide: React.FC = () => {
  const prices = [
    {
      icon: <Flame className="text-orange-500" size={24} />,
      title: "Boiler Service",
      price: "£80 - £120",
      desc: "Annual check",
      color: "bg-orange-50"
    },
    {
      icon: <Droplets className="text-blue-500" size={24} />,
      title: "Tap Change",
      price: "£90 - £150",
      desc: "Supply & fit",
      color: "bg-blue-50"
    },
    {
      icon: <Clock className="text-red-500" size={24} />,
      title: "Emergency",
      price: "£120+",
      desc: "24/7 callout",
      color: "bg-red-50"
    },
    {
      icon: <Wrench className="text-purple-500" size={24} />,
      title: "Unblocking",
      price: "£90 - £180",
      desc: "Sink/Toilet",
      color: "bg-purple-50"
    }
  ];

  return (
    <div className="py-8 relative z-10 h-full">
      <div className="flex flex-col items-start md:items-center mb-8 md:text-center px-2">
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 flex items-center gap-3">
          <span className="bg-slate-900 text-white p-2 rounded-lg">
             <Banknote size={20} />
          </span>
          Fair Price Guide
        </h2>
        <p className="text-slate-500 mt-2 max-w-lg">
          Average independent rates across the UK (2025).
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {prices.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            <div className={`w-10 h-10 ${item.color} rounded-lg flex items-center justify-center mb-3`}>
              {item.icon}
            </div>
            <h3 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h3>
            <div className="text-lg font-black text-slate-800 mb-1">{item.price}</div>
            <p className="text-xs text-slate-500 leading-tight font-medium">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PriceGuide;