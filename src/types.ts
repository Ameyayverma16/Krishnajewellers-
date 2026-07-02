export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  weightGrams: number;
  metalType: 'Gold' | 'Silver' | 'Platinum' | 'Turkish Gold' | 'Italian Gold';
  purity: '24K' | '22K' | '18K' | '925 Sterling' | '14K';
  price: number; // Approximate baseline price
  isCustomizable?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  iconName: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  location: string;
  date: string;
}

export interface GoldRate {
  gold24k: number; // per gram in INR
  gold22k: number; // per gram in INR
  silver: number;  // per gram in INR
  lastUpdated: string;
}

export interface CustomEnquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  jewelryType: string;
  metalType: string;
  purity: string;
  approxWeight: string;
  message: string;
  status: 'pending' | 'responded';
  date: string;
}
