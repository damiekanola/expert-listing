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
import {BsPatchCheck} from "react-icons/bs";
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
import { LiaAngleDownSolid } from "react-icons/lia";
import MyMap from '../map/map2';
import { AvailableUnits } from './AvailableUnits';
import { Reviews } from './Reviews';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useState } from 'react';

const BASE_URL = "https://expertlisting-a5870bda380c.herokuapp.com/api/v1"

export const PropertyPageComponent = ({propertyId}: {propertyId: string;}) => {
  const [isReadingMore, setIsReadingMore] = useState(false);

  const { isLoading, isError, data: property } = useQuery<PropertyMoreType>({
    queryKey: ["listing_details"],
    queryFn: async function () {
      try {
        const url = `${BASE_URL}/listings/customer/listings/${propertyId}/`;
        const result = await axios.get(url);
        return result.data
      } catch (error) {
        console.error((error as Error).message);
      }
    }
  });

  const { isLoading: isLoadingSimilarPropertiesLoading, isError: isFetchingSimilarPropertiesError, data: similarPropertiesData } = useQuery<{results: PropertyType[]}>({
    queryKey: ["similar_listing_details"],
    queryFn: async function () {
      try {
        const url = `${BASE_URL}/listings/customer/listings/${propertyId}/similar/`;
        const result = await axios.get(url);
        return result.data
      } catch (error) {
        console.error((error as Error).message);
      }
    }
  });

  if (isLoading) return (
    <Center width="100%" height="90dvh">
      <Spinner size={"120px"} />
    </Center>
  )

  return (
    <Box color={`text.1`} background={`#FAFAFA`}>
      <Navbar />
      <Stack gap={`0px`} pt="20px" px="80px">
        <HStack justifyContent="space-between" alignItems="center" gap="24px" mb="20px">
          <HStack gap="8px" fontSize={`16px`} fontWeight={`500`}>
            <Text color="Green.1">Buy</Text>
            <IoChevronForward color="#105B48" />
            <Text color="#1E1E1E">{property?.name}</Text>
          </HStack>
          <SharePropertyComponent property={property} />
        </HStack>
        {property?.photos ? <Gallery images={property.photos} /> : null}
        <Flex gap="24px" mt="32px" align="flex-start">
          <Stack
            flex="1"
          >
            <VStack alignItems="flex-start" gap="20px">
              <HStack gap="4px" alignItems="center" justifyContent="flex-start">
                <Center color="Green.2">
                  <FaCircle size={10} width="10px" color="Green.2" />
                </Center>
                <Text textTransform="uppercase" fontSize="14px" color="#5E5E5E">For Sale</Text>
              </HStack>
              <Text fontWeight={`600`} fontSize={`40px`} lineHeight={`130%`} letterSpacing={`0%`} color="#1E1E1E">
                {formatToCurrency({currency: property?.currency, amount: property?.price})}
              </Text>
              <HStack gap="12px" divider={<FaCircle size={4} width="4px" />}>
                {
                  [{ title: "Beds", value: property?.bedrooms || property?.beds }, { title: "Baths", value: property?.bathrooms || property?.beds }, { title: "Sqm", value: property?.size }].map(({ title, value }) => (
                    value ?
                      <Text key={title} color="Grey.2"><Text as="span" fontWeight="600">{value}</Text> {title}</Text> :
                      null
                  ))
                }
              </HStack>
              <HStack justifyContent="flex-start" gap="16px">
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
            <Stack mb="40px" width="100%" divider={<StackDivider borderColor="border_color.1 !important" margin="0px" />} gap="32px" mt="34px" p="24px" pb="40px" border="1px solid" borderColor="border_color.1" bg="background.2" rounded="16px">
              <VStack width="100%" alignItems="stretch" gap="24px">
                <HStack justifyContent="flex-start" pb="24px" borderBottom="1px solid" borderColor="border_color.1">
                  <Heading width="100%" fontSize="28px" fontWeight="600" color="Grey.2">About</Heading>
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
                    {iconSrc: "/images/icons/Buildings.svg", title: "Property Type", value: property?.property_type},
                    {iconSrc: "/images/icons/Hammer.svg", title: "Year Built", value: property?.construction_end_year},
                    property?.stay_duration ? {iconSrc: "/images/icons/Clock.svg", title: "Month Built", value: property?.construction_end_month} : {},
                    {iconSrc: "/images/icons/Buildings-1.svg", title: "Size", value: property?.size },
                    {iconSrc: "/images/icons/Clock.svg", title: "on Expert Listing", value: property?.stay_duration ? `3 ${property.stay_duration}` : null }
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
                <Heading fontSize="19px" fontWeight="600" color="#1E1E1E">{`What's Special?`}</Heading>
                <Grid gridTemplateColumns="repeat(2, 1fr)" width="100%" columnGap="20px" rowGap="24px">
                  {
                    property?.amenities?.map((value) => (
                      <GridItem key={value} gap="8px" display="flex" justifyContent="flex-start" alignItems="center" color="Grey.20">
                        {
                          /kitchen|pool|garden|parking|security|view|home-office/.test(value) ?
                            <Image 
                              src={
                                value === 'kitchen' ?
                                  "/images/icons/utensils.svg" :
                                  value === 'pool' ?
                                    "/images/icons/pool.svg" :
                                    value === 'garden' ?
                                      "/images/icons/flower.svg" :
                                      value === "parking" ?
                                        "/images/icons/car-sign.svg" :
                                        value === "security" ?
                                          "/images/icons/security.svg" :
                                          value === "view" ?
                                            "/images/icons/water.svg" :
                                            value === "home_office" ?
                                              "/images/icons/chair.svg" :
                                              "/images/icons/home-smart.svg"
                              } 
                              alt={`${value} icon`} 
                              width={20} 
                              height={20} 
                              objectFit="contain" 
                            /> :
                            <BsPatchCheck size={20} width="20px" />
                        }
                        <Text color="Grey.20" fontSize="16px" fontWeight="400" lineHeight="140%">
                          {
                            value === 'kitchen' ?
                              "Fully equipped kitchen" :
                              value === 'pool' ?
                                "Private swimming pool" :
                                value === 'garden' ?
                                  "Garden & patio" :
                                  value === "parking" ?
                                    "Parking garage available" :
                                    value === "security" ?
                                      "Smart home system" :
                                      value === "view" ?
                                        "Home office space" :
                                        value === "home_office" ?
                                          "24/7 security" :
                                          value === "smart_home" ?
                                            "Smart home system" :
                                            `${value.substring(0, 1).toUpperCase()}${value.substring(1,)} available`
                          }
                        </Text>
                      </GridItem>
                    ))
                  }
                </Grid>
              </VStack>
              <Box>
                <Text fontSize="16px" color="Grey.20">Want to make this listing better? <Text as="span" color="Green.2">Click here</Text> to suggest an edit. If it&apos;s yours, <Text as="span" color="Green.2">claim it now</Text>.</Text>
              </Box>
            </Stack>
            {
              Boolean(property?.units) ?
                <AvailableUnits properties={property?.units?.map((item) => ({ ...item, address: property.address, single_unit: true }))} /> :
                null
            }
            <HStack mb="40px" width="100%" position="relative" minHeight="180px" justifyContent="flex-start" alignItems="stretch" gap="24px" rounded="16px" overflow="hidden" bg="Green.2" color="#FFFFFF">
              <Image width={80} height={80} src="/images/snagging/bg1.png" alt="Snagging backdrop"  style={{ position: "absolute", top: "0", right: "0", width: "auto", height: "auto" }} />
              <Image width={80} height={80} src="/images/snagging/bg2.png" alt="Snagging backdrop"  style={{ position: "absolute", bottom: "0", right: "0", width: "auto", height: "auto" }} />
              <Box position="relative" flex="1" maxWidth="268px" minHeight="180px">
                <Image src="/images/snagging/home.png" alt="Snagging listing image" fill objectFit='cover' />
              </Box>
              <VStack position="relative" flex="1" alignItems="flex-start" justifyContent="space-between" gap="24px" p="24px">
                <VStack alignItems="flex-start" gap="16px">
                  <Text fontSize="20px" fontWeight="600" lineHeight="130%">Your future home deserves a second opinion.</Text>
                  <Text fontSize="16px" fontWeight="400" lineHeight="130%" color="#FAFAFA">Our experts will assess the property so you can buy with confidence.</Text>
                </VStack>
                <Text height="36px"fontSize="16px" fontWeight="600" textDecoration="underline" display="flex" alignItems="center" justifyContent="center" width="fit-content">Book Now</Text>
              </VStack>
            </HStack>
            <Reviews />
          </Stack>
          <Stack flex="1" maxWidth="522px" position="sticky" top="100px">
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
        <Stack width="100%" alignItems="flex-start" pt="80px" pb="50px" gap="40px">
          <Heading
            fontWeight={`600`}
            fontSize={`40px`}
            lineHeight={`130%`}
            letterSpacing={`0%`}
            textAlign={`center`}
            color="#1E1E1E"
          >Similar homes you might like</Heading>
          <Box width="100%">
            {
              isLoadingSimilarPropertiesLoading ?
                <Center width="100%" height="80vh">
                  <Spinner size={"160px"} />
                </Center> :
                <PropertyGrid properties={similarPropertiesData?.results} />
            }
          </Box>
        </Stack>
      </Stack>
      <Footer />
    </Box>
  );
};
