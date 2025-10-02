'use client';

import {Box, Center, Flex, Text, Stack, Spinner, VStack, HStack} from '@chakra-ui/react';
import {MapIcon, ListIcon} from '../assets';
import {Suspense, useEffect, useMemo, useRef, useState} from 'react';
import {ListingFilter} from '../home/ListingFilter';
import { PropertyType } from '@/utils/types/property';
import MyMap from '../map/map2';
import { Footer } from '../layout/Footer';

import { SearchListingCard } from '../property/card/SearchCard';
import EmptyListing from '../property/EmptyListings';
import { MobileHeader } from '../home/HomeHeader';
import { Navbar } from '../layout/Navbar/Navbar';
import Sort from '../home/ListingFilter/Sort';
import { useQuery } from '@tanstack/react-query';
import { fetchListingsWithFilters } from '@/app/api/listings';
import { motion } from 'framer-motion';
import { useFilters } from '@/utils/hooks/useFilters';


const MotionBox = motion.create(Box);

export const SearchPage = ({}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listingsRef = useRef<HTMLDivElement>(null);
  const lowerHeaderRef = useRef<HTMLDivElement>(null);
  const prevScroll = useRef(0);

  const [translateY, setTranslateY] = useState("0");
  const [isMapExpanded, setIsMapExpanded] = useState(false);

  const {
    fetchUrl,
    location,
    finalLocation,
    coordinates,
    listingTypes,
    propertyTypes,
    prices,
    bedrooms,
    bathrooms,
    sort,
    transactionType,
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
  } = useFilters({ wrapperRef });

  const { isFetching, data } = useQuery({
    queryKey: ['listing-with-filters', fetchUrl],
    queryFn: () => fetchListingsWithFilters(fetchUrl),
    enabled: Boolean(fetchUrl.length)
  });
  const properties = useMemo(() => (
    data?.results
  ), [data])
  const [dimensions, setDimensions] = useState({ mapWidth: 0, mapHeight: 0, height: 0, filterWidth: 0, stickyTop: 88 });

  const expandMap = () => {
    setIsMapExpanded(true);
  };
  const collapseMap = () => {
    setIsMapExpanded(false);
  };

  useEffect(() => {
    const listingsContainer = document.getElementById('listings-container');
    const searchNavBar = document.getElementById('search-nav-bar');

    if (!listingsContainer || !searchNavBar || !lowerHeaderRef.current) return;
    
    const stickyTop = searchNavBar.offsetHeight + (lowerHeaderRef.current?.offsetHeight || 80);
    const mapWidth = window.innerWidth - (listingsContainer.offsetLeft + listingsContainer.offsetWidth);
    const height = window.innerHeight - (listingsContainer.offsetTop || 88);
    const mapHeight = window.innerHeight - (searchNavBar.offsetHeight);
    const filterWidth = listingsContainer.offsetWidth;

    if (isMapExpanded) {
      setDimensions((prev) => ({ ...prev, mapHeight: window.innerHeight - ((searchNavBar.offsetHeight || 40) + (lowerHeaderRef.current?.offsetHeight || 40)), mapWidth: window.innerWidth }));
    } else {
      setDimensions((prev) => ({ ...prev, mapHeight, mapWidth, height, filterWidth: prev.filterWidth ? prev.filterWidth : filterWidth, stickyTop }));
    };
  }, [listingsRef, isMapExpanded, properties, isFetching]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 160 || prevScroll.current > window.scrollY) {
        setTranslateY("0%")
      } else {
        setTranslateY("-100%")
      }
      prevScroll.current = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  return (
    <Box width="100%" bg="#FAFAFA">
      <Navbar 
        id="search-nav-bar" 
        isSticky 
        coordinates={coordinates}
        location={location}
        suggestions={locationSuggestions}
        isSuggestionsOpen={isSuggestionsOpen}
        errorFetchingSuggestions={suggestionFetchError}
        handleSuggestionClick={handleSuggestionClick}
        handleLocationChange={handleLocationInputChange}
        removeLocation={removeLocation}
        submitFilters={submitFilters}
      />

      <Box color={`text.1`} flexDirection="column" width="100%" background={`background.2`}>
        <MotionBox
          ref={lowerHeaderRef}
          animate={{ y: translateY }}
          transform={{ lg: isMapExpanded ? "" : `translateY(${translateY})` }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          display={{ md: "flex", base: "none" }}
          gap="0" 
          px={{ xl: "80px", lg: "40px", base: "24px" }} 
          width="100%" 
          bg="#FAFAFA" 
          borderBottom="1px solid" 
          borderColor="border_color.1"
          position={ isMapExpanded ? undefined : "sticky" }
          top={{ lg: "85.1px", md: "83px", base: "88px" }}
          zIndex={1}
        >
          <Flex width="100%" maxWidth="1360px" mx="auto" justify="flex-start" alignItems="flex-start">
            <VStack 
              width={{ lg: `${dimensions.filterWidth}px`, base: "100%", }} 
              id="filters-and-result" 
              minHeight={{ lg: isMapExpanded ? "fit-content" : "150px", base: "fit-content" }} 
              gap="24px" py={{ lg: "12px", base: "16px" }} 
              pr={{ lg: "24px", base: "0" }} 
              justifyContent="center"
            >
              <ListingFilter
                id="search-page-listing-filters"
                isSearchFilter
                location={location}
                coordinates={coordinates}
                listingTypes={listingTypes}
                propertyTypes={propertyTypes}
                prices={prices}
                bedrooms={bedrooms}
                bathrooms={bathrooms}
                transactionType={transactionType}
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
              {
                !isMapExpanded ?
                  <HStack id="result-and-sort" width="100%" justify="space-between" align="flex-start" gap="20px" display={{ lg: "flex", base: "none" }}>
                    <Text
                      fontFamily={`var(--font_manrope)`}
                      fontWeight={`600`}
                      fontSize={`20px`}
                      lineHeight={`150%`}
                      letterSpacing={`0%`}
                      color="#1E1E1E"
                    >
                      {
                        transactionType === "commercial" ?
                          <Text as="span">Commercial Properties </Text>:
                          <Text as="span">
                            <Text as="span">Properties</Text>
                            <Text as="span" textTransform="capitalize"> for {transactionType || 'Sale'} </Text>
                          </Text>
                      }
                      <Text as="span"> {finalLocation ? `in ${finalLocation?.slice(0, finalLocation?.length > 16 ? 14 : undefined)}${finalLocation.length > 16 ? '...' : ''}` : "everywhere"} </Text>
                      <Text as={`span`} color={`Grey.19`} whiteSpace="nowrap">
                        {
                          isFetching ?
                            "(Loading...)" :
                            Boolean(properties?.length) ?
                              `(${properties.length} ${properties?.length > 1 ? 'properties' : 'property'})` :
                              '(0)'
                        }
                      </Text>
                    </Text>
                    <Center width="fit-content" minHeight={{ xl: "28px", base: "22px" }}>
                      <Sort value={sort} selectSort={selectSort} submitFilters={submitFilters} />
                    </Center>
                  </HStack> :
                  null
              }
            </VStack>
          </Flex>
        </MotionBox>
        <MobileHeader />
        <Box 
          width="100%" 
          position="sticky" 
          zIndex={3}
          top="0"
          display={{ md: "none", base: "block" }}
        >
          <ListingFilter
            id="mobile-search-page-listing-filters"
            isSearchFilter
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
        </Box>
        
        <ListingsAndMap 
          expandMap={expandMap} 
          collapseMap={collapseMap} 
          isMapExpanded={isMapExpanded} 
          dimensions={dimensions} 
          isLoading={isFetching} 
          finalLocation={finalLocation}
          properties={properties} 
          listingsRef={listingsRef} 
          transactionType={transactionType} 
          coordinates={coordinates} 
          sort={sort}
          selectSort={selectSort}
          submitFilters={submitFilters}
        />
      </Box>
      <Footer />
    </Box>
  );
};


type ListingsAndMapProps = {
  listingsRef: React.RefObject<HTMLDivElement>;
  dimensions: {
    mapWidth: number; 
    mapHeight: number; 
    height: number;
    stickyTop: number;
  }; 
  isLoading: boolean;
  properties?: PropertyType[];
  transactionType: string;
  coordinates: { lat: number; lng: number; }|null;
  expandMap: () => void;
  collapseMap: () => void;
  isMapExpanded: boolean;
  finalLocation: string;
  sort: string;
  selectSort: (value: string) => void;
  submitFilters: () => void;
}

function ListingsAndMap({ transactionType, coordinates, expandMap, collapseMap, isMapExpanded, listingsRef, isLoading, properties, dimensions, finalLocation, sort, selectSort, submitFilters }: ListingsAndMapProps) {

  return (
    <Box as="div" ref={listingsRef} transition="0.3s" width="100%" height="100%" overflowX="clip" padding={isMapExpanded ? "0" : { xl: "0 80px", lg: "0 40px", base: "0" }} bg="#FAFAFA">
      <Stack flexDirection={{ lg: "row", base: "column" }} justifyContent="flex-start" width="100%" gap="0" mx="auto" maxWidth={isMapExpanded ? "none" : "1360px"}>
        <Box 
          id="listings-container" 
          flex="1"
          minWidth={{ xl: "820px", base: "auto" }}
          p={isMapExpanded ? "0" : { lg: "24px 24px 24px 0", base: "0 20px 100px" }}
          display={isMapExpanded ? "none" : "block"}
          minHeight={`${dimensions.height}px`}
        >
          <VStack display={{ lg: "none", base: isLoading ? "none" : "flex" }} mb="24px" width="100%" alignItems="flex-start" gap="16px" pt="24px" pb="0">
            <Text fontSize="20px" fontWeight="500" lineHeight="130%" color="#1E1E1E">Properties for <Text as="span" textTransform="capitalize">{transactionType || "Sale"}</Text> in <Text as="span">{finalLocation ? ` in ${finalLocation?.slice(0, finalLocation?.length > 16 ? 14 : undefined)}${finalLocation.length > 16 ? '...' : ''}` : "everywhere"} </Text></Text>
            <HStack flexWrap="wrap" width="100%" justifyContent="space-between" gap="16px">
              <Text fontSize="16px" fontWeight="500" color='Grey.20'>
                {
                  isLoading ?
                    "Loading..." :
                    `${Boolean(properties?.length) ? `${properties?.length} ${Number(properties?.length) > 1 ? 'properties' : 'property'} ` : 'Nothing'} for ${transactionType || "sale"}`
                }
                </Text>
                <Sort value={sort} selectSort={selectSort} submitFilters={submitFilters} />
            </HStack>
          </VStack>
          {
            isLoading ?
              <Center width="100%" height={`${dimensions.height}px`}>
                <Spinner />
              </Center> :
              Boolean(properties?.length) ?
                <Box display="flex" flexDirection="column" gap={{ md: "24px", base: "16px" }}>
                  {
                    properties?.map((data) => (
                      <Box key={data.id} width="100%">
                        <SearchListingCard data={data} />
                      </Box>
                    ))
                  }
                </Box> :
                <Center width="100%" pt="80px" height={`${dimensions.height}px`}>
                  <EmptyListing width="100%" height="100%" />
                </Center>
          }
        </Box>
        <Box 
          as="div" 
          id="search-map-container" 
          alignItems="center" 
          position={{ lg: "sticky", base: "relative" }}
          top={{ lg: `${dimensions.stickyTop}px`, base: "0" }} 
          height={isMapExpanded ? "fit-content" : `${dimensions.height}px`}
          display={{ lg: "flex", base: isMapExpanded ? "flex" : "none" }}
          width={{ lg: "auto", base: "100%" }}
          minWidth={{ xl: "auto", lg: "490px", base: "auto" }}
          borderLeft={{ lg: isMapExpanded ? "3px outset" : "0" }}
          borderColor={{ lg: isMapExpanded ? "border_color.1" : "transparent" }}
          zIndex={1}
          flex="1"
        >
          <Box 
            bottom="0" 
            left="0" 
            height={`${dimensions.mapHeight}`}
            width={{ lg: `${dimensions.mapWidth}`, base: "100%" }} 
            position={{ lg: isMapExpanded ? "relative" : "absolute", base: 'relative' }}
          >
            <MyMap 
              width={{ lg: `${dimensions.mapWidth}px`, base: "100%" }}
              minWidth={{ lg: `${dimensions.mapWidth}px`, base: "none" }}
              height={`${dimensions.mapHeight}px`}
              minHeight={`${dimensions.mapHeight}px`}
              maxHeight={`${dimensions.mapHeight}px`}
              border="none"
              location={coordinates ? coordinates : undefined}
              properties={properties || []}
              borderRadius="0"
              isMapExpanded={isMapExpanded}
              handleExpand={isMapExpanded ? collapseMap : expandMap}
              hideTabsHeader 
              overflow="visible"
            />
          </Box>
        </Box>
        <HStack border="1px solid" position="sticky" bottom="0" alignItems="flex-end" zIndex={2} display={{ lg: "none", base: "flex" }} maxHeight="0">
          <Center 
            position="relative" 
            top="-45px" 
            role="button" 
            onClick={isMapExpanded ? collapseMap : expandMap} 
            height="48px" 
            mx="auto" 
            my="" 
            width="fit-content" 
            bg="Green.2" 
            color="White" 
            rounded="full" 
            px="24px" 
            gap="6px"
          >
            {
              isMapExpanded ?
                <ListIcon boxSize="20px" baseColor="White" color="White" /> :
                <MapIcon boxSize="20px" baseColor="White" color="White" />
            }
            <Text fontSize="16px" fontWeight="500" lineHeight="140%">{isMapExpanded ? "List" : "Maps"}</Text>
          </Center>
        </HStack>
      </Stack>
    </Box>
  )
};

export default function SearchPageComponent() {
  return (
    <Suspense>
      <SearchPage />
    </Suspense>
  )
};