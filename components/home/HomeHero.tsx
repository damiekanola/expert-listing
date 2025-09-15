import { Box, Center, Heading, Stack, Text, VStack } from "@chakra-ui/react";
import { ListingTypeToggle } from "./ListingTypeToggle";
import Image from "next/image";
import { ListingFilter } from "./ListingFilter";
import { HomeMobileFilter } from "./HomeMobileFilter";
import { IMAGE_BUCKET_URL } from "@/utils/data";


export default function HomeHero() {

    return (
      <VStack position="relative" width="100%" minHeight={{ xl: "768px", base: "363px" }} mt={{ xl: "-88px", base: "-44px" }} justifyContent="space-between" gap="32px">
        <Image
          src={`${IMAGE_BUCKET_URL}/home_hero.webp`}
          alt="Hero"
          fill
          style={{ objectFit: `cover`}}
          priority
        />
        <Box width="100%" flex="1" position="relative" bg={`linear-gradient(360deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 100%)`}>
          <Center
            flexDir={`column`}
            width="100%"
            maxWidth="1360px"
            mx="auto"
            color="White"
            zIndex={`1`}
            p={{base: `84px 24px 0`, xl: `160px 80px 0`}}
          >
            <VStack gap={{ xl: "40px", base: "16px" }} position={`relative`} zIndex={`1`} textAlign={`center`}>
              <Stack gap={{ xl: `24px`, base: "16px" }}>
                <Heading
                  lineHeight="120%"
                  fontWeight={{ xl: "700", base: "600" }}
                  fontSize={{ xl: "60px", base: "33px" }}
                  letterSpacing={{ xl: "-1%", base: "0" }}
                  maxWidth={{ xl: "none", base: "12ch" }}
                >
                  Your Home is Waiting for You
                </Heading>
                <Text fontWeight={`400`} fontSize={`19px`} lineHeight={`130%`} letterSpacing={`0%`} display={{ xl: "block", base: "none" }}>
                  Real estate made simple — every listing checked, every agent verified.
                </Text>
              </Stack>
              <ListingTypeToggle />
            </VStack>
          </Center>
        </Box>

        <Box px={{ xl: "80px", base: "24px" }} pb={{ xl: "96px", base: "84px" }} position="relative" w="100%" bg={`linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000AF 100%)`}>
          <Center
            display={{ xl: "flex", base: "none" }}
            w={`100%`}
            maxWidth="1360px"
            mx="auto"
          >
            <ListingFilter />
          </Center>
          <Box display={{ xl: "none", base: "block" }} width="100%">
            <HomeMobileFilter />
          </Box>
        </Box>
      </VStack>
    )
}