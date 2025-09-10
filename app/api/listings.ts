import { formatObjectEntriesToQuery } from "@/utils/formatting/string";
import axios from "axios";

const BASE_URL = "https://expertlisting-a5870bda380c.herokuapp.com/api/v1";

export async function fetchListings(url?: string, query?: string) {
    try {
        const result = await axios.get(url ? url : `${BASE_URL}/listings/customer/listings/${query ? `?${query}` : ''}`);
        return result.data;
    } catch (error) {
        console.error((error as Error).message);
        throw error;
    }
}

export async function fetchListingsWithFitlers (pageParam: any, filters: { [key: string]: number | string | string[] }) {
    try {
        const values = {
            property_type: filters.propertyType,
            min_price: filters.minPrice,
            max_price: filters.maxPrice,
            min_bathrooms: filters.min_bathrooms,
            max_bathrooms: filters.max_bathrooms,
            min_bedrooms: filters.min_bedrooms,
            max_bedrooms: filters.max_bedrooms,

            // I commented these fields out, since the Backend hasn't been properly implemented to handle them
            // longitude: filters.longitude,
            // latitude: filters.latitude,
            // location: filters.location
        };

        const query = Object.entries(values).filter(([key, value]) => Boolean(key) && Boolean(value)).map(formatObjectEntriesToQuery).join('&');
        const result = await axios.get(`${pageParam ? pageParam : BASE_URL}/listings/customer/listings/?${query}`);
        return result.data;
    } catch (error) {
        console.error((error as Error).message);
        throw error
    }
};

export async function fetchListingDetails (propertyId: string) {
    try {
        const url = `${BASE_URL}/listings/customer/listings/${propertyId}/`;
        const result = await axios.get(url);
        return result.data
    } catch (error) {
        console.error((error as Error).message);
    }
};

export async function fetchSimilarlistings (propertyId: string) {
    try {
        const url = `${BASE_URL}/listings/customer/listings/${propertyId}/similar/`;
        const result = await axios.get(url);
        return result.data
    } catch (error) {
        console.error((error as Error).message);
    }
};