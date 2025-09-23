import { Box, Center, Heading, Stack, Text, VStack } from "@chakra-ui/react";
import { ListingTypeToggle } from "./ListingTypeToggle";
import Image from "next/image";
import { ListingFilter } from "./ListingFilter";
import { HomeMobileFilter } from "./HomeMobileFilter";
import { IMAGE_BUCKET_URL } from "@/utils/data";
import { useFilters } from "@/utils/hooks/useFilters";
import { useRef } from "react";


export default function HomeHero() {
  const wrapperRef = useRef<HTMLElement>(null);
  const {
    location,
    coordinates,
    listingTypes,
    propertyTypes,
    prices,
    bedrooms,
    bathrooms,
    selectPropertyType,
    selectListingType,
    selectPrice,
    selectBathrooms,
    selectBedrooms,
    submitFilters,
    isSuggestionsOpen,
    removeLocation,
    suggestionFetchError,
    locationSuggestions,
    isLoadingSuggestions,
    handleSuggestionClick,
    handleLocationInputChange
  } = useFilters({ wrapperRef })


  return (
    <VStack position="relative" width="100%" minHeight={{ md: "768px", base: "363px" }} mt={{ md: "-88px", base: "0" }} justifyContent="space-between" gap="32px">
      <Image
        src={`${IMAGE_BUCKET_URL}/home_hero.webp`}
        alt="Hero"
        fill
        style={{ objectFit: `cover`}}
        priority
      />
      <Box position="absolute" top="0" left="0" width="100%" height="100%" display={{ md: "none", base: "block" }} bg="rgba(0, 0, 0, 0.4)" />
      <Box width="100%" flex="1" position="relative" bg={{ md: `linear-gradient(360deg, transparent 0%, #000000 100%)`, base: "linear-gradient(180deg, #000000 0, transparent 98px)" }}>
        <Center
          flexDirection="column"
          width="100%"
          maxWidth="2000px"
          mx="auto"
          color="White"
          p={{base: `84px 24px 0`, md: "140px 32px 157px", lg: "124px 40px 142px", xl: `124px 80px 142px`}}
        >
          <VStack gap={{ xl: "40px", base: "16px" }} textAlign={`center`}>
            <Stack gap={{ lg: `24px`, md: "16px", base: "8px" }}>
              <Heading
                lineHeight="120%"
                fontWeight={{ lg: "700", base: "600" }}
                fontSize={{ lg: "60px", md: "47px", base: "33px" }}
                letterSpacing={{ xl: "-1%", base: "0" }}
                maxWidth={{ md: "none", base: "12ch" }}
              >
                Your Home is Waiting for You
              </Heading>
              <Text fontWeight={`400`} fontSize={{ lg: "19px", base: "15px" }} lineHeight={`130%`} letterSpacing={`0%`} display={{ md: "block", base: "none" }}>
                Real estate made simple — every listing checked, every agent verified.
              </Text>
            </Stack>
            <ListingTypeToggle />
          </VStack>
        </Center>
      </Box>

      <Box 
        px={{ xl: "80px", lg: "40px", md: "32px", base: "24px" }}
        pb={{ xl: "96px", lg: "72px", base: "84px" }} 
        flex="1"
        position="relative" 
        w="100%" 
        bg={{ md: `linear-gradient(180deg, transparent 0%, #000000 100%)`, base: "linear-gradient(360deg, #000000 0, transparent 78px)" }}
        display="flex"
        alignItems="flex-end"
      >
        <Center
          display={{ md: "flex", base: "none" }}
          w="100%"
          maxWidth="2000px"
          mx="auto"
        >
          <ListingFilter
            location={location}
            coordinates={coordinates}
            listingTypes={listingTypes}
            propertyTypes={propertyTypes}
            prices={prices}
            bedrooms={bedrooms}
            bathrooms={bathrooms}
            selectPropertyType={selectPropertyType}
            selectListingType={selectListingType}
            selectPrice={selectPrice}
            selectBathrooms={selectBathrooms}
            selectBedrooms={selectBedrooms}
            submitFilters={submitFilters}
            isSuggestionsOpen={isSuggestionsOpen}
            removeLocation={removeLocation}
            suggestionFetchError={suggestionFetchError}
            locationSuggestions={locationSuggestions}
            isLoadingSuggestions={isLoadingSuggestions}
            handleSuggestionClick={handleSuggestionClick}
            handleLocationInputChange={handleLocationInputChange}
          />
        </Center>
        <Box display={{ md: "none", base: "block" }} width="100%">
          <HomeMobileFilter />
        </Box>
      </Box>
    </VStack>
  )
}