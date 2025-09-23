'use client';

import {Box, Center, Divider, HStack, Icon} from '@chakra-ui/react';
import React, {Suspense, useState} from 'react';
import AddressAutocomplete from './PlaceSelection';
import ListingTypeFilter from './ListingType';
import PropertyTypeFilter from './PropertyType';
import BedsAndBathsFilter from './BedsAndBaths';
import PriceFilter from './Price';
import { FiSearch } from 'react-icons/fi';
import MobileFilter, { AllFilters } from './MobileFilter';

interface ListingFilterProps {
  isSearchFilter?: boolean;
  location: string;
  coordinates: { lng: number; lat: number; }|null;
  listingTypes: string[];
  propertyTypes: string[];
  prices: { min: number; max: number; };
  bedrooms: { min?: number; max?: number; };
  bathrooms: { min?: number; max?: number; };
  selectPropertyType: (values: string[]) => void;
  selectListingType: (values: string[]) => void;
  selectPrice: (min: number, max: number) => void;
  selectBathrooms: (min?: number, max?: number) => void;
  selectBedrooms: (min?: number, max?: number) => void;
  submitFilters: () => void;
  isSuggestionsOpen: boolean;
  removeLocation: () => void;
  suggestionFetchError: string;
  locationSuggestions: {place_id: string; description: string}[];
  isLoadingSuggestions: boolean;
  handleSuggestionClick: (place: {place_id: string; description: string}) => void;
  handleLocationInputChange: React.ChangeEventHandler<HTMLInputElement>;
}

export const ListingsFilterWithoutSuspense = ({ 
  isSearchFilter,
  location,
  coordinates,
  listingTypes,
  propertyTypes,
  prices,
  bedrooms,
  bathrooms,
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
}: ListingFilterProps) => {

  const [isShowingAllFilters, setIsShowingAllFilters] = useState(false);

  const displayAllFilters = () => {
    setIsShowingAllFilters(true);
  };
  const hideAllFilters = () => {
    setIsShowingAllFilters(false);
  }

  return (
    <>
    {
      isSearchFilter ?
        <HStack width="100%" gap="12px" display={{ md: "flex", base: "none" }}>
          <ListingTypeFilter
            submitAllFilters={submitFilters}
            isSubmittingAllFilters
            isSearchFilter
            isDisabled={false}
            value={listingTypes}
            selectListingType={selectListingType}
          />
          <PropertyTypeFilter
            submitAllFilters={submitFilters}
            isSubmittingAllFilters
            isSearchFilter
            value={propertyTypes}
            selectPropertyTypes={selectPropertyType}
          />
          <BedsAndBathsFilter
            submitAllFilters={submitFilters}
            isSubmittingAllFilters
            isSearchFilter
            beds={bedrooms}
            selectBedrooms={selectBedrooms}
            bathrooms={bathrooms}
            selectBathrooms={selectBathrooms}
          />
          <PriceFilter
            submitAllFilters={submitFilters}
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
              inputValue={location}
              coordinates={coordinates}
              isLoading={isLoadingSuggestions}
              error={suggestionFetchError}
              results={locationSuggestions}
              isSugOpen={isSuggestionsOpen}
              handleInputChange={handleLocationInputChange}
              removeLocation={removeLocation}
              handleSuggestionClick={handleSuggestionClick}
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
              onClick={submitFilters}
            >
              <Icon as={FiSearch} fontSize={{ lg: "24px", base: "16px" }} />
            </Center>
          </HStack>
        </Box>
    }
    <MobileFilter 
      isShowingAllFilters={isShowingAllFilters}
      displayAllFilters={displayAllFilters}
      hideAllFilters={hideAllFilters}
      inputValue={location}
      error={suggestionFetchError}
      results={locationSuggestions}
      isSugOpen={isSuggestionsOpen}
      handleInputChange={handleLocationInputChange}
      removeLocation={removeLocation}
      handleSuggestionClick={handleSuggestionClick}
      submitFilters={submitFilters}
    />
    <AllFilters
      isShowingAllFilters={isShowingAllFilters}
      displayAllFilters={displayAllFilters}
      hideAllFilters={hideAllFilters}
      price={prices}
      bedrooms={bedrooms}
      bathrooms={bathrooms}
      propertyType={propertyTypes}
      listingType={listingTypes}
      selectPrice={selectPrice}
      selectBedrooms={selectBedrooms}
      selectBathrooms={selectBathrooms}
      selectPropertyTypes={selectPropertyType}
      selectListingType={selectListingType}
      submitFilters={submitFilters}
    />
    </>
  );
};

export const ListingFilter = ({ 
  isSearchFilter,
  location,
  coordinates,
  listingTypes,
  propertyTypes,
  prices,
  bedrooms,
  bathrooms,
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
}: ListingFilterProps) => {

  return (
    <Suspense>
      <ListingsFilterWithoutSuspense 
        isSearchFilter={isSearchFilter} 
        location={location}
        coordinates={coordinates}
        listingTypes={listingTypes}
        propertyTypes={propertyTypes}
        prices={prices}
        bedrooms={bedrooms}
        bathrooms={bathrooms}
        selectPropertyType={selectPropertyType}
        selectListingType={selectListingType}
        selectPrice={selectPrice}
        selectBathrooms={selectBathrooms}
        selectBedrooms={selectBedrooms}
        submitFilters={submitFilters}
        isSuggestionsOpen={isSuggestionsOpen}
        removeLocation={removeLocation}
        suggestionFetchError={suggestionFetchError}
        locationSuggestions={locationSuggestions}
        isLoadingSuggestions={isLoadingSuggestions}
        handleSuggestionClick={handleSuggestionClick}
        handleLocationInputChange={handleLocationInputChange}
      />
    </Suspense>
  )
};