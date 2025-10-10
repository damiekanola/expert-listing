'use client';

import {
  Box,
  Center,
  Grid,
  GridItem,
  Heading,
  HStack,
  Icon,
  Stack,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import {PropertyMoreType } from '@/utils/types/property';
import {Gallery} from '@/components/gallery';
import {Footer} from '@/components/layout/Footer';
import {SharePropertyComponent} from '@/components/property/share';
import {IoChevronForward} from 'react-icons/io5';
import { GoArrowLeft } from "react-icons/go";
import Link from 'next/link';
import PropertyDetails from '@/components/property/PropertyDetails';
import MobileDeveloperDetails from '@/components/property/MobileDeveloperDetails';
import PropertyCard, { OnboardingModal, PROPERTIES, WaitingListHeader } from '@/components/property/card/WaitingListPropertyCard';
import { useRouter } from 'next/navigation';
import { IMAGE_BUCKET_URL } from '@/utils/data';

// TODO
// phone number and whatsapp number
// The fields that are required and the ones that aren't, right now all of them are required

const property: PropertyMoreType = {
  id: 1,
  name: "Google's Lodge",
  currency: "NGN",
  price: 802200000,
  beds: "4",
  baths: "3",
  bathrooms: "8",
  bedrooms: "8",
  size: "600 Sqm",
  contact_person_country_code: "234",
  contact_person_phone_number: "08105652062",
  contact_whatsapp_number: "08105652062",
  amenities: ["Fully equipped kitchen", "Private swimming pool", "Garden & patio", "2-car garage", "Smart home system", "Home office space", "24/7 security", "Ocean view"],
  status: "sold",
  payment_frequency: "year",
  property_type: "villa",
  transaction_type: "sale",
  construction_end_year: 2025,
  created_at: "02/10/2025",
  address: "123 Banana Street, Lagos, Nigeria, 101233",
  longitude: 3.601521,
  latitude: 6.458985,
  single_unit: true,
  construction_status: "completed",
  stay_duration: "year",
  photos: [`${IMAGE_BUCKET_URL}/waitlist/building-image-1.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-2.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-3.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-4.jpg`],
  description: `Discover luxury and comfort in this beautifully designed 4-bedroom villa, nestled in a quiet and secure neighborhood of Victoria Island. With high ceilings, floor-to-ceiling windows, and a seamless indoor-outdoor flow, this home offers the perfect blend of elegance and functionality.
The villa features a spacious living area, modern kitchen with island, ensuite bedrooms, private garden, and smart home integration. Ideal for families or professionals looking for upscale coastal living.`
}


export default function PropertyPageComponent () {
  const { onOpen, onClose, isOpen } = useDisclosure();
  const router = useRouter();
  
  return (
    <Box color={`text.1`} background={{ xl: `#FAFAFA`, base: "background.2" }}>
      <WaitingListHeader onOpen={onOpen} />
      <Box 
        width="100%" 
        pt={{ xl: "20px", md: "24px", base: "0" }} 
        px={{ xl: "80px", lg: "40px", md: "24px", base: "0" }}
      >
        <Stack gap="0" width="100%" maxWidth="1360px" mx="auto">
          <Box width="100%" maxHeight={{ md: "max-content", base: "0" }} height={{ md: "max-content", base: "0" }} position={{ md: "static", base: "relative" }} zIndex="1">
            <HStack 
              padding={{ md: "0", sm: "16px 24px", base: "16px" }} 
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
                <Text color="#1E1E1E">{property?.name || "Property details"}</Text>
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
                as="button"
                onClick={router.back}
              >
                <GoArrowLeft size={18} />
              </Center>
              <SharePropertyComponent isForWaitingList property={property} />
            </HStack>
          </Box>

          {property?.photos ? <Gallery images={property.photos} /> : null}
          <PropertyDetails property={property} hideReview />
        </Stack>
      </Box>
      <SimilarProperties />
      <MobileDeveloperDetails property={property} />
      <OnboardingModal onClose={onClose} isOpen={isOpen} />
      <Footer hideNavLinks descriptionText="Expert Listing is currently in its early access phase. This is for testing and preview purposes only. Your feedback helps us improve before the public launch." />
    </Box>
  );
};

function SimilarProperties() {

  return (
    <Box width="100%" bg="#FAFAFA" pt={{ lg: "94px", md: "40px", base: "24px" }} pb={{ lg: "94px", base: "80px" }} px={{ xl: "80px", lg: "40px", md: "32px", sm: "24px", base: "16px" }}>
      <VStack width="100%" maxWidth="1360px" mx="auto" gap={{ lg: "40px", md: "32px", base: "34px" }} align="flex-start">
        <Heading fontSize={{ lg: "48px", md: "36px", base: "28px" }} fontWeight="700" lineHeight="130%" letterSpacing="0%" color="Grey.2">Similar homes you might like</Heading>
        <Grid width="100%" columnGap="16px" rowGap="24px" gridTemplateColumns={{ lg: "repeat(3, 1fr)", md: "repeat(2, 1fr)", base: "1fr" }}>
            {
                PROPERTIES.slice(0, 3).map((property) => (
                    <GridItem key={property.id} display="flex">
                        <PropertyCard {...property} />
                    </GridItem>
                ))
            }
        </Grid>
      </VStack>
    </Box>
  )
};