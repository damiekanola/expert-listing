import { useSearchParams } from "next/navigation";


export function useGetFilterParams() {
    const searchParams = useSearchParams();
    const minPrice = Number(searchParams.get('min_price')) >= 0 ? Number(searchParams.get('min_price')) : 0;
    const maxPrice = Number(searchParams.get('max_price')) >= 0 ? Number(searchParams.get('max_price')) : 0;
    const location = searchParams.get('location') || "Lagos";
    const longitude = !isNaN(Number(searchParams.get('longitude'))) ? Number(searchParams.get('longitude')) : 3.406448;
    const latitude = !isNaN(Number(searchParams.get('latitude'))) ? Number(searchParams.get('latitude')) : 6.465422;
    const min_beds = Number(searchParams.get('min_bedrooms')) >= 0 ? Number(searchParams.get('min_bedrooms')) : undefined;
    const max_beds = Number(searchParams.get('max_bedrooms')) >= 0 ? Number(searchParams.get('max_bedrooms')) : undefined;
    const min_baths = Number(searchParams.get('min_bathrooms')) >= 0 ? Number(searchParams.get('min_bathrooms')) : undefined;
    const max_baths = Number(searchParams.get('max_bathrooms')) >= 0 ? Number(searchParams.get('max_bathrooms')) : undefined;
    const listingType = searchParams.getAll('listing_type') || [];
    const propertyType = searchParams.getAll('property_type') || [];
    const customerType = searchParams.get('transaction_type') || 'sale';

    return {
        minPrice,
        maxPrice,
        location,
        longitude,
        latitude,
        min_beds,
        max_beds,
        min_baths,
        max_baths,
        listingType,
        propertyType,
        customerType,
    }
}