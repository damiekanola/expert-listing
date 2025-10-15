import { Box, Button, Heading, HStack, List, ListItem, Modal, ModalBody, ModalContent, ModalHeader, ModalOverlay, Text, VStack } from "@chakra-ui/react";
import Image from "next/image";
import { LocationIcon } from "../assets/home/filter";
import { ClockIcon } from "../assets";
import { FaCircle } from "react-icons/fa";
import { changeDateFormat, dateOrTimeLeft } from "@/utils/formatting/date";
import { Header } from "../auth/EditUser";


const SNAGS = [
    {
        timestamp: "9/5/2025, 10:00:00 AM",
        propertyName: "2 Bedroom Apartment",
        timeLeft: (new Date(Date.now() + (1000 * 60 * 60 * 24 * 13))).toISOString(),
        location: "23 Palm Grove Dr, Victoria Island",
        packageType: "Premium"
    },
    {
        timestamp: "7/10/2025, 10:00:00 AM",
        propertyName: "4 Bedroom Apartment",
        timeLeft: (new Date(Date.now() + (1000 * 60 * 60 * 24 * 13))).toISOString(),
        location: "23 Palm Grove Dr, Victoria Island",
        packageType: "Premium"
    },
    {
        timestamp: "7/10/2025, 10:00:00 AM",
        propertyName: "3 Bedroom Apartment",
        timeLeft: (new Date(Date.now() + (1000 * 60 * 60 * 24 * 13))).toISOString(),
        location: "23 Palm Grove Dr, Victoria Island",
        packageType: "Basic"
    },
    {
        timestamp: "9/5/2025, 10:00:00 AM",
        propertyName: "2 Bedroom Apartment",
        timeLeft: (new Date(Date.now() + (1000 * 60 * 60 * 24 * 2))).toISOString(),
        location: "23 Palm Grove Dr, Victoria Island",
        packageType: "Standard"
    },
];

export default function Snagging({ isOpen, onClose }: { isOpen: boolean; onClose: () => void; }) {

    return (
        <Modal isCentered isOpen={isOpen} onClose={onClose}>
            <ModalOverlay bg="rgba(0, 0, 0, 0.4)" />
            <ModalContent 
                p="0" 
                m="0" 
                width="100%" 
                bg="background.2" 
                rounded="21.56px" 
                maxWidth={{ md: "600px", base: "none" }} 
                minHeight={{ md: "575px", base: "100dvh" }} 
                border={{ md: "1px solid" }} 
                borderColor={{ md: "border_color.1" }}
            >
                <ModalHeader display={{ md: "block", base: "none" }} width="100%" p="22px 24px" m="0" borderBottom="1px solid" borderBottomColor="border_color.1">
                    <Heading fontSize="17.07px" fontWeight="600" lineHeight="100%" letterSpacing="0" color="text.1">Snagging</Heading>
                </ModalHeader>
                <Box display={{ md: "none", base: "block" }} width="100%">
                    <Header title="Snagging" closeModal={onClose} />
                </Box>
                <ModalBody width="100%" p="0" pt="16px" m="0">
                    <List width="100%">
                        {
                            SNAGS.map(({ timestamp, propertyName, timeLeft, location, packageType }, index) => (
                                <ListItem key={index} width="100%" borderBottom="1px solid" borderBottomColor="border_color.1" _last={{ borderBottomColor: "transparent" }}>
                                    <Button variant="unstyled" textAlign="left" whiteSpace="wrap" wordBreak="break-word" maxHeight="none" height="auto" width="100%" rounded="none" p="24px" display="flex" gap="24px" alignItems="stretch" _hover={{ bg: "background.1" }}>
                                        <VStack align="center" justify="center" textAlign="center" gap="0" width="72px" height="72px" rounded="16px" bg="#105B48" color="White" overflow="hidden" position="relative">
                                            <Image fill src="/images/snagging/snagging-item-bg.png" alt="Snagging background" style={{ objectFit: "cover" }} />
                                            <Text position="relative" fontSize="11px" fontWeight="500" lineHeight="100%" letterSpacing="3%">Snagging</Text>
                                            <Text position="relative" fontSize="16px" fontWeight="600" lineHeight="19.2px" letterSpacing="1%">{changeDateFormat(timestamp, "monthandday")}</Text>
                                        </VStack>
                                        <VStack flex="1" gap="10px" justify="space-between" align="flex-start">
                                            <HStack width="100%" gap="16px" align="flex-start" justify="space-between">
                                                <Text fontSize="16px" fontWeight="600" lineHeight="120%" letterSpacing="1%">{propertyName}</Text>
                                                <Text fontSize="13px" fontWeight="500" lineHeight="130%" letterSpacing="2%" color="Grey.20">{dateOrTimeLeft(timeLeft)}</Text>
                                            </HStack>
                                            <VStack width="100%" gap="8px">
                                                <HStack width="100%" align="flex-start" justify="flex-start" gap="8px" color="Green.1">
                                                    <LocationIcon boxSize="18px" baseColor="Green.1" />
                                                    <Text fontSize="13px" fontWeight="500" lineHeight="18px" letterSpacing="2%">{location}</Text>
                                                </HStack>
                                                <HStack width="100%" align="center" justify="flex-start" gap="8px" color="Grey.2" flexWrap="wrap" whiteSpace="nowrap">
                                                    <ClockIcon boxSize="18px" baseColor="Grey.2" />
                                                    <Text fontSize="13px" fontWeight="500" lineHeight="18px" letterSpacing="2%">{((new Date(timestamp)).getHours() < 10 ? '0' : '') + (new Date(timestamp).toLocaleTimeString().replace(/:\d\d /, ' '))}</Text>
                                                    <FaCircle size={6} />
                                                    <Text fontSize="13px" fontWeight="500" lineHeight="18px" letterSpacing="2%">{packageType} Package</Text>
                                                </HStack>
                                            </VStack>
                                        </VStack>
                                    </Button>
                                </ListItem>
                            ))
                        }
                    </List>
                </ModalBody>
            </ModalContent>
        </Modal>
    )
};