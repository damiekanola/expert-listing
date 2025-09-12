'use client';

import {Box, Button, Center, Flex, Grid, GridItem, Text, Stack, Spinner, VStack, HStack} from '@chakra-ui/react';
import {ExpertListingLogo} from '../assets';
import {NavbarMenu} from '../layout/Navbar/NavbarMenu';
import {Suspense, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {ListingFilter} from '../home/ListingFilter';
import Link from 'next/link';
import {IoFilterOutline} from 'react-icons/io5';
import { PropertyType } from '@/utils/types/property';
import MyMap from '../map/map2';
import { Footer } from '../layout/Footer';
import { useGetFilterParams } from '@/utils/hooks/useGetFilterParams';

import { useInfiniteScrollFetch } from '@/utils/hooks/useInfiniteScrollFetch';
import { CustomerContext } from '@/app/context';
import { motion } from 'framer-motion';
import { SearchListingCard } from '../property/card/SearchCard';
import EmptyListing from '../property/EmptyListings';
import { LiaAngleDownSolid } from 'react-icons/lia';

const MotionBox = motion.create(Box);

export const SearchPage = ({}) => {
  const listingsRef = useRef<HTMLDivElement>(null);
  const lowerHeaderRef = useRef<HTMLDivElement>(null);
  const prevScrollY = useRef(0);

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

  useEffect(() => {
    const handleScroll = () => {
      if (!lowerHeaderRef.current || !listingsRef.current) return;

      if (prevScrollY.current < window.scrollY || window.scrollY > 88) {
        lowerHeaderRef.current.style.transform = 'translateY(-100%)';
        listingsRef.current.style.transform = "translateY(0)";
      } else {
        lowerHeaderRef.current.style.transform = "translateY(0%)";
        listingsRef.current.style.transform = `translateY(${lowerHeaderRef.current.offsetHeight}px)`;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    refetch();
  }, [filters]);

  return (
    <Box width="100%">
      <Box color={`text.1`} display={{ xl: "flex", base: "hidden" }} flexDirection="column" width="100%" background={`background.2`}>
        <MotionBox display="flex" flexDirection="column" position="sticky" zIndex={`2`} top={`0px`} width={`100%`} height="88px" left="0">
          <Flex
            direction="column"
            gap="24px"
            color="White"
            w="100$"
            bg="Green.2"
            padding="24px 80px"
            position="relative"
            zIndex="1"
          >
            <Grid gridTemplateColumns="1fr auto 1fr" gap="24px" width="100%" mx="auto" maxWidth="1360px">
              <GridItem display="flex" alignItems="center" justifyContent="flex-start">
                <Box as={Link} href="/">
                  <ExpertListingLogo height={`17px`} position={`relative`} zIndex={`500`} />
                </Box>
              </GridItem>
              <GridItem display="flex" alignItems="center" justifyContent="center">
                <NavbarMenu position={`relative`} zIndex={`10`} />
              </GridItem>
              <GridItem display="flex" alignItems="center" justifyContent="flex-end">
                <Center h="40px" px="12px" rounded="full" fontSize="16px" fontWeight="500">List your Property</Center>
                <Center h="40px" px="18px" bg='Green.1' color="White" rounded="full" fontSize="16px" fontWeight="500">Sign in</Center>
              </GridItem>
            </Grid>
          </Flex>
          <Stack ref={lowerHeaderRef} transition="0.3s" gap="0" direction="column" width="100%">
            <Flex width="100%" justify="center" align="center" bg="Green.2" px="80px" pb="24px">
              <Center
                width="100%"
                maxWidth="1360px"
                color="Grey.900"
              >
                <ListingFilter />
              </Center>
            </Flex>
            <Flex width="100%" padding="12px 80px" bg="background.1" borderBottom="1px solid" borderColor="border_color.1">
              <Flex width="100%" maxWidth="1360px" mx="auto" justifyContent="space-between" alignItems="center" gap="24px">
                <Text
                  fontFamily={`var(--font_manrope)`}
                  fontWeight={`600`}
                  fontSize={`20px`}
                  lineHeight={`150%`}
                  letterSpacing={`0%`}
                  color="#1E1E1E"
                >
                  <Text as="span">Properties</Text>
                  <Text as="span" textTransform="capitalize">{transactionType === 'sale' ? ' to Buy ' : `for ${transactionType}`}</Text>
                  <Text as="span"> {filters.location ? `in ${filters.location}` : "everywhere"} </Text>
                  <Text as={`span`} color={`Grey.19`}>
                    {
                      Boolean(properties?.length) ?
                        `(${properties.length} ${properties?.length > 1 ? 'properties' : 'property'})` :
                        '(0)'
                    }
                  </Text>
                </Text>
                <Button
                  variant="unstyled"
                  height="48px"
                  padding="10px 16px"
                  gap="8px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  color="#1E1E1E"
                >
                  <IoFilterOutline size={18} width="18px" />
                  <Text fontSize="16px" fontWeight="500" whiteSpace="nowrap">Sort By</Text>
                </Button>
              </Flex>
            </Flex>
          </Stack>
        </MotionBox>
        
        <ListingsAndMap isLoading={isLoading} properties={properties} filters={filters} listingsRef={listingsRef} />
      </Box>
      <Footer />
    </Box>
  );
};


function ListingsAndMap({ filters, listingsRef, isLoading, properties }: {listingsRef: React.RefObject<HTMLDivElement>, isLoading: boolean, properties?: PropertyType[], filters: any}) {
  // const [isDisplayingMobileMap, setIsDisplayingMobileMap] = useState(false);
  const [mapDimensions, setMapDimensions] = useState({ width: 0, height: 0 });

  // const displayMap = () => {
  //   setIsDisplayingMobileMap(true);
  // };
  // const hideMap = () => {
  //   setIsDisplayingMobileMap(false);
  // };

  useEffect(() => {
    const listingsContainer = document.getElementById('listings-container');
    if (!listingsContainer) return;

    const width = window.innerWidth - (listingsContainer.offsetLeft + listingsContainer.offsetWidth);
    const height = window.innerHeight - (listingsContainer.offsetTop || 88);
    setMapDimensions({ width, height });
  }, [listingsRef]);

  return (
    <Box as="div" ref={listingsRef} transition="0.3s" width="100%" height="100%" padding={{ xl: "0 80px", base: "24px 20px" }}>
      <Stack flexDirection={{ xl: "row", base: "column" }} justifyContent="flex-start" width="100%" gap={{ xl: "0", base: "24px" }} mx="auto" maxWidth="1360px">
        <VStack display={{ xl: "none", base: "flex" }} width="100%" alignItems="flex-start" gap="16px">
          <Text fontSize="20px" fontWeight="500" lineHeight="130%" color="#1E1E1E">Properties for Sale in Lagos</Text>
          <HStack width="100%" justifyContent="space-between" gap="16px">
            <Text fontSize="20px" fontWeight="500" color='#1E1E1E'>145 properties for sale</Text>
            <Center gap="8px" pl="3px">
              <Text>Recommended for you</Text>
              <LiaAngleDownSolid size={14} />
            </Center>
          </HStack>
        </VStack>
        <Box id="listings-container" flex="1" pr="24px" py="24px">
          {
            isLoading ?
              <Center width="100%" height="100%">
                <Spinner />
              </Center> :
              Boolean(properties?.length) ?
                <Box display="flex" flexDirection="column" gap="8px">
                  {
                    properties?.map((data) => (
                      <Box key={data.id} width="100%">
                        <SearchListingCard data={data} />
                      </Box>
                    ))
                  }
                </Box> :
                <Center width="100%" height={`${mapDimensions.height}px`}>
                  <EmptyListing width="100%" height="100%" />
                </Center>
          }
        </Box>
        <Box 
          as="div" 
          id="search-map-container" 
          alignItems="center" 
          position="sticky" 
          top="98px" 
          height={`${mapDimensions.height}px`} 
          flex="1" 
          maxWidth="490px"
        >
          <MyMap 
            width={`${mapDimensions.width - 12}px`}
            height={`${mapDimensions.height - 24}px`}
            maxHeight={`${mapDimensions.height - 24}px`}
            location={{lat: filters.latitude, lng: filters.longitude}}
            properties={properties || []}
            borderRadius="12px"
            border="none"
            hideTabsHeader 
          />
        </Box>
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