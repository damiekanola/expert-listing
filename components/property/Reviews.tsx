import { Box, Center, Flex, Heading, HStack, Icon, Image, Stack, Text, VStack } from "@chakra-ui/react";
import { FaStar } from "react-icons/fa6";
import { FiMoreHorizontal } from "react-icons/fi";
import { LiaAngleDownSolid } from "react-icons/lia";



export function Reviews() {

    return (
        <Box width="100%" border={{ md: "1px solid", base: "0 1px 0 1px solid" }} borderColor={{ md: "border_color.1", base: "border_color.1" }} bg={{ md: "background.2", base: "transparent" }} rounded={{ md: "16px", base: "0" }}>
            <Flex flexWrap="wrap" p="24px" justifyContent="space-between" alignItems="center" gap="24px">
                <Heading fontSize="28px" fontWeight="600" color="#1E1E1E">Reviews</Heading>
                <HStack flexWrap="wrap" gap="10px">
                    <Center px={{ md: "24px", base: "20px" }} role="button" whiteSpace="nowrap" height="43px" border="1px solid" borderColor="brand_color" bg="brand_color" color="text.1" rounded="full">
                        <Text fontSize="16px" fontWeight="600" lineHeight="100%" whiteSpace="nowrap">Write a review</Text>
                    </Center>
                    <Center px={{ md: "24px", base: "20px" }} role="button" whiteSpace="nowrap" height="43px" border="1px solid" borderColor="border_color.1" bg="transparent" color="Grey.3" rounded="full">
                        <Text display={{ md: "inline-block", base: "none" }} fontSize="16px" fontWeight="600" lineHeight="100%" whiteSpace="nowrap">See  all reviews (9,210)</Text>
                        <Text display={{ md: "none", base: "inline-block" }} fontSize="16px" fontWeight="600" lineHeight="100%" whiteSpace="nowrap">See  all (9,210)</Text>
                    </Center>
                </HStack>
            </Flex>
            <Stack direction={{ md: "row", base: "column" }} p="24px" gap={{ md: "0", base: "24px" }} borderY="1px solid" borderColor="border_color.1">
                <VStack width="100%" maxWidth={{ md: "290px", base: "auto" }} justifyContent="center" gap="8px" px={{ lg: "44px", base: "0" }} pb={{ md: "0", base: "40px" }} borderRight={{ md: "1px solid", base: "none" }} borderBottom={{ md: "none", base: "1px solid" }} border={{ md: "0 1px 0 0 solid", base: "0 0 1px 0 solid" }} borderColor={{ md: "border_color.1", base: "border_color.1" }}>
                    <Text fontSize="64px" fontWeight="800" lineHeight="100%">4.9</Text>
                    <Text color="text.1" fontSize="16px" fontWeight="500">Excellent</Text>
                    <HStack mt="8px" gap="9px">
                        <HStack gap="2px">
                            {[1, 2, 3, 4, 5].map((item) => (<Icon key={item} as={FaStar} boxSize="16px" color="Green.2" />))}
                        </HStack>
                        <Text fontSize="16px" color="Grey.20" fontWeight="400" lineHeight="100%">(9,210) reviews</Text>
                    </HStack>
                </VStack>
                <VStack width="100%" justifyContent="center" alignItems="flex-start" gap="12px" pl={{ md: "44px", base: "0" }}>
                    {
                        [
                            {title: "Location", progress: 90, value: "5,200"},
                            {title: "Property Condition", progress: 90, value: "1,920"},
                            {title: "Value for Money", progress: 90, value: "90"},
                            {title: "Seller's Quality", progress: 90, value: "25"},
                        ].map(({ title, progress, value }) => (
                            <HStack key={title} gap="8px" width="100%">
                                <Text width="260px" color="Grey.20" fontSize="16px" fontWeight="500">{title}</Text>
                                <Box
                                    bg="background.1"
                                    width="100%"
                                    height="8px"
                                    rounded="full"
                                >
                                    <Box height="100%" rounded="full" width={`${progress}%`} bg="Green.2" />
                                </Box>
                                <Text width="72px" color="Grey.20" fontSize="16px" fontWeight="500">{value}</Text>
                            </HStack>
                        ))
                    }
                </VStack>
            </Stack>
            <VStack padding={{ lg: "24px 48px 16px", base: "24px" }} gap="16px" width="100%" alignItems="flex-start">
                <HStack width="100%" justifyContent="space-between" alignItems="center" gap="24px">
                    <HStack gap="12px">
                        <Image src="/images/listings/review-profile-pic.jpg" alt="Profile picture" width="42px" height="42px" rounded="full" objectFit="cover" />
                        <VStack alignItems="flex-start" gap="2px">
                            <Text fontSize="20px" fontWeight="500" color="text.1" lineHeight="100%">Grace Akindele</Text>
                            <Text fontSize="13px" fontWeight="500" color="Grey.20" lineHeight="100%">1 Contribution</Text>
                        </VStack>
                    </HStack>
                    <Center role="button" width="32px" height="32px" rounded="full" _hover={{ bg: "background.2 " }}>
                        <Icon as={FiMoreHorizontal} size={24} boxSize="24px" />
                    </Center>
                </HStack>
                <HStack justifyContent="flex-start" gap="2px">
                    {[1, 2, 3, 4, 5].map((item) => (<Icon key={item} as={FaStar} boxSize="16px" size={16} color="Green.2" />))}
                </HStack>
                <Text fontSize="16px" fontWeight="500" color="text.1">Great Experience, 10/10 Apartment</Text>
                <Text fontSize="16px" lineHeight="20px" fontWeight="400" color="Grey.20">
                    <Text as="span">{`I recently inspected this apartment and it was truly impressive! As soon as my daughters and I arrived, we were captivated. They exclaimed, "It feels like we stepped into a fairytale, this can't be real!" The apartment was tastefully decorated and had all the amenities we could need. I would...`}</Text>
                    <Center width="fit-content" gap="4px" role="button" display="flex" alignItems="center" height="20px" color="Green.2">
                        <Text fontSize="16px" fontWeight="500">Read more</Text>
                        <Icon as={LiaAngleDownSolid} size={20} boxSize="20px" />
                    </Center>
                </Text>
                <Text mt="8px" fontSize="13px" fontWeight="500" color="text.1" lineHeight="100%">Date Visited: August 2025</Text>
            </VStack>
            <Box width="100%" px={{ lg: "48px", md: "24px", base: "0" }} borderBottom="1px solid" borderColor="border_color.1">
                <Text mx={{ md: "0", base: "24px" }} py="16px" borderTop="1px solid" borderColor="border_color.1" fontSize="13px" fontWeight="500" color="Grey.2">{`This review reflects the personal opinion of the individual user and does not represent the views of Expert Listing or its partners. All reviews are subject to checks under our industry-leading trust and safety standards.`}</Text>
            </Box>
            <HStack width="100%" padding={{ md: "16px 48px", base: "16px 24px" }} gap="8px" justifyContent="flex-start" alignItems="flex-start" borderBottom="1px solid" borderColor="border_color.1">
                <Image src="/images/listings/review-profile-pic-2.jpg" alt="Review admin profile pic" width="50px" height="50px" rounded="full" objectFit="cover" />
                <VStack flex="1" alignItems="flex-start" gap="0">
                    <Center justifyContent="flex-start" height="50px">
                        <Text fontSize="16px" fontWeight="500" lineHeight="100%" color="Grey.20">responded yesterday</Text>
                    </Center>
                    <Text width="100%" fontSize="16px" fontWeight="400" lineHeight="20px" color="Grey.20">{`I recently inspected this apartment and it was truly impressive! As soon as my daughters and I arrived, we were captivated. They exclaimed, "It feels like we stepped into a fairytale, this can't be real!" The apartment was tastefully decorated and had all the amenities we could need. I would..`}</Text>
                </VStack>
            </HStack>
            <Box width="100%" padding={{ lg: "16px 48px 24px", base: "16px 24px" }}>
                <Text fontSize="13px" fontWeight="500" lineHeight="20px" color="Grey.2" >The views expressed in this response are solely those of the management representative and do not reflect the official position of Expert Listing</Text>
            </Box>
        </Box>
    )
}