import { usePathname, useRouter } from "next/navigation";
import { useGetFilterParams } from "./useGetFilterParams";
import { useContext, useEffect, useMemo, useState } from "react";
import { formatObjectEntriesToQuery } from "../formatting/string";
import { CustomerContext } from "@/app/context";
import { useGetAddressAutoComplete } from "@/components/home/ListingFilter/PlaceSelection";
import { useQueryClient } from "@tanstack/react-query";



export function useFilters({ wrapperRef }: { wrapperRef: React.RefObject<HTMLElement>; }) {
  const pathname = usePathname();
  const router = useRouter();
  const filterParams = useGetFilterParams();
  const { type: transactionType } = useContext(CustomerContext);
  const queryClient = useQueryClient();

  const [coordinates, setCoordinates] = useState<{lng: number; lat: number}|null>({ lng: 3.406448, lat: 6.465422 });
  const [finalLocation, setFinalLocation] = useState("");
  const [location, setLocation] = useState("Lagos");
  const [listingTypes, setListingTypes] = useState<string[]>([]);
  const [propertyTypes, setPropertyTypes] = useState<string[]>([]);
  const [prices, setPrices] = useState({ min: 0, max: 0 });
  const [bedrooms, setBedrooms] = useState<{min?: number; max?: number;}>({ min: undefined, max: undefined });
  const [bathrooms, setBathrooms] = useState<{min?: number; max?: number;}>({ min: undefined, max: undefined });

  const selectLocation = (value: string) => {
    setLocation(value);
  }
  const selectCoordinates = (value: { lng: number; lat: number; }|null) => {
    setCoordinates(value);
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
  const { 
    removeLocation,
    handleSuggestionClick,
    error: suggestionFetchError,
    results: locationSuggestions,
    isSugOpen: isSuggestionsOpen,
    isLoading: isLoadingSuggestions,
    handleInputChange: handleLocationInputChange,
  } = useGetAddressAutoComplete({ selectLocation, selectCoordinates, wrapRef: wrapperRef });

  const submitFilters = () => {
    const values = {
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
    setFinalLocation(location);

    queryClient.invalidateQueries({ queryKey: ['listing-with-filters'] })
  };

  const fetchUrl = useMemo(() => {
    const values = {
        transaction_type: transactionType,
        min_price: prices.min,
        max_price: prices.max,
        min_bathrooms: bathrooms.min,
        max_bathrooms: bathrooms.max,
        min_bedrooms: bedrooms.min,
        max_bedrooms: bedrooms.max,
        longitude: coordinates?.lng,
        latitude: coordinates?.lat,
        property_type: propertyTypes,
        listing_type: listingTypes
    };
    const query = Object
      .entries(values)
      .filter(([key, value]) => Boolean(key) && Boolean(value))
      .map(formatObjectEntriesToQuery)
      .filter((value) => Boolean(value))
      .join('&');
    return `https://expertlisting-a5870bda380c.herokuapp.com/api/v1/listings/customer/listings/?${query}`;
  }, [pathname, transactionType, prices, bathrooms, bedrooms, coordinates, propertyTypes, listingTypes]);
  
  useEffect(() => {
    if (!pathname.includes("/search")) return;

    const { maxPrice, minPrice, longitude, latitude, location, min_beds, max_beds, min_baths, max_baths, listingType, propertyType } = filterParams;
    
    selectPrice(minPrice, maxPrice);
    selectCoordinates(typeof longitude === 'number' && typeof latitude === 'number' ? { lng: longitude, lat: latitude } : null);
    setFinalLocation(location);
    selectLocation(location);
    selectBedrooms(min_beds, max_beds);
    selectBathrooms(min_baths, max_baths);
    selectListingType(listingType);
    selectPropertyType(propertyType);
  }, []);
  
  return {
    fetchUrl,
    finalLocation,
    location,
    coordinates,
    listingTypes,
    propertyTypes,
    prices,
    bedrooms,
    bathrooms,
    selectLocation,
    selectCoordinates,
    selectPropertyType,
    selectListingType,
    selectPrice,
    selectBathrooms,
    selectBedrooms,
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