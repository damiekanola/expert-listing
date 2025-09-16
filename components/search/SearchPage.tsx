'use client';

import {Box, Center, Flex, Text, Stack, Spinner, VStack, HStack} from '@chakra-ui/react';
import {MapIcon, ListIcon} from '../assets';
import {Suspense, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {ListingFilter} from '../home/ListingFilter';
import { PropertyType } from '@/utils/types/property';
import MyMap from '../map/map2';
import { Footer } from '../layout/Footer';
import { useGetFilterParams } from '@/utils/hooks/useGetFilterParams';

import { useInfiniteScrollFetch } from '@/utils/hooks/useInfiniteScrollFetch';
import { CustomerContext } from '@/app/context';
import { SearchListingCard } from '../property/card/SearchCard';
import EmptyListing from '../property/EmptyListings';
import { LiaAngleDownSolid } from 'react-icons/lia';
import { MobileHeader } from '../home/HomeHeader';
import { Navbar } from '../layout/Navbar/Navbar';


export const SearchPage = ({}) => {
  const listingsRef = useRef<HTMLDivElement>(null);
  const lowerHeaderRef = useRef<HTMLDivElement>(null);

  const { type: transactionType } = useContext(CustomerContext);
  const filters = useGetFilterParams();

  const { isLoading, data, refetch } = useInfiniteScrollFetch({ scrollRef: listingsRef.current, filters });
  const properties = useMemo(() => (
    data
      ?.pages
      ?.reduce((joinedPages, page) => ([
        ...joinedPages, 
        ...(Boolean(page?.results?.length) ? page.results : [])
      ]), ([] as PropertyType[]))
  ), [data, filters]);
  const [dimensions, setDimensions] = useState({ mapWidth: 0, mapHeight: 0, height: 0, filterWidth: 0, stickyTop: 88 });


  useEffect(() => {
    const listingsContainer = document.getElementById('listings-container');
    if (!listingsContainer || !lowerHeaderRef.current) return;

    const mapWidth = window.innerWidth - (listingsContainer.offsetLeft + listingsContainer.offsetWidth);
    const height = window.innerHeight - (listingsContainer.offsetTop || 88);
    const mapHeight = window.innerHeight - lowerHeaderRef?.current?.offsetTop;
    const filterWidth = listingsContainer.offsetWidth;
    const stickyTop = listingsContainer.offsetTop;

    setDimensions({ mapHeight, mapWidth, height, filterWidth, stickyTop });
  }, [listingsRef]);

  useEffect(() => {
    refetch();
  }, [filters]);

  return (
    <Box width="100%" bg="#FAFAFA">
      <Navbar isSticky />
      <Box display={{ xl: "flex", base: "none" }}  ref={lowerHeaderRef} transition="0.3s" gap="0" px="80px" width="100%" bg="#FAFAFA" borderBottom="1px solid" borderColor="border_color.1">
        <Flex width="100%" maxWidth="1360px" mx="auto" justify="flex-start" alignItems="flex-start">
          <VStack width={`${dimensions.filterWidth}px`} id="filters-and-result" minHeight="150px" gap="24px" py="12px" pr="24px" justifyContent="center">
            <ListingFilter isSearchFilter />
            <HStack width="100%" justify="space-between" align="center" gap="20px">
              <Text
                fontFamily={`var(--font_manrope)`}
                fontWeight={`600`}
                fontSize={`20px`}
                lineHeight={`150%`}
                letterSpacing={`0%`}
                color="#1E1E1E"
              >
                <Text as="span">Properties</Text>
                <Text as="span" textTransform="capitalize"> for {transactionType || 'Sale'} </Text>
                <Text as="span"> {filters.location ? `in ${filters.location}` : "everywhere"} </Text>
                <Text as={`span`} color={`Grey.19`}>
                  {
                    Boolean(properties?.length) ?
                      `(${properties.length} ${properties?.length > 1 ? 'properties' : 'property'})` :
                      '(0)'
                  }
                </Text>
              </Text>
              <Center height="24px" px="10px" role="button" gap="4px" fontSize="16px" fontWeight="500">
                <Text color="Grey.2" whiteSpace="nowrap">Sort:</Text>
                <Text color="Green.2" whiteSpace="nowrap">Recommended for you</Text>
              </Center>
            </HStack>
          </VStack>
        </Flex>
      </Box>

      <Box color={`text.1`}flexDirection="column" width="100%" background={`background.2`}>
        <MobileHeader />
        <Box width="100%" position="sticky" zIndex={3} top="0" left="0" display={{ xl: "none", base: "block" }}>
          <ListingFilter />
        </Box>
        
        <ListingsAndMap dimensions={dimensions} isLoading={isLoading} properties={properties} filters={filters} listingsRef={listingsRef} />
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
  filters: any
}

function ListingsAndMap({ filters, listingsRef, isLoading, properties, dimensions }: ListingsAndMapProps) {
  const [isDisplayingMobileMap, setIsDisplayingMobileMap] = useState(false);

  const displayMap = () => {
    setIsDisplayingMobileMap(true);
  };
  const hideMap = () => {
    setIsDisplayingMobileMap(false);
  };

  return (
    <Box as="div" ref={listingsRef} transition="0.3s" width="100%" height="100%" padding={{ xl: "0 80px", base: "0" }} bg="#FAFAFA">
      <Stack flexDirection={{ xl: "row", base: "column" }} justifyContent="flex-start" width="100%" gap="0" mx="auto" maxWidth="1360px">
        <Box 
          id="listings-container" 
          flex="1"
          p={{ xl: "24px 24px 24px 0", base: "0 20px 100px" }}
          display={{ xl: "block", base: isDisplayingMobileMap ? "none" : "block" }}
          minHeight={`${dimensions.height}px`}
        >
          <VStack display={{ xl: "none", base: isLoading ? "none" : "flex" }} mb="24px" width="100%" alignItems="flex-start" gap="16px" pt="24px" pb="0">
            <Text fontSize="20px" fontWeight="500" lineHeight="130%" color="#1E1E1E">Properties for <Text as="span" textTransform="capitalize">{filters?.propertyType || "Sale"}</Text> in Lagos</Text>
            <HStack flexWrap="wrap" width="100%" justifyContent="space-between" gap="16px">
              <Text fontSize="16px" fontWeight="500" color='Grey.20'>
                {
                  Boolean(properties?.length) ?
                    `${properties?.length} ${Number(properties?.length) > 1 ? 'properties' : 'property'} ` :
                    '0'
                } for {filters?.propertType || "sale"}
                </Text>
              <Center gap="8px" height="36px" color="Green.2">
                <Text fontSize="16px" whiteSpace="nowrap" lineHeight="140%">Recommended for you</Text>
                <LiaAngleDownSolid size={14} width="14px" />
              </Center>
            </HStack>
          </VStack>
          {
            isLoading ?
              <Center width="100%" height={`${dimensions.height}px`}>
                <Spinner />
              </Center> :
              Boolean(properties?.length) ?
                <Box display="flex" flexDirection="column" gap={{ xl: "8px", base: "16px" }}>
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
          position={{ xl: "sticky", base: "relative" }}
          top={{ xl: `${dimensions.stickyTop}px`, base: "0" }} 
          height={`${dimensions.height}px`}
          display={{ xl: "flex", base: isDisplayingMobileMap ? "flex" : "none" }}
          width={{ xl: "auto", base: "100%" }}
          maxWidth={{ xl: "490px", base: "none" }}
          flex="1"
        >
          <Box position={{ xl: "absolute", base: 'relative' }} bottom="0" left="0" width={`${dimensions.mapWidth}`} height={`${dimensions.mapHeight}`}>
            <MyMap 
              width={{ xl: `${dimensions.mapWidth}px`, base: "100%" }}
              minWidth={{ xl: `${dimensions.mapWidth}px`, base: "100%" }}
              height={`${dimensions.mapHeight}px`}
              minHeight={`${dimensions.mapHeight}px`}
              maxHeight={`${dimensions.mapHeight}px`}
              border="none"
              location={{lat: filters.latitude, lng: filters.longitude}}
              properties={properties || []}
              borderRadius="0"
              hideTabsHeader 
            />
          </Box>
        </Box>
        <HStack border="1px solid" position="sticky" bottom="0" alignItems="flex-end" zIndex={2} display={{ xl: "none", base: "flex" }} maxHeight="0">
          <Center 
            position="relative" 
            top="-45px" 
            role="button" 
            onClick={isDisplayingMobileMap ? hideMap : displayMap} 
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
              isDisplayingMobileMap ?
                <ListIcon boxSize="20px" baseColor="White" color="White" /> :
                <MapIcon boxSize="20px" baseColor="White" color="White" />
            }
            <Text fontSize="16px" fontWeight="500" lineHeight="140%">{isDisplayingMobileMap ? "List" : "Maps"}</Text>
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