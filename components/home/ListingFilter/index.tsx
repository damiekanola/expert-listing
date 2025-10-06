'use client';

import {Box, Button, Center, Divider, HStack, Icon} from '@chakra-ui/react';
import React, {Suspense, useState} from 'react';
import AddressAutocomplete from './PlaceSelection';
import ListingTypeFilter from './ListingType';
import PropertyTypeFilter from './PropertyType';
import BedsAndBathsFilter from './BedsAndBaths';
import PriceFilter from './Price';
import { FiSearch } from 'react-icons/fi';
import MobileFilter, { AllFilters } from './MobileFilter';
import { BiSearch } from 'react-icons/bi';
import TransactionTypeFilter from './TransactionTypeFilter';

interface ListingFilterProps {
  id?: string;
  isHeaderFilter?: boolean;
  isSearchFilter?: boolean;
  location: string;
  coordinates: { lng: number; lat: number; }|null;
  transactionType: string;
  listingTypes: string[];
  propertyTypes: string[];
  prices: { min: number; max: number; };
  bedrooms: { min?: number; max?: number; };
  bathrooms: { min?: number; max?: number; };
  selectTransactionType: (value: string) => void;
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
  handleSuggestionClick: (place: {place_id: string; description: string}, callback?: () => void) => void;
  handleLocationInputChange: (event: React.ChangeEvent<HTMLInputElement>, callback?: () => void) => void;
}

export const ListingsFilterWithoutSuspense = ({ 
  id,
  isHeaderFilter,
  isSearchFilter,
  location,
  coordinates,
  transactionType,
  listingTypes,
  propertyTypes,
  prices,
  bedrooms,
  bathrooms,
  selectTransactionType,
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
      isHeaderFilter ?
        <HStack id={id} gap="0" px="8px" width="100%" height="56px" maxWidth="800px" border="1px solid" borderColor="border_color.1" rounded="full" outline="4px solid" outlineColor="#F2F4F7">
          <HStack gap="0" flex="1" divider={
            <Divider
              orientation="vertical"
              borderColor={`border_color.2 !important`}
              margin={`0px !important`}
              minH={{ xl: "40px", base: "32px" }}
              display="block"
            />}
          >
            <AddressAutocomplete
              id={`header-location-filter-${id}`}
              isHeaderFilter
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
              id={`header-property-type-filter-${id}`}
              isHeaderFilter
              value={propertyTypes}
              selectPropertyTypes={selectPropertyType}
            />
            <BedsAndBathsFilter
              id={`header-beds-and-baths-filters-${id}`}
              isHeaderFilter
              beds={bedrooms}
              selectBedrooms={selectBedrooms}
              bathrooms={bathrooms}
              selectBathrooms={selectBathrooms}
            />
            <PriceFilter
              id={`header-price-filter${id}`}
              isHeaderFilter
              selectPrice={selectPrice}
              price={prices}
              placeholder="Price Range"
            />
          </HStack>
          <Button onClick={submitFilters} variant="unstyled" display="flex" alignItems="center" justifyContent="center" width="40px" minWidth="40px" height="40px" rounded="full" bg="Green.2" color="White">
            <Icon as={BiSearch} boxSize="20px" minWidth="20px" size={20} />
          </Button>
        </HStack> :
        isSearchFilter ?
          <HStack width="100%" gap="12px" display={{ md: "flex", base: "none" }}>
            <TransactionTypeFilter
              id={`${id}-search-transactionType-type-filter`}
              isSearchFilter
              isSubmittingAllFilters
              submitAllFilters={submitFilters}
              value={transactionType}
              selectTransactionType={selectTransactionType}
            />
            <PropertyTypeFilter
              id={`${id}-search-property-type-filter`}
              submitAllFilters={submitFilters}
              isSubmittingAllFilters
              isSearchFilter
              value={propertyTypes}
              selectPropertyTypes={selectPropertyType}
            />
            <BedsAndBathsFilter
              id={`${id}-search-beds-and-baths-filters`}
              submitAllFilters={submitFilters}
              isSubmittingAllFilters
              isSearchFilter
              beds={bedrooms}
              selectBedrooms={selectBedrooms}
              bathrooms={bathrooms}
              selectBathrooms={selectBathrooms}
            />
            <PriceFilter
              isSearchFilter
              isSubmittingAllFilters
              submitAllFilters={submitFilters}
              id={`${id}-search-price-filter`}
              selectPrice={selectPrice}
              price={prices}
            />
            <ListingTypeFilter
              id={`${id}-search-listing-type-filter`}
              isSearchFilter
              isSubmittingAllFilters
              submitAllFilters={submitFilters}
              value={listingTypes}
              selectListingType={selectListingType}
            />
          </HStack> :
          <Box
            id={`${id}-default-listings-filter`}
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
                id={`default-location-filter-${id}`}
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
                id={`default-property-type-filter-${id}`}
                value={propertyTypes}
                selectPropertyTypes={selectPropertyType}
              />
              <BedsAndBathsFilter
                id={`default-beds-and-baths-filters-${id}`}
                beds={bedrooms}
                selectBedrooms={selectBedrooms}
                bathrooms={bathrooms}
                selectBathrooms={selectBathrooms}
              />
              <PriceFilter
                id={`default-price-filter${id}`}
                selectPrice={selectPrice}
                price={prices}
                placeholder="Price Range"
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
      id={`mobile-listing-filters-${id}`}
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
      id={`all_filters_${id}`}
      isShowingAllFilters={isShowingAllFilters}
      displayAllFilters={displayAllFilters}
      hideAllFilters={hideAllFilters}
      price={prices}
      bedrooms={bedrooms}
      bathrooms={bathrooms}
      propertyType={propertyTypes}
      listingType={listingTypes}
      transactionType={transactionType}
      selectPrice={selectPrice}
      selectBedrooms={selectBedrooms}
      selectBathrooms={selectBathrooms}
      selectPropertyTypes={selectPropertyType}
      selectListingType={selectListingType}
      selectTransactionType={selectTransactionType}
      submitFilters={submitFilters}
    />
    </>
  );
};

export const ListingFilter = ({ 
  id,
  isHeaderFilter,
  isSearchFilter,
  location,
  coordinates,
  transactionType,
  listingTypes,
  propertyTypes,
  prices,
  bedrooms,
  bathrooms,
  selectTransactionType,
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
  handleLocationInputChange,
}: ListingFilterProps) => {

  return (
    <Suspense>
      <ListingsFilterWithoutSuspense 
        id={id}
        isHeaderFilter={isHeaderFilter}
        isSearchFilter={isSearchFilter} 
        location={location}
        coordinates={coordinates}
        transactionType={transactionType}
        listingTypes={listingTypes}
        propertyTypes={propertyTypes}
        prices={prices}
        bedrooms={bedrooms}
        bathrooms={bathrooms}
        selectTransactionType={selectTransactionType}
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