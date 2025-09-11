import { Box, Center, Heading, Image, Text, VStack } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { ThirdAnimatedImage } from "./WhyExpertListing";
import { IMAGE_BUCKET_URL } from "@/utils/data";

const MotionBox = motion.create(Box);

export default function WhyExpertListingMobile() {

    return (
        <>
        <VStack width="100%" padding="32px 15px" paddingBottom="48px" bg="#F3F9EC" display={{ xl: "none", base: "flex" }} gap="24px" alignItems="flex-start">
            <Heading color="Grey.2" fontSize="23px" fontWeight="600" lineHeight="130%">Why Expert Listing?</Heading>
            <Box 
                background="Green.14"
                color="#04261E"
                padding="32px 21px 40px" 
                borderRadius="16px" 
                display="flex" 
                flexDirection="column" 
                gap="15px"
                position="relative"
                overflow="hidden"
                flex="1"
                width="100%"
            >
                <VStack position="relative" alignItems="flex-start" width="100%" height="100%" display="flex" gap="16px">
                    <ThirdAnimatedImage />
                    <VStack width="100%" alignItems="flex-start" gap="16px">
                        <Text fontSize="24px" fontWeight="800" lineHeight="100%">Connect with verified skilled professionals</Text>
                        <Text fontSize="16px" fontWeight="400" lineHeight="140%">Access skilled workers, architects, and engineers for your projects</Text>
                    </VStack>
                </VStack>
            </Box>
        </VStack>
        <VStack width="100%" alignItems="flex-start" gap="24px" p="64px 15px 48px" bg="Grey.20" display={{ xl: "none", base: "flex" }}>
            <Box position="relative" width="100%" borderRadius="9.27px" display="flex" flexDirection="column" gap="24px">
                <Box>
                    <Image src={`${IMAGE_BUCKET_URL}/Container-3.png`} alt="image" width="100%" height="auto" />
                </Box>
                <Box position="relative" width="100%" flex="1" display="flex" alignItems="flex-end" rounded="9.27px" overflow="hidden">
                    <Image src={`${IMAGE_BUCKET_URL}/snagging-image-2-1.png`} alt="background image" position="absolute" top="0" left="0" width="100%" height="100%" objectFit="cover" />
                    <MotionBox whileInView={{ y: "0" }} initial={{ y: "100%" }} transition={{ duration: 0.3, ease: "easeInOut", delay: 0.2 }} position="relative" width="100%" p="12px 6px">
                        <Image src={`${IMAGE_BUCKET_URL}/Container.png`} alt="notification image" width="100%" height="auto" />
                    </MotionBox>
                </Box>
            </Box>
            <Text fontSize="24px" fontWeight="800" lineHeight="100%">Get pre-qualified for Rental Loan</Text>
            <Text fontSize="16px" fontWeight="400" lineHeight="140%">Explore listings geographically with Google Map integration</Text>
            <Center width="fit-content" height="48px" rounded="full" bg="Green.2" color="White" px="24px">
                <Text fontSize="16px" fontWeight="600" lineHeight="150%">Get Pre-qualified</Text>
            </Center>
        </VStack>
        </>
    )
}