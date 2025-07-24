export interface Property {
  id: string;
  name: string;
  type: 'studio' | '1-bedroom' | '2-bedroom' | '3-bedroom' | 'penthouse';
  size: number;
  price: number;
  floor: number;
  block: string;
  features: string[];
  images: string[];
  available: boolean;
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'pool' | 'beach' | 'fitness' | 'dining' | 'entertainment' | 'services';
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  country: string;
  message: string;
  propertyInterest?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
}

export interface Language {
  code: 'en' | 'es';
  name: string;
  flag: string;
}