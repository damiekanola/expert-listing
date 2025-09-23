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

export async function fetchListingsWithFilters (url: string) {
    try {
        const result = await axios.get(url);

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

export async function fetchSimilarListings (propertyId: string) {
    try {
        const url = `${BASE_URL}/listings/customer/listings/${propertyId}/similar/`;
        const result = await axios.get(url);
        return result.data
    } catch (error) {
        console.error((error as Error).message);
    }
};