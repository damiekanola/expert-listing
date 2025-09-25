import { usePathname, useSearchParams } from "next/navigation";
import { useMemo } from "react";


type FilterParams =  {
    sort: string;
    minPrice: number;
    maxPrice: number;
    location: string;
    longitude: number;
    latitude: number;
    min_beds: number | undefined;
    max_beds: number | undefined;
    min_baths: number | undefined;
    max_baths: number | undefined;
    listingType: string[];
    propertyType: string[];
    transactionType: string;
};

export function useGetFilterParams(): FilterParams {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const filters = useMemo(() => {
        const sort = searchParams.get('sort') ? String(searchParams.get('sort')) : "";
        const minPrice = Number(searchParams.get('min_price')) >= 0 ? Number(searchParams.get('min_price')) : 0;
        const maxPrice = Number(searchParams.get('max_price')) >= 0 ? Number(searchParams.get('max_price')) : 0;
        const location = searchParams.get('location') || "Lagos";
        const longitude = !isNaN(Number(searchParams.get('longitude'))) && searchParams.get('longitude')?.length ? Number(searchParams.get('longitude')) : 3.406448;
        const latitude = !isNaN(Number(searchParams.get('latitude'))) && searchParams.get('latitude')?.length ? Number(searchParams.get('latitude')) : 6.465422;
        const min_beds = Number(searchParams.get('min_bedrooms')) >= 0 ? Number(searchParams.get('min_bedrooms')) : undefined;
        const max_beds = Number(searchParams.get('max_bedrooms')) >= 0 ? Number(searchParams.get('max_bedrooms')) : undefined;
        const min_baths = Number(searchParams.get('min_bathrooms')) >= 0 ? Number(searchParams.get('min_bathrooms')) : undefined;
        const max_baths = Number(searchParams.get('max_bathrooms')) >= 0 ? Number(searchParams.get('max_bathrooms')) : undefined;
        const listingType = searchParams.getAll('listing_type') || [];
        const propertyType = searchParams.getAll('property_type') || [];
        const transactionType = searchParams.get('transaction_type') || 'sale';

        return {
            sort,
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
            transactionType
        }
    }, [searchParams, pathname]);

    return filters
}