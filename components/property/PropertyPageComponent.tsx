'use client';

import {
  Box,
  Center,
  Flex,
  Grid,
  GridItem,
  HStack,
  Icon,
  Skeleton,
  Stack,
  Text,
  VStack,
} from '@chakra-ui/react';
import {PropertyMoreType } from '@/utils/types/property';
import {Gallery} from '../gallery';
import {Footer} from '../layout/Footer';
import {SharePropertyComponent} from './share';
import {IoChevronForward} from 'react-icons/io5';
import {Navbar} from '../layout/Navbar/Navbar';
import { GoArrowLeft } from "react-icons/go";
import { useQuery } from '@tanstack/react-query';
import { fetchListingDetails } from '@/app/api/listings';
import { MobileHeader } from '../home/HomeHeader';
import Link from 'next/link';
import PropertyDetails from './PropertyDetails';
import SimilarProperties from './SimilarPropreties';
import MobileDeveloperDetails from './MobileDeveloperDetails';
import { useFilters } from '@/utils/hooks/useFilters';


export default function PropertyPageComponent ({propertyId}: {propertyId: string;}) {
  const { isFetching, data: property } = useQuery<PropertyMoreType>({
    queryKey: ["listing_details"],
    queryFn: () => fetchListingDetails(propertyId)
  });

  const {
    coordinates,
    location,
    locationSuggestions,
    isSuggestionsOpen,
    suggestionFetchError,
    handleSuggestionClick,
    handleLocationInputChange,
    removeLocation,
    submitFilters
  } = useFilters();

  return (
    <Box color={`text.1`} background={{ xl: `#FAFAFA`, base: "background.2" }}>
      <Navbar 
        id="property-page-navbar" 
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
      <MobileHeader />
      <Box 
        width="100%" 
        pt={{ xl: "20px", md: "24px", base: "0" }} 
        px={{ xl: "80px", lg: "40px", md: "24px", base: "0" }}
      >
        <Stack gap="0" width="100%" maxWidth="1360px" mx="auto">
          {
            isFetching ?
              <PropertyLoadingState /> :
              <>
                <Box width="100%" maxHeight={{ md: "max-content", base: "0" }} height={{ md: "max-content", base: "0" }} position={{ md: "static", base: "relative" }} zIndex="1">
                  <HStack 
                    padding={{ md: "0", base: "16px 24px" }} 
                    top="0" 
                    left="0" 
                    justifyContent="space-between"
                    alignItems="center" 
                    gap="24px" 
                    mb="20px"
                    width="100%"
                  >
                    <HStack display={{ md: "flex", base: "none" }} gap="8px" fontSize={`16px`} fontWeight="500">
                      <Text as={Link} href="/" color="Green.1" textTransform="capitalize">{property?.transaction_type && property?.transaction_type !== "sale" ? property?.transaction_type :"Buy"}</Text>
                      <Icon as ={IoChevronForward} color="Grey.2" boxSize="12px" />
                      <Text color="#1E1E1E">{property?.name || "Listing details"}</Text>
                    </HStack>
                    <Center
                      position="relative"
                      display={{ md: "none", base: "flex" }}
                      width="40px"
                      height="40px"
                      border="1px solid"
                      borderColor="border_color.1"
                      bg="White"
                      color="Grey.2"
                      dropShadow="2px 3px 12px rgba(0, 0, 0, 0.08)"
                      rounded="full"
                      href="/"
                      as={Link}
                    >
                      <GoArrowLeft size={18} />
                    </Center>
                    <SharePropertyComponent property={property} />
                  </HStack>
                </Box>

                {property?.photos ? <Gallery images={property.photos} /> : null}
                <PropertyDetails property={property} />
              </>
          }
          <SimilarProperties propertyId={propertyId} />
          {
            isFetching ?
              <MobileDeveloperDetails property={property} /> :
              null
          }
        </Stack>
      </Box>
      <Footer />
    </Box>
  );
};

function PropertyLoadingState() {

  return (
    <Box width="100%" pt={{ md: "24px", base: "0" }}>
      <HStack gap="20px" justify="between" align="center" display={{ md: "flex", base: "none" }} mb="24px">
        <Skeleton height="22px" rounded="md" width="100%" maxWidth="120px" />
        <Skeleton height="24px" rounded="md" width="80px" />
      </HStack>
      <Grid height={{ lg: "540px", md: "640px", base: "480px" }} mb="32px" gridTemplateColumns={{ lg: "1fr 522px", base: "1fr" }} gridTemplateRows={{ lg: "1fr 1fr", base: "1fr" }} gap="20px">
        <GridItem rowSpan={{ lg: 2, base: 1 }} display="flex"><Skeleton flex="1" rounded={{ md: "16px", base: "none" }} /></GridItem>
        <GridItem rowSpan={1} display={{ lg: "flex", base: "none" }}><Skeleton flex="1" rounded={{ md: "16px", base: "none" }} /></GridItem>
        <GridItem rowSpan={1} display={{ lg: "flex", base: "none" }}><Skeleton flex="1" rounded={{ md: "16px", base: "none" }} /></GridItem>
      </Grid>
      <Flex width="100%" px={{ sm: "0", base: "16px" }} flexDirection={{ lg: "row", base: "column-reverse" }} gap="24px">
        <VStack flex="1" gap="32px">
          <Skeleton width="100%" height={{ sm: "560px", base: "540px" }} rounded="16px" />
          <Skeleton width="100%" height={{ sm: "400px", base: "320px" }} rounded="16px" />
        </VStack>
        <VStack width="100%" maxWidth="522px" gap={{ lg: "24px", base: "20px" }}>
          <Skeleton height={{ md: "80px", base: "64px" }} display={{ md: "block", base: "none" }} width="100%" rounded="16px" />
          <Skeleton height={{ md: "280px", base: "240px" }} width="100%" rounded="16px"></Skeleton>
        </VStack>
      </Flex>
    </Box>
  )
}