'use client';

import {
  Box,
  Center,
  HStack,
  Icon,
  Spinner,
  Stack,
  Text,
} from '@chakra-ui/react';
import {PropertyMoreType } from '@/utils/types/property';
import {Gallery} from '../gallery';
import {Footer} from '../layout/Footer';
import {SharePropertyComponent} from './share';
import {IoChevronForward} from 'react-icons/io5';
import {Navbar} from '../layout/Navbar/Navbar';
import { GoArrowLeft } from "react-icons/go";
import { useQuery } from '@tanstack/react-query';
import { useContext, useRef } from 'react';
import { fetchListingDetails } from '@/app/api/listings';
import { CustomerContext } from '@/app/context';
import { MobileHeader } from '../home/HomeHeader';
import Link from 'next/link';
import PropertyDetails from './PropertyDetails';
import SimilarProperties from './SimilarPropreties';
import MobileDeveloperDetails from './MobileDeveloperDetails';
import { useFilters } from '@/utils/hooks/useFilters';

export default function PropertyPageComponent ({propertyId}: {propertyId: string;}) {
  const wrapperRef = useRef<HTMLElement>(null);
  const { type: transactionType } = useContext(CustomerContext);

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
  } = useFilters({ wrapperRef });

  if (isFetching) return (
    <Center width="100%" height="90dvh">
      <Spinner size={"120px"} />
    </Center>
  );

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
        <Stack gap="0" width="100%" maxWidth="2000px" mx="auto">
          <Box width="100%" maxHeight={{ md: "max-content", base: "0" }} height={{ md: "max-content", base: "0" }}>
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
                <Text as={Link} href="/" color="Green.1" textTransform="capitalize">{transactionType === "sale" ? "Buy" : transactionType}</Text>
                <Icon as ={IoChevronForward} color="Grey.2" boxSize="12px" />
                <Text color="#1E1E1E">{property?.name}</Text>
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
          <SimilarProperties propertyId={propertyId} />
          <MobileDeveloperDetails property={property} />
        </Stack>
      </Box>
      <Footer />
    </Box>
  );
};
