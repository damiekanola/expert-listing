import {ReactNode} from 'react';

export type DurationType = 'month' | 'year' | 'quarter' | 'night' | 'week';
export type PropertyOccupationType = 'rent' | 'sale' | 'commercial' | 'shorlet';
export type AmenityType = {
  type: string;
  value: string;
  icon?: ReactNode;
  image?: string;
  featured?: boolean;
};

export interface PropertyType {
  id: number | string;
  name: string;
  price: number;
  currency: string;
  created_at: string;
  developer_image?: string;
  published_by?: string;
  developer_website?: string;
  address: string;
  size: string;
  beds: string;
  bedrooms?: string;
  baths: string;
  bathrooms?: string;
  photos: string[];
  longitude: number;
  latitude: number;
  construction_status: string;
  single_unit: boolean;
  
  stay_duration: string;
  units?: PropertyType[];
  contact_whatsapp_number?: string | null;
  contact_person_country_code?: string | null;
  contact_person_phone_number?: string | null;
  transaction_type: string;
  payment_frequency: string;
};

export interface PropertyMoreType extends PropertyType {
  description: string;
  property_type: string;
  status: string;
  construction_start_month?: string | null;
  construction_start_year?: number | null;
  construction_end_month?: string | null;
  construction_end_year?: number | null;
  report?: string | null;
  youtube_url?: string;
  indoor_features?: {[key: string]: string};
  outdoor_features?: {[key: string]: string};
  videos?: string[];
  amenities: string[];
  rider?: string | null;
}
