import {PropertyMoreType} from '../types/property';
import {shuffleArray} from '../utility_functions';

export const dummy_amenities: string[] = [
  'kitchen',
  'pool',
  'garden',
  'smart_home',
  'home_office',
  'security',
  'view',
];

export const dummy_property_images = [
  '/images/listings/listing-overview-image-1.png',
  '/images/listings/listing-overview-image-2.png',
  '/images/listings/listing-overview-image-3.png',
  '/images/listings/listing-overview-image-4.png',
  '/images/listings/listing-overview-image-5.jpg',
  '/images/listings/listing-overview-image-6.jpg',
  '/images/listings/listing-overview-image-7.jpg',
  '/images/listings/listing-overview-image-8.jpg',
  '/images/listings/listing-overview-image-9.jpg',
  '/images/listings/listing-overview-image-10.jpg',
];

export const dummy_properties: PropertyMoreType[] = [
  {
    id: 1,
    photos: shuffleArray(dummy_property_images)?.slice(0, 3),
    name: `Villa Elysian`,
    currency: "USD",
    price: 1000000,
    description: `Discover luxury and comfort in this beautifully designed 4-bedroom villa, nestled in a quiet and secure neighborhood of Victoria Island. With high ceilings, floor-to-ceiling windows, and a seamless indoor-outdoor flow, this home offers the perfect blend of elegance and functionality.
    The villa features a spacious living area, modern kitchen with island, ensuite bedrooms, private garden, and smart home integration. Ideal for families or professionals looking for upscale coastal living.`,
    construction_status: "completed",
    address: `Lekki, Lagos`,
    published_by: "Expert Listing",
    status: "published",
    latitude: 6.467571,
    longitude:3.801776,
    construction_end_year: 2023,
    size: `300sqm`,
    property_type: `Villa`,
    beds: "5",
    baths: "3",
    amenities: shuffleArray(dummy_amenities)?.slice(0, 6),
    stay_duration: `month`,
    transaction_type: ["rent"],
    contact_person_phone_number: "8105652062",
    contact_person_country_code: "+234",
    created_at: (new Date()).toISOString(),
    single_unit: true,
  },
  {
    id: 2,
    photos: ['/images/listings/listing_image-2.png'],
    name: "Palmview Retreat",
    currency: "NGN",
    price: 1500000,
    description: `Discover luxury and comfort in this beautifully designed 4-bedroom villa, nestled in a quiet and secure neighborhood of Victoria Island. With high ceilings, floor-to-ceiling windows, and a seamless indoor-outdoor flow, this home offers the perfect blend of elegance and functionality.
    The villa features a spacious living area, modern kitchen with island, ensuite bedrooms, private garden, and smart home integration. Ideal for families or professionals looking for upscale coastal living.`,
    construction_status: "completed",
    address: `Maryland, USA`,
    published_by: "Expert Listing",
    status: "published",
    latitude: 6.567571, 
    longitude: 3.701776,
    construction_end_year: 2020,
    size: `500sqm`,
    property_type: `Condo`,
    beds: "2",
    baths: "2",
    amenities: shuffleArray(dummy_amenities)?.slice(0, 4),
    stay_duration: `year`,
    transaction_type: [`rent`, 'buy', `shortlet`],
    created_at: (new Date()).toISOString(),
    single_unit: false,
  },
  {
    id: 3,
    photos: ['/images/listings/listing_image-3.png'],
    name: `Cabo Resort`,
    price: 3000000,
    currency: "NGN",
    description: `Discover luxury and comfort in this beautifully designed 4-bedroom villa, nestled in a quiet and secure neighborhood of Victoria Island. With high ceilings, floor-to-ceiling windows, and a seamless indoor-outdoor flow, this home offers the perfect blend of elegance and functionality.
    The villa features a spacious living area, modern kitchen with island, ensuite bedrooms, private garden, and smart home integration. Ideal for families or professionals looking for upscale coastal living.`,
    construction_status: "completed",
    address: `Cabo`,
    status: "published",
    latitude: 6.437571, 
    longitude: 3.701576,
    construction_end_year: 2017,
    size: `1000sqm`,
    property_type: `Resort`,
    beds: "8",
    baths: "12",
    amenities: shuffleArray(dummy_amenities)?.slice(0, 8),
    stay_duration: 'night',
    transaction_type: [`rent`, 'shortlet'],
    created_at: (new Date()).toISOString(),
    single_unit: true
  },
  {
    id: 4,
    photos: shuffleArray(dummy_property_images)?.slice(0, 4),
    name: `Harpers Bazaar`,
    price: 2000000,
    currency: "NGN",
    description: `Discover luxury and comfort in this beautifully designed 4-bedroom villa, nestled in a quiet and secure neighborhood of Victoria Island. With high ceilings, floor-to-ceiling windows, and a seamless indoor-outdoor flow, this home offers the perfect blend of elegance and functionality.
    The villa features a spacious living area, modern kitchen with island, ensuite bedrooms, private garden, and smart home integration. Ideal for families or professionals looking for upscale coastal living.`,
    construction_status: "completed",
    address: `Maldives`,
    status: "published",
    latitude: 6.337571,
    longitude: 3.702276,
    construction_end_year: 2024,
    size: `250sqm`,
    property_type: `Loft`,
    beds: '2',
    baths: '2',
    amenities: shuffleArray(dummy_amenities)?.slice(0, 7),
    stay_duration: `year`,
    transaction_type: [`rent`, `buy`],
    created_at: (new Date()).toISOString(),
    single_unit: false
  },
  {
    id: 5,
    photos: ['/images/listings/listing_image-5.png'],
    name: `Elysium`,
    price: 750000,
    currency: "NGN",
    description: `Discover luxury and comfort in this beautifully designed 4-bedroom villa, nestled in a quiet and secure neighborhood of Victoria Island. With high ceilings, floor-to-ceiling windows, and a seamless indoor-outdoor flow, this home offers the perfect blend of elegance and functionality.
    The villa features a spacious living area, modern kitchen with island, ensuite bedrooms, private garden, and smart home integration. Ideal for families or professionals looking for upscale coastal living.`,
    construction_status: "completed",
    address: `Lekki, Lagos`,
    status: "published",
    latitude: 6.667571,
    longitude: 3.701776,
    construction_end_year: 2027,
    size: `325sqm`,
    property_type: `Villa`,
    beds: '3',
    baths: '4',
    amenities: [],
    stay_duration: `month`,
    transaction_type: [`rent`, `buy`, `shortlet`],
    created_at: (new Date()).toISOString(),
    single_unit: true
  },
  {
    id: 6,
    photos: shuffleArray(dummy_property_images)?.slice(0, 1),
    name: `Areva`,
    price: 1300000,
    currency: "NGN",
    description: `Discover luxury and comfort in this beautifully designed 4-bedroom villa, nestled in a quiet and secure neighborhood of Victoria Island. With high ceilings, floor-to-ceiling windows, and a seamless indoor-outdoor flow, this home offers the perfect blend of elegance and functionality.
    The villa features a spacious living area, modern kitchen with island, ensuite bedrooms, private garden, and smart home integration. Ideal for families or professionals looking for upscale coastal living.`,
    construction_status: "completed",
    address: `Wuse, Abuja`,
    status: "published",
    latitude: 6.667571, 
    longitude: 3.551776,
    construction_end_year: 2022,
    size: `300sqm`,
    property_type: `Apartment`,
    beds: "1",
    baths: "1",
    amenities: shuffleArray(dummy_amenities)?.slice(0, 5),
    stay_duration: `month`,
    transaction_type: [`buy`],
    created_at: (new Date()).toISOString(),
    single_unit: false
  },
];

export const rental_properties = shuffleArray(
  dummy_properties?.filter((item) => item?.transaction_type?.includes('rent'))
);

export const purchase_properties = shuffleArray(
  dummy_properties?.filter((item) => item.transaction_type?.includes('buy'))
);

export const shortlet_properties = shuffleArray(
  dummy_properties?.filter((item) => item.transaction_type?.includes('shortlet'))
);
