'use client';

import {
  Box,
  Center,
  HStack,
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
import { useContext } from 'react';
import { fetchListingDetails } from '@/app/api/listings';
import { CustomerContext } from '@/app/context';
import { MobileHeader } from '../home/HomeHeader';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const DynamicPropertyDetails = dynamic(() => import("./PropertyDetails"), { ssr: false });
const DynamicSimilarProperties = dynamic(() => import("./SimilarPropreties"), { ssr: false });

export default function PropertyPageComponent ({propertyId}: {propertyId: string;}) {
  const { type: transactionType } = useContext(CustomerContext);

  const { isLoading, data: property } = useQuery<PropertyMoreType>({
    queryKey: ["listing_details"],
    queryFn: () => fetchListingDetails(propertyId)
  });

  if (isLoading) return (
    <Center width="100%" height="90dvh">
      <Spinner size={"120px"} />
    </Center>
  );

  return (
    <Box color={`text.1`} background={{ xl: `#FAFAFA`, base: "backgorund.2" }}>
      <Navbar isSticky />
      <MobileHeader />
      <Box 
        width="100%" 
        pt={{ xl: "20px", base: "0" }} 
        px={{ xl: "80px", base: "0" }}
      >
        <Stack gap="0" width="100%" maxWidth="1360px" mx="auto">
          <Box width="100%" maxHeight={{ xl: "max-content", base: "0" }} height={{ xl: "max-content", base: "0" }}>
            <HStack 
              padding={{ xl: "0", base: "16px 24px" }} 
              top="0" 
              left="0" 
              justifyContent="space-between"
              alignItems="center" 
              gap="24px" 
              mb="20px"
              width="100%"
            >
              <HStack display={{ xl: "flex", base: "none" }} gap="8px" fontSize={`16px`} fontWeight={`500`}>
                <Text as={Link} href="/" color="Green.1" textTransform="capitalize">{transactionType === "sale" ? "Buy" : transactionType}</Text>
                <IoChevronForward color="#105B48" />
                <Text color="#1E1E1E">{property?.name}</Text>
              </HStack>
              <Center
                position="relative"
                display={{ xl: "none", base: "flex" }}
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
          <DynamicPropertyDetails property={property} />
          <DynamicSimilarProperties propertyId={propertyId} />
        </Stack>
      </Box>
      <Footer />
    </Box>
  );
};
