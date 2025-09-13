import { Box, Center, Heading, Text, VStack } from "@chakra-ui/react";
import { SecondAnimatedImage, ThirdAnimatedImage } from "./WhyExpertListing";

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
        <VStack width="100%" alignItems="flex-start" gap="24px" p="64px 15px 48px" bg="#E4E4E7" display={{ xl: "none", base: "flex" }}>
            <SecondAnimatedImage />
            <Text fontSize="24px" fontWeight="800" lineHeight="100%">Get pre-qualified for Rental Loan</Text>
            <Text fontSize="16px" fontWeight="400" lineHeight="140%">Explore listings geographically with Google Map integration</Text>
            <Center width="fit-content" height="48px" rounded="full" bg="Green.2" color="White" px="24px">
                <Text fontSize="16px" fontWeight="600" lineHeight="150%">Get Pre-qualified</Text>
            </Center>
        </VStack>
        </>
    )
}