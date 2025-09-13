import { IMAGE_BUCKET_URL } from '@/utils/data';
import {Box, Button, Flex, Heading, Image as ChakraImage, Text, VStack, HStack} from '@chakra-ui/react';


const SNAGS = [
  {
    title: "Wall Cracks",
    image: "/images/icons/Wall.svg",
    styling: {
      left: "94.6px",
      top: "-22px",
      display: { xl: "flex", base: "none" }
    }
  },
  {
    title: "Wiring Defects",
    image: "/images/icons/LightbulbFilament.svg",
    styling: {
      right: { lg: "-40px", base: "auto" },
      left: { lg: "auto", base: "-20px" },
      top: { lg: "164px", base: "92px" }
    }
  },
  {
    title: "Paint Defects",
    image: "/images/icons/PaintRoller.svg",
    styling: {
      right: { lg: "88px", base: "14px" },
      bottom: { lg: "50px", base: "40px" }
    }
  },
  {
    title: "Pipe Leaks",
    image: "/images/icons/Pipe.svg",
    styling: {
      left: { lg: "-50px", base: "20px" },
      bottom: { lg: "134px", base: "-16px" }
    }
  },
]

export const SnaggingServiceCard = () => {
  return (
    <Flex
      width="100%"
      bg="#F4F4F4"
      color={`Grey.15`}
      align={`stretch`}
      padding={{ xl: "84px 80px", base: "40px 15px 56px" }}
      overflow="hidden"
    >
      <Box
        flex={`1`}
        width="100%"
        maxWidth="1360px"
        mx="auto"
        bg="Green.2"
        height={{ xl: "618px", base: "auto" }}
        padding={{ xl: "50px 54px", base: "24px 16px" }}
        position="relative"
        rounded={{ xl: "40px", base: "16px" }}
        display="flex"
        gap={{ xl: "58px", base: "48px" }}
        flexDirection={{ xl: "row", base: "column-reverse" }}
      >
        <ChakraImage 
          src="/images/home-snagging/snagging-hero-background.svg" 
          alt="Snagging hero background ChakraImage" 
          borderRadius="15px" 
          position="absolute" 
          top="0" 
          left="0" 
          width="auto" 
          height="auto" 
          display={{ xl: "block", base: "none" }} 
        />
        <VStack alignItems="flex-start" gap={{ xl: "38px", base: "24px" }} position="relative" height="100%" padding={{ xl: "62px 0", base: "0" }} width="fit-content">
          <VStack alignItems="flex-start" gap={{ xl: "29px", base: "24px" }}>
            <Heading maxWidth={{ xl: "20ch", base: undefined }} fontSize={{ xl: "58.14px", base: "36px"  }} fontWeight="800" lineHeight={{ xl: "63px", base: "120%" }} letterSpacing={`0%`}>
              <Text as="span" display="block">
                <Text as="span">Say </Text>
                <Text aria-label='goodbye' as="span">goodb<ChakraImage src="/images/home-snagging/Pictogram-goodbye 1.svg" alt="Peace sign" display="inline-block" width={{ xl: "34px", base: "30.48px" }} height="auto"/>ye</Text>
              </Text>
              <Text as="span" display="block"> to property surprises.</Text>
            </Heading>
            <Text
              flex="1"
              fontWeight="400"
              fontSize={{ xl: "17.97px", base: "16px" }}
              color="#F4F4F5"
              lineHeight={`130%`}
              letterSpacing={`0%`}
            >
              <Text display={{ xl: "block", base: "inline" }}>Professional property snagging that catches defects developers hope</Text>
              <Text display={{ xl: "block", base: "inline" }}>{` you'll miss, ensuring your dream home meets the highest quality`}</Text>
              <Text display={{ xl: "block", base: "inline" }}> standards.</Text>
            </Text>
          </VStack>
          <Button
            variant="unstyled"
            bg="brand_color"
            color="#0B1933"
            height={{ xl: "44px", base: "48px" }}
            width={{ xl: "fit-content", base: "100%" }}
            px="36px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            rounded="full"
          >
            <Text fontSize="15px" fontWeight="600" display={{ xl: "inline-block", base: "none" }}>Book Now</Text>
            <Text fontSize="16px" fontWeight="600" display={{ xl: "none", base: "inline-block" }}>Get Started</Text>
          </Button>
        </VStack>
        <Box flex="1" position="relative">
          <ChakraImage
            src={`${IMAGE_BUCKET_URL}/snagging-image4.webp`}
            alt="Snagging Image"
            position="relative"
            top="0"
            left="0"
            width="100%"
            objectFit="cover" 
            height={{ xl: "100%", base: "auto" }} 
            rounded={{ xl: "24px", base: "9.65px" }}
          />
          {
            SNAGS.map(({ title, image, styling }) => (
              <HStack key={title} px={{ xl: "15px", base: "10px" }} bg="#E8FECB" borderRadius="8px" width="fit-content" gap="6px" height={{ xl: "44px", base: "30px" }} position="absolute" {...styling}>
                <ChakraImage src={image} width={{ xl: "30px", base: "20px" }} height={{ xl: "30px", base: "20px" }} objectFit="contain" />
                <Text color="Green.2" fontSize={{ xl: "22.31px", base: "15px" }} fontWeight="600" whiteSpace="nowrap">{title}</Text>
              </HStack>
            ))
          }
        </Box>
      </Box>
    </Flex>
  );
};
