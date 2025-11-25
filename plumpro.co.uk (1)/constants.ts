
import { RegionConfig } from './types';

export const REGIONS: RegionConfig[] = [
  {
    id: 'london',
    name: 'London',
    gradient: 'from-blue-700 to-blue-600', // Deep Blue
    dataKey: 'London'
  },
  {
    id: 'northwest',
    name: 'Northwest England',
    gradient: 'from-red-700 to-red-600', // Bold Red
    dataKey: 'Northwest'
  },
  {
    id: 'west-midlands',
    name: 'West Midlands',
    gradient: 'from-orange-600 to-orange-500', // Vibrant Orange
    dataKey: 'West Midlands'
  },
  {
    id: 'scotland',
    name: 'Scotland',
    gradient: 'from-sky-600 to-sky-500', // Distinct Light Blue
    dataKey: 'Scotland'
  },
  {
    id: 'northern-ireland',
    name: 'Northern Ireland',
    gradient: 'from-green-700 to-green-600', // Strong Green
    dataKey: 'Northern Ireland'
  },
  {
    id: 'east-anglia',
    name: 'East Anglia & East Midlands',
    gradient: 'from-yellow-500 to-amber-500', // Bold Yellow/Gold
    dataKey: 'East Anglia & East Midlands'
  },
  {
    id: 'yorkshire',
    name: 'Yorkshire',
    gradient: 'from-purple-700 to-purple-600', // Deep Purple
    dataKey: 'Yorkshire'
  },
  {
    id: 'southwest',
    name: 'Southwest & South Wales',
    gradient: 'from-teal-600 to-teal-500', // Teal
    dataKey: 'Southwest & South Wales'
  },
  {
    id: 'northeast',
    name: 'Northeast England',
    gradient: 'from-pink-600 to-pink-500', // Hot Pink
    dataKey: 'Northeast'
  },
  {
    id: 'south-coast',
    name: 'South Coast',
    gradient: 'from-cyan-600 to-cyan-500', // Cyan/Bright Blue
    dataKey: 'South Coast'
  },
  {
    id: 'home-counties',
    name: 'Home Counties (Essex, Herts, Kent)',
    gradient: 'from-indigo-700 to-indigo-600', // Deep Indigo
    dataKey: 'HomeCounties'
  }
];

export const SYSTEM_INSTRUCTION_CHAT = `You are PlumbBot, a helpful assistant for the PLUM PRO directory. 
You help users find plumbers or answer basic plumbing questions. 
If asked about finding a plumber, refer them to the directory list or ask for their location.
Keep answers concise, professional, and British English friendly.`;