'use client';

import {Box, Center, Divider, HStack, Icon} from '@chakra-ui/react';
import React, {Suspense, useCallback, useContext, useEffect, useState} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import AddressAutocomplete from './PlaceSelection';
import ListingTypeFilter from './ListingType';
import PropertyTypeFilter from './PropertyType';
import BedsAndBathsFilter from './BedsAndBaths';
import PriceFilter from './Price';
import { FiSearch } from 'react-icons/fi';
import { useGetFilterParams } from '@/utils/hooks/useGetFilterParams';
import { CustomerContext } from '@/app/context';

import { formatObjectEntriesToQuery } from '@/utils/formatting/string';
import MobileFilter, { AllFilters } from './MobileFilter';
import { Filters } from '@/utils/types/general';

interface PlacePrediction {
  place_id: string;
  description: string;
};

interface ListingFilterProps {
  isSearchFilter?: boolean;
  refetch?: () => void;
  filterRef?: React.MutableRefObject<Filters>
}

export const ListingsFilterWithoutSuspense = ({ isSearchFilter, refetch, filterRef }: ListingFilterProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const filterParams = useGetFilterParams();
  const { type: transactionType } = useContext(CustomerContext);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isShowingAllFilters, setIsShowingAllFilters] = useState(false);

  const [coordinates, setCoordinates] = useState<{lng: number; lat: number}|null>({lng: 3.406448, lat: 6.465422});
  const [address, setAddress] = useState("Lagos");
  const [listingTypes, setListingTypes] = useState<string[]>([]);
  const [propertyTypes, setPropertyTypes] = useState<string[]>([]);
  const [prices, setPrices] = useState({ min: 0, max: 0 });
  const [bedrooms, setBedrooms] = useState<{min?: number; max?: number;}>({ min: undefined, max: undefined });
  const [bathrooms, setBathrooms] = useState<{min?: number; max?: number;}>({ min: undefined, max: undefined });

  const startSubmitting = () => {
    setIsSubmitting(true);
  }
  const stopSubmitting = () => {
    setIsSubmitting(false);
  }

  const displayAllFilters = () => {
    setIsShowingAllFilters(true);
  };
  const hideAllFilters = () => {
    setIsShowingAllFilters(false);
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
  const handlePlaceSelect = useCallback(async (place: PlacePrediction) => {
    if (!place.place_id) return;

    try {
      const {Place} = (await google.maps.importLibrary('places')) as google.maps.PlacesLibrary;

      const placeInstance = new Place({
          id: place.place_id,
          requestedLanguage: 'en',
      });

      await placeInstance.fetchFields({
          fields: ['location', 'displayName'],
      });

      if (placeInstance.location) {
          const lat = placeInstance.location.lat();
          const lng = placeInstance.location.lng();
          setCoordinates({lat, lng});
          setAddress(place.description);
      } else {
          console.error('No location data found for place');
      }
    } catch (error) {
      console.error('Error with new Places API:', error);
    }
  }, []);
  const removeLocation = () => {
    setAddress("");
    setCoordinates(null);
  };

  const submitFilters = () => {
    const values = {
      min_price: prices.min,
      max_price: prices.max,
      location: encodeURIComponent(address),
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
  };
  
  useEffect(() => {
    if (!pathname.includes("/search")) return;

    const { maxPrice, minPrice, longitude, latitude, location, min_beds, max_beds, min_baths, max_baths, listingType, propertyType } = filterParams;
    
    selectPrice(minPrice, maxPrice);
    setCoordinates(typeof longitude === 'number' && typeof latitude === 'number' ? { lng: longitude, lat: latitude } : null);
    setAddress(location);
    selectBedrooms(min_beds, max_beds);
    selectBathrooms(min_baths, max_baths);
    selectListingType(listingType);
    selectPropertyType(propertyType);

    startSubmitting();
  }, [router, pathname]);

  useEffect(() => {
    if (!filterRef?.current) return;
    filterRef.current = { transactionType, location: address, coordinates, prices, bathrooms, bedrooms, listingTypes, propertyTypes };
  }, [filterRef, address, coordinates, prices, bathrooms, bedrooms, listingTypes, propertyTypes, transactionType]);

  useEffect(() => {
    if (isSubmitting) {
      submitFilters();
      stopSubmitting();
      
      if (refetch) {
        refetch();
      }
    }
  }, [isSubmitting, stopSubmitting, refetch, address, coordinates, prices, bathrooms, bedrooms, listingTypes, propertyTypes, transactionType]);

  return (
    <>
    {
      isSearchFilter ?
        <HStack width="100%" gap="12px" display={{ md: "flex", base: "none" }}>
          <ListingTypeFilter
            submitAllFilters={startSubmitting}
            isSubmittingAllFilters
            isSearchFilter
            isDisabled={false}
            value={listingTypes}
            selectListingType={selectListingType}
          />
          <PropertyTypeFilter
            submitAllFilters={startSubmitting}
            isSubmittingAllFilters
            isSearchFilter
            value={propertyTypes}
            selectPropertyTypes={selectPropertyType}
          />
          <BedsAndBathsFilter
            submitAllFilters={startSubmitting}
            isSubmittingAllFilters
            isSearchFilter
            beds={bedrooms}
            selectBedrooms={selectBedrooms}
            bathrooms={bathrooms}
            selectBathrooms={selectBathrooms}
          />
          <PriceFilter
            submitAllFilters={startSubmitting}
            isSubmittingAllFilters
            isSearchFilter
            selectPrice={selectPrice}
            price={prices}
          />
        </HStack> :
        <Box
          id="listings-filter"
          width={`100%`}
          margin={`0px auto`}
          bg={`background.2`}
          padding={{ lg: "28px 24px", base: "12px" }}
          borderRadius={{ lg: "24px", base: "12px" }}
          transition=".5s"
          display={{ md: "block", base: "none" }}
        >
          <HStack
            gap="12px"
            transition={`.2s`}
            color={`Grey.2`}
            maxHeight={{ lg: "116px", md: "68px" }}
            divider={
              <Divider
                orientation="vertical"
                borderColor={`border_color.2 !important`}
                margin={`0px !important`}
                minH={{ xl: "60px", base: "48px" }}
                display="block"
              />
            }
          >
            <AddressAutocomplete
              removeLocation={removeLocation}
              inputValue={address}
              coordinates={coordinates}
              setInputValue={setAddress}
              onPlaceSelect={handlePlaceSelect}
            />
            <PropertyTypeFilter
              value={propertyTypes}
              selectPropertyTypes={selectPropertyType}
            />
            <BedsAndBathsFilter
              beds={bedrooms}
              selectBedrooms={selectBedrooms}
              bathrooms={bathrooms}
              selectBathrooms={selectBathrooms}
            />

            <ListingTypeFilter
              value={listingTypes}
              selectListingType={selectListingType}
            />
            <PriceFilter
              selectPrice={selectPrice}
              price={prices}
            />

            <Center
              transition={`.5s`}
              cursor={`pointer`}
              boxSize={{ lg: "55px", base: "40px" }}
              minW={{ lg: "55px", base: "40px" }}
              bg={`brand_color`}
              borderRadius={`50%`}
              onClick={startSubmitting}
            >
              <Icon as={FiSearch} fontSize={{ lg: "24px", base: "16px" }} />
            </Center>
          </HStack>
        </Box>
    }
    <MobileFilter 
      submitFilters={startSubmitting}
      inputValue={address}
      setInputValue={setAddress}
      onPlaceSelect={handlePlaceSelect}
      removeLocation={removeLocation}
      isShowingAllFilters={isShowingAllFilters} 
      displayAllFilters={displayAllFilters} 
      hideAllFilters={hideAllFilters} 
    />
    <AllFilters
      isShowingAllFilters={isShowingAllFilters}
      displayAllFilters={displayAllFilters}
      hideAllFilters={hideAllFilters}
      price={prices}
      propertyType={propertyTypes}
      bathrooms={bathrooms}
      bedrooms={bedrooms}
      listingType={listingTypes}
      selectPrice={selectPrice}
      selectPropertyTypes={selectPropertyType}
      selectBathrooms={selectBathrooms}
      selectBedrooms={selectBedrooms}
      selectListingType={selectListingType}
    />
    </>
  );
};

export const ListingFilter = ({ isSearchFilter, refetch, filterRef }: ListingFilterProps) => {

  return (
    <Suspense>
      <ListingsFilterWithoutSuspense isSearchFilter={isSearchFilter} refetch={refetch} filterRef={filterRef} />
    </Suspense>
  )
};