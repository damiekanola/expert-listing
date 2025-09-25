import { usePathname, useRouter } from "next/navigation";
import { useGetFilterParams } from "./useGetFilterParams";
import { useEffect, useState } from "react";
import { formatObjectEntriesToQuery } from "../formatting/string";
import { useGetAddressAutoComplete } from "@/components/home/ListingFilter/PlaceSelection";


export function useFilters({ wrapperRef }: { wrapperRef: React.RefObject<HTMLElement>; }) {
  const pathname = usePathname();
  const router = useRouter();
  const filterParams = useGetFilterParams();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [coordinates, setCoordinates] = useState<{lng: number; lat: number}|null>({ lng: 3.406448, lat: 6.465422 });
  const [finalLocation, setFinalLocation] = useState("");
  const [location, setLocation] = useState("Lagos");
  const [transactionType, setTransactionType] = useState("");
  const [listingTypes, setListingTypes] = useState<string[]>([]);
  const [propertyTypes, setPropertyTypes] = useState<string[]>([]);
  const [prices, setPrices] = useState({ min: 0, max: 0 });
  const [bedrooms, setBedrooms] = useState<{min?: number; max?: number;}>({ min: undefined, max: undefined });
  const [bathrooms, setBathrooms] = useState<{min?: number; max?: number;}>({ min: undefined, max: undefined });
  const [sort, setSort] = useState("");

  const selectLocation = (value: string) => {
    setLocation(value);
  };
  const selectCoordinates = (value: { lng: number; lat: number; }|null) => {
    setCoordinates(value);
  };
  const selectTransactionType = (value: string) => {
    setTransactionType(value);
  }
  const selectPropertyType = (value: string[]) => {
    setPropertyTypes(value);
  };
  const selectListingType = (value: string[]) => {
    setListingTypes(value);
  };
  const selectPrice = (min: number, max: number) => {
    setPrices({ min, max });
  };
  const selectBedrooms = (minValue?: number, maxValue?: number) => {
    setBedrooms({ min: minValue, max: maxValue });
  };
  const selectBathrooms = (minValue?: number, maxValue?: number) => {
    setBathrooms({ min: minValue, max: maxValue });
  };
  const selectSort = (value: string) => {
    setSort(value);
  };
  const { 
    removeLocation,
    handleSuggestionClick,
    error: suggestionFetchError,
    results: locationSuggestions,
    isSugOpen: isSuggestionsOpen,
    isLoading: isLoadingSuggestions,
    handleInputChange: handleLocationInputChange,
  } = useGetAddressAutoComplete({ selectLocation, selectCoordinates, wrapRef: wrapperRef });

  const startSubmitting = () => {
    setIsSubmitting(true);
  };
  const stopSubmitting = () => {
    setIsSubmitting(false);
  }

  const submitFilters = () => {
    startSubmitting();
  };

  const [fetchUrl, setFetchUrl] = useState("");
  
  useEffect(() => {
    if (isSubmitting) {
      const values = {
        sort: encodeURIComponent(sort),
        min_price: prices.min,
        max_price: prices.max,
        location: encodeURIComponent(location),
        longitude: coordinates?.lng,
        latitude: coordinates?.lat,
        min_bedrooms: bedrooms.min,
        max_bedrooms: bedrooms.max,
        min_bathrooms: bathrooms.min,
        max_bathrooms: bathrooms.max,
        listing_type: listingTypes,
        transaction_type: transactionType,
        property_type: propertyTypes
      };

      const query = Object
        .entries(values)
        .filter(([key, value]) => Boolean(key) && Boolean(value))
        .map(formatObjectEntriesToQuery)
        .filter((value) => Boolean(value))
        .join("&");
      router.push(`/search?${query}`);

      stopSubmitting();
      setFinalLocation(location);
    }
  }, [isSubmitting, stopSubmitting, fetchUrl, pathname, transactionType, sort, prices, bathrooms, bedrooms, coordinates, propertyTypes, listingTypes]);
  
  useEffect(() => {
    selectSort(filterParams.sort);
    selectPrice(filterParams.minPrice, filterParams.maxPrice);
    selectCoordinates(typeof filterParams.longitude === 'number' && typeof filterParams.latitude === 'number' ? { lng: filterParams.longitude, lat: filterParams.latitude } : null);
    setFinalLocation(filterParams.location);
    selectLocation(filterParams.location);
    selectBedrooms(filterParams.min_beds, filterParams.max_beds);
    selectBathrooms(filterParams.min_baths, filterParams.max_baths);
    selectListingType(filterParams.listingType);
    selectPropertyType(filterParams.propertyType);
    selectTransactionType(filterParams.transactionType);

    const values = {
      transaction_type: filterParams.transactionType,
      sort: filterParams.sort,
      min_price: filterParams.minPrice,
      max_price: filterParams.maxPrice,
      min_bathrooms: filterParams.min_baths,
      max_bathrooms: filterParams.max_baths,
      min_bedrooms: filterParams.min_beds,
      max_bedrooms: filterParams.max_beds,
      longitude: filterParams.longitude,
      latitude: filterParams.latitude,
      property_type: filterParams.propertyType,
      listing_type: filterParams.listingType
    };
    const query = Object
      .entries(values)
      .filter(([key, value]) => Boolean(key) && Boolean(value))
      .map(formatObjectEntriesToQuery)
      .filter((value) => Boolean(value))
      .join('&');

    setFetchUrl(`https://expertlisting-a5870bda380c.herokuapp.com/api/v1/listings/customer/listings/?${query}`);
  }, [filterParams]);
  
  return {
    fetchUrl,
    finalLocation,
    location,
    coordinates,
    transactionType,
    listingTypes,
    propertyTypes,
    prices,
    bedrooms,
    bathrooms,
    sort,
    selectLocation,
    selectCoordinates,
    selectTransactionType,
    selectPropertyType,
    selectListingType,
    selectPrice,
    selectBathrooms,
    selectBedrooms,
    selectSort,
    submitFilters,
    isSuggestionsOpen,
    removeLocation,
    suggestionFetchError,
    locationSuggestions,
    isLoadingSuggestions,
    handleSuggestionClick,
    handleLocationInputChange
  }
}