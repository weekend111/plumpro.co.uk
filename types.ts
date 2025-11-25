export interface Plumber {
  name: string;
  phone: string;
  area: string;
  postcode: string;
}

export interface RegionConfig {
  id: string;
  name: string;
  gradient: string;
  dataKey: string; // Key in the raw data object
}

export interface PlumberData {
  [key: string]: Plumber[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
