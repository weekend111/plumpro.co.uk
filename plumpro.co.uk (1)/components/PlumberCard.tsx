import React from 'react';
import { Plumber } from '../types';
import { Phone, MapPin, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  plumber: Plumber;
}

const PlumberCard: React.FC<Props> = ({ plumber }) => {
  return (
    <motion.div 
      whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      className="bg-white border border-gray-100 rounded-xl p-6 transition-all duration-300 hover:border-indigo-100"
    >
      <h3 className="text-lg font-bold text-gray-900 mb-3">{plumber.name}</h3>
      
      <div className="space-y-2">
        <a href={`tel:${plumber.phone}`} className="flex items-center text-green-600 hover:text-green-700 font-medium group">
          <Phone size={16} className="mr-2 group-hover:scale-110 transition-transform" />
          <span>{plumber.phone}</span>
        </a>
        
        <div className="flex items-center text-red-500">
          <MapPin size={16} className="mr-2" />
          <span className="text-gray-600 font-medium">{plumber.area}</span>
        </div>
        
        {plumber.postcode && plumber.postcode !== 'nan' && (
          <div className="flex items-center text-blue-500">
            <Building2 size={16} className="mr-2" />
            <span className="text-gray-500 text-sm">{plumber.postcode}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PlumberCard;