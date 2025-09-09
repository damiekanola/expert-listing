'use client';

import {Box, Button, Center, Flex, Grid, GridItem, HStack, Text, VStack, Stack, Spinner} from '@chakra-ui/react';
import {AiOutlineHeart} from "react-icons/ai";
import {ExpertListingLogo} from '../assets';
import {NavbarMenu} from '../layout/Navbar/NavbarMenu';
import {Suspense, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {ListingFilter} from '../home/ListingFilter';
import Link from 'next/link';
import {IoFilterOutline} from 'react-icons/io5';
import { dateOrTimeAgo } from '@/utils/formatting/date';
import { PropertyType } from '@/utils/types/property';
import { ImageSlider } from '../gallery/ImageSlider';
import Image from 'next/image';
import { formatToCurrency } from '@/utils/formatting/amount';
import { LocationIcon } from '../assets/home/filter';
import { FeaturedAmenities } from '../property/card/FeaturedAmenities';
import { FaStar } from 'react-icons/fa6';
import MyMap from '../map/map2';
import { Footer } from '../layout/Footer';
import { useGetFilterParams } from '@/utils/hooks/useGetFilterParams';

import { useInfiniteScrollFetch } from '@/utils/hooks/useInfiniteScrollFetch';
import { customerContext } from '@/app/context';
import { motion } from 'framer-motion';

const MotionBox = motion.create(Box);

export const SearchPage = ({}) => {
  const listingsRef = useRef<HTMLDivElement>(null);
  const lowerHeaderRef = useRef<HTMLDivElement>(null);
  const prevScrollY = useRef(0);

  const { type: transactionType } = useContext(customerContext);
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
      <Box color={`text.1`} display="flex" flexDirection="column" width="100%" background={`background.2`}>
        <MotionBox display="flex" flexDirection="column" position="sticky" zIndex={`2`} top={`0px`} width={`100%`} height="88px" left="0">
          <Flex
            direction="column"
            gap="24px"
            color="#FFFFFF"
            w={`100%`}
            bg={`Green.2`}
            padding="24px 80px"
            position="relative"
            zIndex="1"
          >
            <Grid gridTemplateColumns="1fr auto 1fr" gap="24px" width="100%" mx="auto" maxWidth="1360px">
              <GridItem display="flex" alignItems="center" justifyContent="flex-start">
                <Box as={Link} href={`/`}>
                  <ExpertListingLogo height={`17px`} position={`relative`} zIndex={`500`} />
                </Box>
              </GridItem>
              <GridItem display="flex" alignItems="center" justifyContent="center">
                <NavbarMenu position={`relative`} zIndex={`10`} />
              </GridItem>
              <GridItem display="flex" alignItems="center" justifyContent="flex-end">
                <Center h="40px" px="12px" rounded="full" fontSize="16px" fontWeight="500">List your Property</Center>
                <Center h="40px" px="18px" bg='Green.1' color="#FFFFFF" rounded="full" fontSize="16px" fontWeight="500">Sign in</Center>
              </GridItem>
            </Grid>
          </Flex>
          <Stack ref={lowerHeaderRef} transition="0.3s" gap="0" direction="column" width="100%">
            <Flex width="100%" justify="center" align="center" bg="Green.2" color="#FFFFFF" px="80px" pb="24px">
              <Center
                width="100%"
                maxWidth="1360px"
                color="Grey.900"
              >
                <ListingFilter />
              </Center>
            </Flex>
            <Flex width="100%" padding="12px 80px" bg="#FFFFFF" borderBottom="1px solid" borderColor="border_color.1">
              <Flex width="100%" mx="auto" justifyContent="space-between" alignItems="center" gap="24px">
                <Text
                  fontFamily={`var(--font_manrope)`}
                  fontWeight={`600`}
                  fontSize={`20px`}
                  lineHeight={`150%`}
                  letterSpacing={`0%`}
                  color="#1E1E1E"
                >
                  <Text as="span">Properties</Text>
                  <Text as="span" textTransform="capitalize">{transactionType === 'buy' ? ' to Buy ' : `for ${transactionType}`}</Text>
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
  const [mapDimensions, setMapDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const listingsContainer = document.getElementById('listings-container');
    if (!listingsContainer) return;

    const width = window.innerWidth - (listingsContainer.offsetLeft + listingsContainer.offsetWidth);
    const height = window.innerHeight - (listingsContainer.offsetTop || 88);
    setMapDimensions({ width, height });
  }, [listingsRef]);

  return (
    <Box as="div" ref={listingsRef} transition="0.3s" width="100%" height="100%" padding="0 80px">
      <Stack flexDirection="row" justifyContent="flex-start" width="100%" gap="0" mx="auto" maxWidth="1360px">
        <Box id="listings-container" flex="1" pr="24px" py="24px">
          {
            isLoading ?
              <Center width="100%" height="100%">
                <Spinner />
              </Center> :
              Boolean(properties?.length) ?
                <Box display="flex" flexDirection="column" gap="8px">
                  {
                    // @ts-ignore
                    properties?.map((data) => (
                      <Box key={data.id} width="100%">
                        <SearchListingCard data={data} />
                      </Box>
                    ))
                  }
                </Box> :
                <Center width="100%" height={`${mapDimensions.height}px`}>
                  <VStack>
                    <Image src="/images/icons/Home.png" alt="No listings found image" width={95} height={60} style={{ width: "95px", height: "auto", objectFit: "contain" }} />
                    <Text textAlign="center" fontSize="16px" fontWeight="400" maxWidth="64ch" color="Grey.20">
                      <Text lineHeight="100%">Try adjusting your filters to see more results.</Text>
                      <Text lineHeight="104%">Prefer to wait? <Text as={Link} href="/search" color="Green.2" textDecoration="underline">Be the first to know</Text> when a matching property is listed.</Text>
                    </Text>
                  </VStack>
                </Center>
          }
        </Box>
        <Box as="div" id="search-map-container" alignItems="center" position="sticky" top="98px" height={`${mapDimensions.height}px`} flex="1" maxWidth="490px">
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

function SearchListingCard({ data }: { data: PropertyType }) {
  return (
    <Box
      w="100%"
      display="block"
      rounded="24px"
      overflow="hidden"
      border="1px solid"
      borderColor="border_color.1"
      as={Link}
      href={`/property/${data.id}`}
      boxShadow="0 8px 16px -6px #18274B14"
    >
      <Flex width="100%" justifyContent="flex-start">
        <Center
          position="relative"
          width="100%"
          maxWidth="266px"
          height="200px"
          overflow="hidden"
        > 
          {data?.photos?.length > 1 ? (
            <Center w={`100%`} h={`100%`}>
              <ImageSlider
                images={data?.photos}
                height={{base: `480px`, md: `350px`}}
                property_id={data.id}
              />
            </Center>
          ) : (
            <Image
              src={data?.photos?.[0]}
              alt={data?.photos?.[0]}
              fill
              style={{objectFit: `cover`}}
            />
          )}
          <HStack
            position="absolute"
            top="0"
            left="0"
            w="100%"
            h="100%"
            background="linear-gradient(180deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 30%)"
            justifyContent="space-between"
            alignItems="flex-start"
            p="16px"
            color={`#ffffff`}
          >
            <Box
              height="24px"
              px="8px"
              display="flex"
              alignItems="center"
              justifyContent="center"
              fontWeight={`500`}
              fontSize={`13px`}
              lineHeight={`100%`}
              letterSpacing={`2%`}
              background="#0000007A"
              rounded="full"
            >
              Listed {dateOrTimeAgo(data?.created_at)}
            </Box>
          </HStack>
        </Center>
        <VStack flex="1" alignItems="flex-start" justifyContent="space-between" gap="24px" padding="16px">
          <HStack width="100%" justifyContent="space-between" alignItems="flex-start" gap="16px">
            <VStack alignItems="flex-start" width="100%" gap="10px">
              <Text color="Grey.5" lineHeight="140%" fontWeight="700" fontSize="32.78px">{formatToCurrency({amount: Number(data?.price) || 0})}{data?.photos?.length > 1 ? '+' : ''}</Text>
              <HStack color="Grey.20" gap={`8px`}>
                <LocationIcon baseColor="Grey.20" boxSize={`20px`} />
                <Text fontWeight={`400`} fontSize={`16px`} lineHeight={`120%`} letterSpacing={`0%`}>
                  {data?.address}
                </Text>
              </HStack>
              {
                data?.published_by && data?.developer_image && data?.developer_website ?
                  <HStack>
                    <Text mt="4px" fontSize="14px" fontWeight="400" lineHeight="100%" color="Grey.20">5.0</Text>
                    <HStack justifyContent="flex-start" alignItems="center" gap="2px" color="Green.2">{[1, 2, 3, 4, 5].map((index) => <FaStar key={index} size={16} width="16px" />)}</HStack>
                    <Text fontSize="14px" fontWeight="400" color="Grey.20" textDecoration="underline">(9,210 reviews)</Text>
                  </HStack> :
                  null
              }
            </VStack>
            <Button 
              variant="unstyled" 
              margin="9px 12px"
              px="11px"
              height="32px"
              minWidth="24px"
              dropShadow="xl"
              display="flex"
              alignItems="center"
              justifyContent="center"
              border="1px solid"
              borderColor="border_color.1"
              rounded="full"
              color="Green.2"
            >
              <AiOutlineHeart size={20} width="20px" />
            </Button>
          </HStack>
          <FeaturedAmenities property={data} />
        </VStack>
      </Flex>
      {
        data?.published_by && data?.developer_image && data?.developer_website ?
          <Flex padding="10px" bg="#FAFAFA" borderTop="1px solid" borderColor="border_color.1" gap="24px" alignItems="center" justifyContent="space-between">
            <HStack gap={`4px`}>
              <Image
                src={data?.developer_image || '/images/expert_listing_icon.svg'}
                alt={data?.published_by ? `${data?.published_by} name` : 'Developer image'}
                width={40}
                height={40}
                style={{ borderRadius: "50%", objectFit: `cover` }}
              />
              <Text
                fontWeight={`400`}
                fontSize={`14px`}
                lineHeight={`150%`}
                letterSpacing={`2%`}
                color="Grey.20"
              >
                {data?.published_by ? data.published_by : "Direct to Developer"}
              </Text>
            </HStack>
              <HStack gap="8px">
                <Button title="Phone Call" variant="unstyled" display="flex" alignItems="center" justifyContent="center" px="16px" border="1px solid" borderColor="Grey.14" bg="#FFFFFF" rounded="full">
                  <Image src="/images/icons/PhoneCall.svg" alt="Phone icon" width={20} height={20} objectFit='cover' />
                </Button>
                <Button title="WhatsApp" variant="unstyled" display="flex" alignItems="center" justifyContent="center" px="16px" border="1px solid" borderColor="Grey.14" bg="#FFFFFF" rounded="full">
                  <Image src="/images/icons/Whatsapp.svg" alt="WhatsApp icon" width={20} height={20} objectFit='cover' />
                </Button>
            </HStack>
          </Flex> :
          null
      }
    </Box>
  )
};

export const SearchPageComponent = () => {
  return (
    <Suspense>
      <SearchPage />
    </Suspense>
  )
};