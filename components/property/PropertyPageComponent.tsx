'use client';

import {
  Box,
  Button,
  Center,
  Flex,
  Grid,
  GridItem,
  Heading,
  HStack,
  Icon,
  Spinner,
  Stack,
  StackDivider,
  Text,
  VStack,
} from '@chakra-ui/react';
import {PropertyMoreType, PropertyType} from '@/utils/types/property';
import {Gallery} from '../gallery';
import {Footer} from '../layout/Footer';
import {PropertyGrid} from './PropertyGrid';
import {formatToCurrency} from '@/utils/formatting/amount';
import Image from 'next/image';
import {PhoneCallIcon, WhatsappIcon} from '../assets/property';
import {SharePropertyComponent} from './share';
import {IoChevronForward} from 'react-icons/io5';
import {Navbar} from '../layout/Navbar/Navbar';
import { FaAngleRight, FaCircle, FaPhone, FaStar } from 'react-icons/fa6';
import { GoArrowLeft } from "react-icons/go";
import { LiaAngleDownSolid } from "react-icons/lia";
import MyMap from '../map/map2';
import { AvailableUnits } from './AvailableUnits';
import { Reviews } from './Reviews';
import { useQuery } from '@tanstack/react-query';
import { useContext, useState } from 'react';
import ListingAmenities from './ListingAmenities';
import { fetchListingDetails } from '@/app/api/listings';
import EmptyListing from './EmptyListings';
import { IMAGE_BUCKET_URL } from '@/utils/data';
import { CustomerContext } from '@/app/context';
import { MobileHeader } from '../home/HomeHeader';


