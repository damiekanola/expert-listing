'use client';

import {Box, Flex, Heading, HStack, SimpleGrid, Stack, StackDivider, Text} from '@chakra-ui/react';
import {ExpertListingLogo} from '../assets';
import {NavbarMenu} from '../layout/Navbar/NavbarMenu';
import {PropertyType} from '@/utils/types/property';
import {Gallery} from '../gallery';
import {Footer} from '../layout/Footer';
import {SnaggingServiceCard} from '../home/SnaggingServiceCard';
import {PropertyGrid} from './PropertyGrid';
import {dummy_properties} from '@/utils/data/property';
import Link from 'next/link';
import {formatToCurrency} from '@/utils/formatting/amount';
import {LocationIcon} from '../assets/home/filter';
import {AmenityIcon} from './AmenityIcon';
import {ExpandableMap} from '../map';

export const PropertyPageComponent = ({property}: {property: PropertyType}) => {
  const otherProperties = dummy_properties?.filter(item => item?.id !== property?.id);

  return (
    <Box color={`text.1`} background={`background.2`}>
      <Stack gap={`0px`} px={{base: `20px`, md: `80px`}}>
        <HStack gap={`30px`} py={{base: `20px`, md: `32px`}} transition={`.5s`}>
          <Link href={`/`}>
            <ExpertListingLogo height={`17px`} />
          </Link>
          <Box flex={`1`}></Box>
          <NavbarMenu />
        </HStack>
        <Gallery images={[...property.images, property.featured_image]} />
        <Flex gap={`20px`} my={`40px`}>
          <Stack
            flex={`3`}
            gap={`24px`}
            divider={<StackDivider borderColor={`border_color.1 !important`} margin={`0px`} />}
          >
            <HStack align={`flex-start`}>
              <Stack gap={`8px`}>
                <Text fontWeight={`500`} fontSize={`40px`} lineHeight={`130%`} letterSpacing={`0%`}>
                  {formatToCurrency({amount: property.price})}
                </Text>
                <HStack
                  gap={`8px`}
                  fontWeight={`400`}
                  fontSize={`13px`}
                  lineHeight={`150%`}
                  letterSpacing={`2%`}
                  color={`text.3`}
                >
                  <LocationIcon baseColor={`text.3`} />
                  <Text>{property?.address}</Text>
                </HStack>
              </Stack>
            </HStack>
            {property?.location && (
              <Stack gap={`20px`}>
                <Text fontWeight={`500`} fontSize={`23px`} lineHeight={`130%`} letterSpacing={`0%`}>
                  Local Information
                </Text>
                <ExpandableMap location={property.location} />
              </Stack>
            )}
            <Stack gap={`20px`}>
              <Text fontWeight={`500`} fontSize={`23px`} lineHeight={`130%`} letterSpacing={`0%`}>
                Description
              </Text>
              <Text fontWeight={`400`} fontSize={`16px`} lineHeight={`140%`} letterSpacing={`1%`}>
                {property?.description}
              </Text>
            </Stack>
            <SimpleGrid columns={3} gap={`40px 20px`} w={`80%`} lineHeight={`100%`}>
              <Stack gap={`16px`}>
                <Text color={`text.3`} fontWeight={`400`} fontSize={`13px`} letterSpacing={`2%`}>
                  Property Type
                </Text>
                <Text fontWeight={`500`} fontSize={`23px`} letterSpacing={`0%`}>
                  {property?.property_type}
                </Text>
              </Stack>
              <Stack gap={`16px`}>
                <Text color={`text.3`} fontWeight={`400`} fontSize={`13px`} letterSpacing={`2%`}>
                  Year Built
                </Text>
                <Text fontWeight={`500`} fontSize={`23px`} letterSpacing={`0%`}>
                  {property?.year_built}
                </Text>
              </Stack>
              <Stack gap={`16px`}>
                <Text color={`text.3`} fontWeight={`400`} fontSize={`13px`} letterSpacing={`2%`}>
                  Size
                </Text>
                <Text fontWeight={`500`} fontSize={`23px`} letterSpacing={`0%`}>
                  {property?.property_size}
                </Text>
              </Stack>
              <Stack gap={`16px`}>
                <Text color={`text.3`} fontWeight={`400`} fontSize={`13px`} letterSpacing={`2%`}>
                  Bedrooms
                </Text>
                <Text fontWeight={`500`} fontSize={`23px`} letterSpacing={`0%`}>
                  {property?.bedrooms}
                </Text>
              </Stack>
              <Stack gap={`16px`}>
                <Text color={`text.3`} fontWeight={`400`} fontSize={`13px`} letterSpacing={`2%`}>
                  Bathrooms
                </Text>
                <Text fontWeight={`500`} fontSize={`23px`} letterSpacing={`0%`}>
                  {property?.bathrooms}
                </Text>
              </Stack>
            </SimpleGrid>
            <Stack gap={`20px`}>
              <Text fontWeight={`500`} fontSize={`23px`} lineHeight={`130%`} letterSpacing={`0%`}>
                Property Features
              </Text>
              <SimpleGrid columns={2} gap={`16px 20px`} w={`80%`}>
                {property?.amenities?.map(el => (
                  <HStack key={el.value} gap={`8px`}>
                    <AmenityIcon type={el.type} />
                    <Text
                      fontWeight={`400`}
                      fontSize={`16px`}
                      lineHeight={`140%`}
                      letterSpacing={`1%`}
                    >
                      {el.value}
                    </Text>
                  </HStack>
                ))}
              </SimpleGrid>
            </Stack>
          </Stack>
          <Stack flex={`2`}></Stack>
        </Flex>
        <Stack py={{base: `20px`, md: `32px`}} gap={`40px`}>
          <Heading
            fontWeight={`500`}
            fontSize={`40px`}
            lineHeight={`130%`}
            letterSpacing={`0%`}
            textAlign={`center`}
          >
            Similar homes you may like
          </Heading>
          <PropertyGrid properties={otherProperties} />
        </Stack>

        <Stack py={{base: `20px`, md: `80px`}}>
          <SnaggingServiceCard />
        </Stack>
      </Stack>
      <Footer />
    </Box>
  );
};
