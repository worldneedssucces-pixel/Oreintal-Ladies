export interface GymPackage {
  id: string;
  name: string;
  tagline: string;
  duration: string;
  physicalExercise: string[];
  machineWorkout: string[];
  hasTreadmill: boolean;
  basePrice?: number; // Optional as flyers show features and some add-ons
  features: string[];
}

export interface SalonTreatment {
  name: string;
  description: string;
}

export type HairLength = 'Short' | 'Neck' | 'Shoulder' | 'Long' | 'Very Long';

export interface HairPricing {
  length: HairLength;
  price: number;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
  date?: string;
}

export interface DayTiming {
  day: string;
  open: string;
  close: string;
  isOpen: boolean;
}

export interface BookingDetails {
  name: string;
  phone: string;
  serviceType: 'gym' | 'salon';
  selectedPackage?: string;
  selectedTreatment?: string;
  hairLength?: HairLength;
  treadmillAddon?: 'none' | '10min' | '20min';
  date: string;
  time: string;
}
