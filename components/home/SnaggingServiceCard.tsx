import {Box, Button, Flex, Heading, Image as ChakraImage, Text, VStack, HStack} from '@chakra-ui/react';


const SNAGS = [
  {
    title: "Wall Cracks",
    image: "/images/icons/Wall.svg",
    styling: {
      left: "94.6px",
      top: "-22px"
    }
  },
  {
    title: "Wiring Defects",
    image: "/images/icons/LightbulbFilament.svg",
    styling: {
      right: "-40px",
      top: "164px"
    }
  },
  {
    title: "Paint Defects",
    image: "/images/icons/PaintRoller.svg",
    styling: {
      right: "88px",
      bottom: "50px"
    }
  },
  {
    title: "Pipe Leaks",
    image: "/images/icons/Pipe.svg",
    styling: {
      left: "-50px",
      bottom: "134px"
    }
  },
]

export const SnaggingServiceCard = ({}) => {
  return (
    <Flex
      width="100%"
      bg="#F4F4F4"
      color={`Grey.15`}
      align={`stretch`}
      overflow={`hidden`}
      padding="84px 80px"
    >
      <Box
        flex={`1`}
        width="100%"
        maxWidth="1360px"
        mx="auto"
        height="618px"
        bg={`Green.2`}
        padding="50px 54px"
        position={`relative`}
        overflow={`hidden`}
        rounded="40px"
        display="flex"
        gap="58px"
      >
        <ChakraImage src="/images/home-snagging/snagging-hero-background.svg" alt="Snagging hero background ChakraImage" borderRadius="15px" position="absolute" top="0" left="0" width="auto" height="auto" />
        <VStack alignItems="flex-start" gap="38px" position={`relative`} height="100%" padding="62px 0" width="fit-content">
          <VStack alignItems="flex-start" gap="29px">
            <Heading maxWidth="20ch" fontSize="58.14px" fontWeight="800" lineHeight={`63px`} letterSpacing={`0%`}>
              <Text as="span" display="block">
                <Text as="span">Say </Text>
                <Text aria-label='goodbye' as="span">goodb<ChakraImage src="/images/home-snagging/Pictogram-goodbye 1.svg" alt="Peace sign" display="inline-block" width="34px" height="auto"/>ye</Text>
              </Text>
              <Text as="span" display="block"> to property surprises.</Text>
            </Heading>
            <Text
              flex={`1`}
              fontWeight={`400`}
              fontSize={`17.97px`}
              color="#F4F4F5"
              lineHeight={`130%`}
              letterSpacing={`0%`}
            >
              <Text>Professional property snagging that catches defects developers hope</Text>
              <Text>{`you'll miss, ensuring your dream home meets the highest quality`}</Text>
              <Text>standards.</Text>
            </Text>
          </VStack>
          <Button
            variant="unstyled"
            bg="brand_color"
            color="#0B1933"
            height="44px"
            p={`10px 36px`}
            display="flex"
            alignItems="center"
            justifyContent="center"
            rounded="full"
            fontSize="14.88px"
            fontWeight="600"
          >
            Book Now
          </Button>
        </VStack>
        <Box flex="1" position="relative">
          <ChakraImage src="/images/home-snagging/snagging-image4.png" alt="Snagging Image" position="absolute" top="0" left="0" width="100%" height="100%" objectFit="contain" />
          <Box position="relative" width="100%" height="100%">
            {
              SNAGS.map(({ title, image, styling }) => (
                <HStack key={title} padding="5px 15px" bg="#E8FECB" borderRadius="8px" gap="6px" height="44px" position="absolute" {...styling}>
                  <ChakraImage src={image} width="30px" height="30px" objectFit="contain" />
                  <Text color="Green.2" fontSize="22.31px" fontWeight="600" whiteSpace="nowrap">{title}</Text>
                </HStack>
              ))
            }
          </Box>
        </Box>
      </Box>
    </Flex>
  );
};
