import { Box, Center, Heading, Stack, Text, VStack } from "@chakra-ui/react";
import { ListingTypeToggle } from "./ListingTypeToggle";
import Image from "next/image";
import { ListingFilter } from "./ListingFilter";
import { useContext } from "react";
import { CustomerContext } from "@/app/context";


export default function HomeHero() {
    const { type: transactionType, changeCustomerType } = useContext(CustomerContext)

    return (
      <Box position="relative" width="100%" minHeight="768px" mt="-88px" display="flex" flexDirection="column">
        <Image
          src={`/images/home_hero.png`}
          alt="Hero"
          fill
          style={{objectFit: `cover`}}
          priority={true}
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
            <VStack gap={`40px`} pt={`124px`} position={`relative`} zIndex={`1`} textAlign={`center`}>
              <Stack gap={`24px`}>
                <Heading
                  fontWeight={`700`}
                  fontSize={`60px`}
                  lineHeight={`120%`}
                  letterSpacing={`-1%`}
                >
                  Your Home is Waiting for You
                </Heading>
                <Text fontWeight={`400`} fontSize={`19px`} lineHeight={`130%`} letterSpacing={`0%`}>
                  Real estate made simple — every listing checked, every agent verified.
                </Text>
              </Stack>
              <ListingTypeToggle type={transactionType} setType={changeCustomerType} />
            </VStack>
          </Center>
        </Box>
        <Box px="80px" position="relative" w="100%" bg={`linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000AF 100%)`}>
          <Center
            flexDir={`column`}
            h={`300px`}
            w={`100%`}
            maxWidth="1360px"
            mx="auto"
          >
            <ListingFilter />
          </Center>
        </Box>
      </Box>
    )
}