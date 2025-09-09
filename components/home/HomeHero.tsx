import { Box, Center, Heading, Stack, Text, VStack } from "@chakra-ui/react";
import { ListingTypeToggle } from "./ListingTypeToggle";
import Image from "next/image";
import { ListingFilter } from "./ListingFilter";
import { useContext } from "react";
import { customerContext } from "@/app/context";


export default function HomeHero() {
    const { type: transactionType, changeCustomerType } = useContext(customerContext)

    return (

      <Box minH={`768px`} mt="-88px" position={`relative`} w={`100%`}>
        <Center
          flexDir={`column`}
          position={`absolute`}
          top={`0px`}
          h={`433px`}
          w={`100%`}
          background={`linear-gradient(360deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 100%)`}
          color={`#ffffff`}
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
        <Image
          src={`/images/home_hero.png`}
          alt="Hero"
          fill
          style={{objectFit: `cover`}}
          priority={true}
        />
        <Center
          flexDir={`column`}
          h={`300px`}
          w={`100%`}
          background={`linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)`}
          position={`absolute`}
          bottom={`0px`}
        >
          <Box
            px="80px"
            width="100%"
            transition={`.5s`}
          >
            <ListingFilter />
          </Box>
        </Center>
      </Box>
    )
}