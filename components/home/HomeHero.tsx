import { Box, Center, Heading, Stack, Text, VStack } from "@chakra-ui/react";
import { ListingTypeToggle } from "./ListingTypeToggle";
import Image from "next/image";
import { ListingFilter } from "./ListingFilter";
import { useContext } from "react";
import { CustomerContext } from "@/app/context";
import { HomeMobileFilter } from "./HomeMobileFilter";
import { IMAGE_BUCKET_URL } from "@/utils/data";


export default function HomeHero() {
    const { type: transactionType, changeCustomerType } = useContext(CustomerContext)

    return (
      <Box position="relative" width="100%" minHeight="768px" mt={{ xl: "-88px", base: "-44px" }} display="flex" flexDirection="column" gap="32px">
        <Image
          src={`${IMAGE_BUCKET_URL}/home_hero.webp`}
          alt="Hero"
          fill
          style={{objectFit: `cover`}}
          // priority={true}
        />
        <Box width="100%" flex="1" position="relative" bg={`linear-gradient(360deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 100%)`}>
          <Center
            flexDir={`column`}
            w="100%"
            maxWidth="1360px"
            mx="auto"
            color="White"
            zIndex={`1`}
            p={{base: `20px`, md: `32px 80px`}}
          >
            <VStack gap={{ xl: "40px", base: "16px" }} pt={{ xl: "124px", base: "84px" }} position={`relative`} zIndex={`1`} textAlign={`center`}>
              <Stack gap={`24px`}>
                <Heading
                  fontWeight={{ xl: "700", base: "600" }}
                  fontSize={{ xl: "60px", base: "33px" }}
                  lineHeight={{ xl: "120%", base: "150%" }}
                  letterSpacing={{ xl: "-1%", base: "0" }}
                  maxWidth={{ xl: "none", base: "16ch" }}
                >
                  Your Home is Waiting for You
                </Heading>
                <Text fontWeight={`400`} fontSize={`19px`} lineHeight={`130%`} letterSpacing={`0%`} display={{ xl: "block", base: "none" }}>
                  Real estate made simple — every listing checked, every agent verified.
                </Text>
              </Stack>
              <ListingTypeToggle type={transactionType} setType={changeCustomerType} />
            </VStack>
          </Center>
        </Box>
        <Box px={{ xl: "80px", base: "24px" }} pb={{ xl: "0", base: "84px" }} position="relative" w="100%" bg={`linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000AF 100%)`}>
          <Center
            flexDir={`column`}
            display={{ xl: "flex", base: "none" }}
            h={{ xl: "300px", base: "auto" }}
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
      </Box>
    )
}