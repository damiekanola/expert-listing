import { PropertyMoreType } from "@/utils/types/property";
import { Box, Center, Flex, HStack, Icon, Text, VStack } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { BsCircle } from "react-icons/bs";
import { FaStar } from "react-icons/fa6";
import { PhoneCallIcon, WhatsappIcon } from "../assets/property";
import { ExpertListingIcon } from "../assets";


const MotionBox = motion.create(Box);

export default function MobileDeveloperDetails({ property }: { property?: PropertyMoreType }) {
    const [isDisplayingFullDetails, setIsDisplayingFullDetails] = useState(false);

    const displayFullDetails = () => {
        setIsDisplayingFullDetails(true);
    };
    const hideFullDetails = () => {
        setIsDisplayingFullDetails(false);
    };

    if (!property) return;

    return (
        <VStack 
            display={{ md: "none", base: "flex" }}
            justifyContent="flex-end"
            alignItems="flex-end" 
            gap="16px" 
            p="24px" 
            position={isDisplayingFullDetails ? "fixed" : "sticky"} 
            height={isDisplayingFullDetails ? "100dvh" : "auto"} 
            width="100%"
            bottom="0"
            left="0"
            zIndex={isDisplayingFullDetails ? 4 : 0}
        >
            <Box 
                as="button" 
                opacity={isDisplayingFullDetails ? 1 : 0} pointerEvents={isDisplayingFullDetails ? "auto" : "none"} 
                onClick={hideFullDetails} 
                transition="0.3s" 
                bg="rgba(0, 0, 0, 0.2)"
                width="100%"
                height="100%" 
                position="absolute"
                top="0"
                left="0"
            />
            <AnimatePresence>
                {
                    isDisplayingFullDetails ? 
                        <MotionBox width="100%" position="relative">
                            <VStack width="100%" p="16px" bg="background.2" borderRadius="16px" gap="12px">
                                <HStack width="100%" gap="12px">
                                    <Flex align="center" justify="center" width="50px" height="50px" rounded="full" bg={property?.developer_image ? "" : "brand_color"}>
                                        {
                                            property?.developer_image ?
                                                <Image
                                                    src={property.developer_image} 
                                                    alt={property?.published_by || "Direct developer logo"} 
                                                    width={50} 
                                                    height={50} 
                                                    style={{
                                                        objectFit: "cover",
                                                        width: "50px",
                                                        height: "50px",
                                                        borderRadius: "50%"
                                                    }}
                                                /> :
                                                <ExpertListingIcon boxSize={"24px"} baseColor="Green.2" />
                                        }
                                    </Flex>
                                    <VStack width="100%" gap="8px">
                                        <HStack width="100%" justifyContent="flex-start" gap="6px">
                                            <Text as="a" href={property?.developer_website ? property.developer_website : `#`} target="_blank" fontSize="16px" fontWeight="500" lineHeight="140%" color="Grey.2">{property?.published_by || "Direct to Developer"}</Text>
                                            <Icon as={BsCircle} size={6} width="6px" color="Grey.2" />
                                            <Text as="a" href={property?.developer_website ? property.developer_website : `#`} target="_blank" fontSize="16px" fontWeight="500" lineHeight="140%" color="Grey.2">{property?.published_by ? "10 Years Experience" : "Developer"}</Text>
                                        </HStack>
                                        <HStack width="100%" justifyContent="flex-start" gap="9px">
                                            <Text mt="2px" fontWeight="400" fontSize="13px" lineHeight="100%" color="Grey.20">5.0</Text>
                                            <HStack gap="2px">
                                            {[1, 2, 3, 4, 5].map((item) => <Icon key={item} as={FaStar} size={16} boxSize="16px" color="Green.2" />)}
                                            </HStack>
                                            <Text fontWeight="400" fontSize="13px" lineHeight="100%" color="Grey.20" textDecoration="underline">(9,310 reviews)</Text>
                                        </HStack>
                                    </VStack>
                                </HStack>
                                <HStack gap={`8px`} width="100%">
                                    <Center
                                        as={`a`}
                                        href={`tel:${property.contact_person_phone_number || property?.contact_whatsapp_number}`}
                                        target="_blank"
                                        rel="norefferer noopener"
                                        flex="1"
                                        height="47px"
                                        rounded="full"
                                        border="1px solid"
                                        borderColor="border_color.1"
                                        cursor="pointer"
                                    >
                                        <PhoneCallIcon boxSize="24px" baseColor="Green.2" />
                                    </Center>
                                    <Center
                                        as={`a`}
                                        href={`https://wa.me/${property?.contact_whatsapp_number || property?.contact_person_phone_number}`}
                                        target="_blank"
                                        rel="norefferer noopener"
                                        flex="1"
                                        height="47px"
                                        rounded="full"
                                        border="1px solid"
                                        borderColor="border_color.1"
                                        cursor="pointer"
                                    >
                                        <WhatsappIcon boxSize="24px" baseColor="Green.2" />
                                    </Center>
                                </HStack> :
                            </VStack>
                        </MotionBox> :
                        null
                }
            </AnimatePresence>
            <Center position="relative" onClick={isDisplayingFullDetails ? hideFullDetails : displayFullDetails} as="button" p="4px" border="1px solid" borderColor="border_color.1" bg="background.2" rounded="full">
                <Flex align="center" justify="center" width="60px" height="60px" rounded="full" bg={property?.developer_image ? "" : "brand_color"}>
                    {
                        property?.developer_image ?
                            <Image 
                                src={property?.developer_image} 
                                alt={property?.published_by || "Direct developer logo"} 
                                width={60} 
                                height={60} 
                                objectFit="cover" 
                                style={{ objectFit: "cover", borderRadius: "50%", width: "60px", height: "60px" }} 
                            /> :
                            <ExpertListingIcon boxSize="28px" baseColor="Green.2" />
                    }
                </Flex>
            </Center>
        </VStack>
    );  
};