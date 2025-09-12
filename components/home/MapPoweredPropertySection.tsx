import { IMAGE_BUCKET_URL } from "@/utils/data";
import { Box, Center, Heading, Image, Text, VStack } from "@chakra-ui/react";
import { motion } from "framer-motion";


const MotionBox = motion.create(Box);

export default function MapPoweredProprtySection() {
    return (
        <Box display={{ base: "block", xl: "none" }} bg="Green.2" color="White" p="40px 16px 0">
            <VStack alignItems="flex-start" gap="24px" width="100%">
                <Heading fontSize="28px" fontWeight="800" lineHeight="100%">Map - powered property discovery</Heading>
                <Text fontSize="16px" fontWeight="400" lineHeight="140%">Explore listings geographically with Google Maps integration</Text>
                <Center width="fit-content" height="48px" px="24px" bg="brand_color" rounded="full">
                    <Text fontSize="16px" fontWeight="600" color="#0B1933" />
                </Center>
            </VStack>
            <Box position="relative" width="100%" pt="48px" pb="44px">
                <Box position="relative" width="100%" height="408px" borderRadius="9.27px" display="flex" flexDirection="column" gap="23.06px">
                    <Box position="relative" width="100%" flex="1" display="flex" flexDirection="column" rounded="23px" overflow="hidden">
                        <Image src={`${IMAGE_BUCKET_URL}/home/map.png`} alt="background image" position="absolute" top="0" left="0" width="100%" height="100%" objectFit="cover" />
                        <MotionBox whileInView={{ y: "0" }} initial={{ y: "-100%" }} transition={{ duration: 0.3, ease: "easeInOut", delay: 0.2 }} position="relative" width="100%" p="9.5px 7.5px">
                            <Image src={`${IMAGE_BUCKET_URL}/Container-2.png`} alt="notification image" width="100%" height="auto" />
                        </MotionBox>
                        <Center flex="1">
                            <Box position="relative">
                                <MotionBox 
                                    position="absolute" 
                                    top="0" 
                                    left="0"
                                    width="100%" 
                                    aspectRatio="1" 
                                    rounded="full" 
                                    bg="#6393F2" 
                                    initial={{scale: 0, opacity: 1}} 
                                    animate={{scale: 2, opacity: 0}} 
                                    transition={{duration: 1, repeat: Infinity, ease: "easeInOut"}}
                                />
                                <Center width="23.06px" aspectRatio="1" bg="White" rounded="full" border="1px solid" borderColor="#6393F2" dropShadow="md">
                                    <Box width="16px" aspectRatio="1" bg="#6393F2" rounded="full" />
                                </Center>
                            </Box>
                        </Center>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}