export default function PropertyPageComponent ({propertyId}: {propertyId: string;}) {
  const { type: transactionType } = useContext(CustomerContext);
  const [isReadingMore, setIsReadingMore] = useState(false);

  const { isLoading, data: property } = useQuery<PropertyMoreType>({
    queryKey: ["listing_details"],
    queryFn: () => fetchListingDetails(propertyId)
  });

  const { isLoading: isLoadingSimilarPropertiesLoading, data: similarPropertiesData } = useQuery<{results: PropertyType[]}>({
    queryKey: ["similar_listing_details"],
    queryFn: () => fetchListingDetails(propertyId)
  });

  if (isLoading) return (
    <Center width="100%" height="90dvh">
      <Spinner size={"120px"} />
    </Center>
  );

  return (
    <Box color={`text.1`} background={{ xl: `#FAFAFA`, base: "backgorund.2" }}>
      <Navbar />
      <MobileHeader />
      <Box 
        width="100%" 
        pt={{ xl: "20px", base: "0" }} 
        px={{ xl: "80px", base: "0" }}
      >
        <Stack position="relative" gap="0" width="100%" maxWidth="1360px" mx="auto">
          <HStack 
            padding={{ xl: "0", base: "16px 24px" }} 
            position={{ xl: "relative", base: "absolute" }}
            zIndex={{ xl: 0, base: 10 }}
            top="0" 
            left="0" 
            justifyContent="space-between" 
            alignItems="center" 
            gap="24px" 
            mb="20px"
            width="100%"
          >
            <HStack display={{ xl: "flex", base: "none" }} gap="8px" fontSize={`16px`} fontWeight={`500`}>
              <Text color="Green.1" textTransform="capitalize">{transactionType === "sale" ? "Buy" : transactionType}</Text>
              <IoChevronForward color="#105B48" />
              <Text color="#1E1E1E">{property?.name}</Text>
            </HStack>
            <Center
              display={{ xl: "none", base: "flex" }}
              width="40px"
              height="40px"
              border="1px solid"
              borderColor="border_color.1"
              bg="White"
              color="Grey.2"
              dropShadow="2px 3px 12px rgba(0, 0, 0, 0.08)"
              rounded="full"
            >
              <GoArrowLeft size={18} />
            </Center>
            <SharePropertyComponent property={property} />
          </HStack>

          {property?.photos ? <Gallery images={property.photos} /> : null}

          <Flex width="100%" direction={{ xl: "row", base: "column" }} gap={{ xl: "24px", base: "0" }} mt={{ xl: "32px", base: "0" }} align={{ xl: "flex-start", base: "stretch" }}>
            <Stack flex="1">
              <VStack alignItems="flex-start" p={{ xl: "0", base: "24px" }} gap={{ xl: "20px", base: "16px" }}>
                {
                  property?.transaction_type ?
                    <HStack gap="4px" alignItems="center" justifyContent="flex-start">
                      <Center color="Green.2">
                        <FaCircle size={10} width="10px" color="Green.2" />
                      </Center>
                      <Text textTransform="uppercase" fontSize={{ xl: "14px", base: "13px" }} color="#5E5E5E">For {property.transaction_type}</Text>
                    </HStack> :
                    null
                }
                <Text fontWeight="600" fontSize={{ xl: "40px", base: "30px" }} lineHeight="130%" letterSpacing="0%" color="#1E1E1E">
                  {formatToCurrency({ amount: property?.price })}
                </Text>
                <HStack gap="12px" color="Grey.20" divider={<FaCircle size={4} width="4px" />}>
                  {
                    [{ title: "Beds", value: property?.bedrooms || property?.beds }, { title: "Baths", value: property?.bathrooms || property?.beds }, { title: "", value: property?.size }].map(({ title, value }, index) => (
                      value ?
                        <Text key={index} color="Grey.2" fontSize="13px"><Text as="span" fontWeight="600">{value}</Text> {title}</Text> :
                        null
                    ))
                  }
                </HStack>
                <HStack display={{ xl: "flex", base: "none" }} justifyContent="flex-start" gap="16px">
                  {
                    [
                      {title: "0902 019 2100", Icon: <FaPhone size={18} width="18px" />, color: "Grey.2" }, 
                      {title: "Chat on WhatsApp", Icon: <Image src="/images/icons/Whatsapp.svg" alt="Whatsapp icon" width={18} height={18} objectFit="contain" />, color: "Green.2"}
                    ].map(({ title, Icon, color }) => (
                      <Center key={title} gap="4px" color={color}>
                        {Icon}
                        <Text>{title}</Text>
                      </Center>
                    ))
                  }
                </HStack>
              </VStack>

              {
                property?.longitude && property?.latitude ?
                  <VStack display={{ xl: "none", base: "flex" }} width="100%" alignItems="flex-start" gap="16px" p="24px" borderTop="1px solid" borderColor="border_color.1">
                    <Heading fontSize="20px" fontWeight="500" lineHeight="130%" color="text.1">Visit the property</Heading>
                    <Stack width="100%" rounded="16px" border="1px solid" overflow="hidden" bg="background.2" borderColor="border_color.1">
                      <MyMap 
                        width="100%" 
                        roundedTop="16px" 
                        roundedBottom="0" 
                        height="134px" 
                        properties={[property]}
                      />
                      <VStack alignItems="flex-start" width="100%" gap="8px" p="16px" pt="12px">
                        <Text color="#191E3B" fontWeight={`500`} fontSize={{ xl: "15px", base: "14px" }} lineHeight="18px" letterSpacing={`0%`}>
                          {property.address}
                        </Text>
                        <Button variant="unstyled" display="flex" alignItems="center" justifyContent="center">
                          <Text fontSize="14px" lineHeight="18px" color="#1668E3" fontWeight="500">View in a map</Text>
                          <Center width="18px" height="18px">
                            <FaAngleRight size={10} />
                          </Center>
                        </Button>
                      </VStack>
                    </Stack>
                  </VStack> :
                  null
              }

              <Stack 
                mb={{ xl: "40px", base: "0" }}
                mt={{ xl: "34px", base: "0" }}
                p="24px" 
                pb="40px"  
                width="100%" 
                divider={<StackDivider borderColor="border_color.1 !important" margin="0px" />}
                gap="32px" 
                border={{ xl: "1px solid", base: "1px 0 1px 0 solid" }}
                borderColor="border_color.1" 
                bg={{ xl: "background.2", base: "transparent" }}
                rounded={{ xl: "16px", base: "0" }}
              >
                <VStack width="100%" alignItems="stretch" gap="24px">
                  <HStack justifyContent="flex-start" pb="24px" borderBottom="1px solid" borderColor="border_color.1">
                    <Heading width="100%" fontSize={{ xl: "28px", base: "20px" }} fontWeight="600" color="Grey.2">About</Heading>
                  </HStack>
                  <VStack alignItems="flex-start" gap="16px" width="100%">
                    <Text width="100%" fontSize="16px" fontWeight="400" color="Grey.20">{property?.description?.substring(0, isReadingMore ? undefined : 200)}</Text>
                    {
                      Number(property?.description?.length) > 200 ?
                        <Button onClick={() => setIsReadingMore(!isReadingMore)} variant="unstyled" display="flex" alignItems="center" justifyContent="center" gap="4px" width="fit-content" height="fit-content" color="Green.2">
                          <Text fontSize="16px" fontWeight="500">Read {isReadingMore ? 'Less' : 'More'}</Text>
                          <Center width="20px" height="20px">
                            <LiaAngleDownSolid size={14} width="14px" />
                          </Center>
                        </Button> :
                        null
                    }
                  </VStack>
                </VStack>
                <Grid gridTemplateColumns="repeat(2, 1fr)" rowGap="16px" columnGap="8px">
                  {
                    [
                      {iconSrc: "/images/icons/Buildings.svg", title: "Property Type", value: property?.property_type?.replace(/[^a-z]/ig, ' ')},
                      {iconSrc: "/images/icons/Hammer.svg", title: "Year Built", value: property?.construction_end_year},
                      !property?.stay_duration ? {iconSrc: "/images/icons/Clock.svg", title: "Month Built", value: property?.construction_end_month} : {},
                      {iconSrc: "/images/icons/Buildings-1.svg", title: "Size", value: property?.size },
                      {iconSrc: "/images/icons/Clock.svg", title: "on Expert Listing", value: property?.stay_duration ? property.stay_duration : null }
                    ].map(({ iconSrc, title, value }) => (
                      value ? 
                        <GridItem key={title} display="flex" alignItems="flex-start" justifyContent="flex-start" gap="12px" padding="15px 12px">
                          <Image src={iconSrc} alt="Feature icon" width={24} height={24} objectFit="contain" />
                          <Stack alignItems="flex-start" gap="8px">
                            <Text color="#2A2A33" fontSize="23px" lineHeight="100%" fontWeight="500" textTransform="capitalize">{value}</Text>
                            <Text color="Grey.20" fontSize="13px" fontWeight="400" lineHeight="150%">{title}</Text>
                          </Stack>
                        </GridItem> :
                        null
                    ))
                  }
                </Grid>
                <VStack width="100%" gap="24px" alignItems="flex-start">
                  <Heading fontSize="19px" fontWeight="600" color="Grey.2">{`What's Special?`}</Heading>
                  <ListingAmenities amenities={property?.amenities} />
                </VStack>
                <Box>
                  <Text fontSize="16px" lineHeight="24px" color="Grey.20">Want to make this listing better? <Text as="span" color="Green.2">Click here</Text> to suggest an edit. If it&apos;s yours, <Text as="span" color="Green.2">claim it now</Text>.</Text>
                </Box>
              </Stack>
              {
                Boolean(property?.units?.length) ?
                  <AvailableUnits properties={property?.units?.map((item) => ({ ...item, address: property.address, single_unit: true }))} /> :
                  null
              }
              <Box width="100%" padding={{ xl: "0", base: "40px 24px" }}>
                <Flex 
                  direction={{ xl: "row", base: "column" }}
                  mb={{ xl: "40px", base: "0" }}
                  width="100%" 
                  position="relative" 
                  minHeight="180px" 
                  justifyContent="flex-start" 
                  alignItems="stretch" 
                  gap="24px"
                  rounded="16px" 
                  overflow="hidden"
                  bg="Green.2" 
                  color="White"
                >
                  <Box display={{ xl: "block", base: "none" }} position="absolute" top="0" left="0" width="100%" height="100%">
                    <Image width={80} height={80} src="/images/snagging/bg1.png" alt="Snagging backdrop"  style={{ position: "absolute", top: "0", right: "0", width: "auto", height: "auto" }} />
                    <Image width={80} height={80} src="/images/snagging/bg2.png" alt="Snagging backdrop 2"  style={{ position: "absolute", bottom: "0", right: "0", width: "auto", height: "auto" }} />
                  </Box>
                  <Box display={{ xl: "none", base: "block" }} position="absolute" top="0" left="0" width="100%" height="100%">
                    <Image width={80} height={80} src="/images/snagging/bg3.png" alt="Snagging backdrop 3"  style={{ position: "absolute", bottom: "0", right: "0", width: "auto", height: "auto" }} />
                    <Image width={80} height={80} src="/images/snagging/bg4.png" alt="Snagging backdrop 4"  style={{ position: "absolute", bottom: "0", left: "0", width: "auto", height: "auto" }} />
                  </Box>
                  <Box position="relative" flex="1" maxWidth={{ xl: "268px", base: "auto" }} minHeight={{ xl: "180px", base: "190px" }}>
                    <Image src={`${IMAGE_BUCKET_URL}/home.webp`} alt="Snagging listing image" fill objectFit='cover' />
                  </Box>
                  <VStack position="relative" flex="1" alignItems="flex-start" justifyContent="space-between" gap="32px" padding={{ xl: "24px", base: "24px 20px" }}>
                    <VStack alignItems="flex-start" gap="16px">
                      <Text fontSize="20px" fontWeight="600" lineHeight="130%">Your future home deserves a second opinion.</Text>
                      <Text fontSize="16px" fontWeight="400" lineHeight="130%" color="#FAFAFA">Our experts will assess the property so you can buy with confidence.</Text>
                    </VStack>
                    <Center width="fit-content" height="36px">
                      <Text height="36px"fontSize="16px" fontWeight="600" textDecor="underline" display="flex" alignItems="center" justifyContent="center" width="fit-content">Book Now</Text>
                    </Center>
                  </VStack>
                </Flex>
              </Box>
              <Reviews />
            </Stack>

            <Stack display={{ xl: "flex", base: "none" }} flex="1" maxWidth="522px" position="sticky" top="100px">
              <Flex
                padding={`24px`}
                gap={`20px`}
                borderRadius={`24px`}
                border={`1px solid`}
                borderColor={`border_color.1`}
                bg="background.2"
                cursor={`pointer`}
              >
                <HStack flex={`1`} gap={`8px`} w={`100%`}>
                  <Center
                    boxSize={`60px`}
                    minW={`60px`}
                    borderRadius={`50%`}
                    position={`relative`}
                    overflow={`hidden`}
                    border={`1px solid`}
                    borderColor={!property?.published_by ? 'Green.2' : `border_color.1`}
                    bg={!property?.developer_image ? 'Green.2' : ''}
                    as={`a`}
                    href={property?.developer_website ? property.developer_website : ``}
                    target="_blank"
                    rel="norefferer noopener"
                  >
                    <Image
                      src={property?.developer_image || "/images/expert_listing_icon.svg"}
                      alt={property?.published_by || "Direct developer logo"}
                      fill
                      style={{objectFit: `cover`}}
                    />
                  </Center>
                  <Stack lineHeight={`100%`} gap={`12px`} flex={`1`}>
                    <HStack justifyContent="flex-start" gap="6px">
                      <Text
                        as={`a`}
                        href={property?.developer_website ? property.developer_website : ``}
                        target="_blank"
                        rel="norefferer noopener"
                        fontWeight={`500`}
                        fontSize={`16px`}
                        letterSpacing={`0%`}
                        isTruncated
                        color="#1E1E1E"
                      >
                        {property?.published_by || "Direct to developer"}
                      </Text>
                      {
                        property?.published_by && property?.developer_image && property?.developer_website ?
                          <>
                            <Icon as={FaCircle} size={6} boxSize="6px" color="#A1A1AA" />
                            <Text lineHeight="100%" fontSize="16px" fontWeight="500" color="Grey.2">Developer</Text>
                          </> :
                          null
                      }
                    </HStack>
                    {
                      Boolean(property?.published_by) && property?.developer_image && property?.developer_website ?
                        <HStack justifyContent="flex-start">
                          <Text mt="2px" fontWeight="400" fontSize="14px" lineHeight="100%" color="Grey.20">5.0</Text>
                          <HStack gap="2px">
                            {[1, 2, 3, 4, 5].map((item) => <Icon key={item} as={FaStar} size={16} boxSize="16px" color="Green.2" />)}
                          </HStack>
                          <Text fontWeight="400" fontSize="14px" lineHeight="100%" color="Grey.20" textDecoration="underline">(9,310 reviews)</Text>
                        </HStack> :
                        null
                    }
                  </Stack>
                </HStack>
                <HStack gap={`8px`}>
                  {
                    property?.contact_person_phone_number ?
                      <Center
                        as={`a`}
                        href={`tel:${property.contact_person_phone_number}`}
                        target="_blank"
                        rel="norefferer noopener"
                        boxSize={`52px`}
                        minW={`52px`}
                        borderRadius={`50%`}
                        border={`1px solid`}
                        borderColor={`border_color.1`}
                        cursor={`pointer`}
                      >
                        <PhoneCallIcon />
                      </Center> :
                      null
                  }
                  {
                    property?.contact_whatsapp_number ? 
                      <Center
                        as={`a`}
                        href={property.contact_whatsapp_number}
                        target="_blank"
                        rel="norefferer noopener"
                        boxSize={`52px`}
                        minW={`52px`}
                        borderRadius={`50%`}
                        border={`1px solid`}
                        borderColor={`border_color.1`}
                        cursor={`pointer`}
                      >
                        <WhatsappIcon />
                      </Center> :
                      null
                  }
                </HStack>
              </Flex>
              {property?.longitude && property?.latitude ? (
                <Stack rounded="16px" border="1px solid" bg="background.2" borderColor="border_color.1">
                  <MyMap 
                    width="100%" 
                    roundedTop="16px" 
                    roundedBottom="0" 
                    height="224px" 
                    properties={[property]}
                  />
                  <VStack alignItems="flex-start" width="100%" gap="8px" p="16px" pt="12px">
                    <Text color="#191E3B" fontWeight={`500`} fontSize={`15px`} lineHeight="18px" letterSpacing={`0%`}>
                      {property.address}
                    </Text>
                    <Button variant="unstyled" display="flex" alignItems="center" justifyContent="center">
                      <Text fontSize="14px" lineHeight="18px" color="#1668E3" fontWeight="500">View in a map</Text>
                      <Center width="18px" height="18px">
                        <FaAngleRight size={10} />
                      </Center>
                    </Button>
                  </VStack>
                </Stack>
              ) : null}
            </Stack>
          </Flex>

          <Stack width="100%" alignItems="flex-start" pt={{ xl: "80px", base: "40px" }} px={{ xl: "0", base: "20px" }} pb="50px" gap={{ xl: "40px", base: "24px" }}>
            <Heading
              fontWeight={`600`}
              fontSize={{ xl: "40px", base: "20px" }}
              lineHeight={`130%`}
              letterSpacing={`0%`}
              textAlign={`center`}
              color="#1E1E1E"
            >Similar homes you might like</Heading>
            <Box width="100%">
              {
                Boolean(similarPropertiesData?.results?.length) ?
                  <PropertyGrid isLoading={isLoadingSimilarPropertiesLoading} properties={similarPropertiesData?.results} /> :
                  <Center width="100%" height="480px">
                    <EmptyListing />
                  </Center>
              }
            </Box>
          </Stack>
        </Stack>
      </Box>
      <Footer />
    </Box>
  );
};
