import { formatToCurrency } from "@/utils/formatting/amount";
import { PropertyMoreType } from "@/utils/types/property";
import { Box, Button, Center, ChakraProps, Flex, Grid, GridItem, Heading, HStack, Icon, Modal, ModalContent, ModalOverlay, Stack, Text, useDisclosure, VStack } from "@chakra-ui/react";
import { FaAngleRight, FaCircle, FaPhone, FaStar } from "react-icons/fa6";
import MyMap from "../map/map2";
import { useEffect, useMemo, useRef, useState } from "react";
import { LiaAngleDownSolid } from "react-icons/lia";
import ListingAmenities from "./ListingAmenities";
import { AvailableUnits } from "./AvailableUnits";
import { IMAGE_BUCKET_URL } from "@/utils/data";
import { Reviews } from "./Reviews";
import Image from "next/image";
import { PhoneCallIcon, WhatsappIcon } from "../assets/property";
import { ArticleIcon, BuildingsIcon, ClockIcon, ExpertListingIcon, HammerIcon, LandIcon } from "../assets";
import { formatListingCreatedAtDate } from "@/utils/formatting/date";
import { motion } from "framer-motion";
import { ModifiedProperty } from "@/constants/waitinglistproperties";


export default function PropertyDetails({ property, hideReview }: { property?: PropertyMoreType; hideReview?: boolean; }) {
    const [isShowingMapModal, setIsShowingMapModal] = useState(false);

    const displayMapModal = () => {
        setIsShowingMapModal(true);
    };
    const hideMapModal = () => {
        setIsShowingMapModal(false);
    };

    const navigateToMapURL = () => {
        window.open(`https://google.com/maps/search/?api=1&query=${property?.latitude},${property?.longitude}`, '_blank');
    }

    return (
        <>
        <Flex width="100%" direction={{ lg: "row", base: "column-reverse" }} gap={{ md: "24px", base: "0" }} mt={{ md: "32px", base: "0" }} align={{ lg: "flex-start", base: "stretch" }}>
            <Stack flex="1">
                <PriceAndNumbers property={property} display={{ lg: "flex", base: "none "}} />
                {
                    property?.longitude && property?.latitude ?
                        <VStack display={{ md: "none", base: "flex" }} width="100%" alignItems="flex-start" gap="16px" p={{ sm: "24px", base: hideReview ? "24px 16px" : "24px" }} borderTop="1px solid" borderColor="border_color.1">
                            <Heading fontSize="20px" fontWeight="500" lineHeight="130%" color="text.1">Visit the property</Heading>
                            <Stack width="100%" rounded="16px" border="1px solid" overflow="hidden" bg="background.2" borderColor="border_color.1">
                                <MyMap 
                                    zoom={15}
                                    width="100%" 
                                    roundedTop="16px" 
                                    roundedBottom="0" 
                                    height="134px" 
                                    properties={[property]}
                                    isShowingJustMarker
                                />
                                <VStack alignItems="flex-start" width="100%" gap="8px" p="16px" pt="12px">
                                    <Text color="#191E3B" fontWeight={`500`} fontSize={{ md: "15px", base: "14px" }} lineHeight="18px" letterSpacing={`0%`}>
                                        {property.address}
                                    </Text>
                                    <Button variant="unstyled" color="#1668E3" onClick={hideReview ? navigateToMapURL : displayMapModal} display="flex" alignItems="center" justifyContent="center">
                                        <Text fontSize="14px" lineHeight="18px" fontWeight="500">View in a map</Text>
                                        <Center width="18px" height="18px">
                                            <FaAngleRight size={10} />
                                        </Center>
                                    </Button>
                                </VStack>
                            </Stack>
                        </VStack> :
                        null
                }
                <PropertyInfo property={property} hideReview={hideReview} />
                {
                    Boolean(property?.units?.length) && Number(property?.units?.length) > 1 ?
                        <AvailableUnits properties={property?.units?.map((item) => ({ ...item, address: property.address, single_unit: true, created_at: item.created_at || property?.created_at }))} /> :
                        null
                }
                {!hideReview ? <SnaggingCard property={property} /> : null}
                {!hideReview ? <Reviews /> : null}
            </Stack>

            <Stack id="property-owner-and-map" display={{ md: "flex", base: "none" }} flex="2" maxWidth={{ lg: "522px", base: "auto" }} position={{ lg: "sticky", base: "relative" }} top={{ lg: "100px", base: "0" }} gap="24px">
                <Flex
                    padding={{sm: `24px`, base: hideReview ? "24px 16px" : "24px" }}
                    gap={`20px`}
                    borderRadius={`24px`}
                    border={`1px solid`}
                    borderColor={`border_color.1`}
                    bg="background.2"
                    cursor={`pointer`}
                >
                <HStack flex="1" gap={`8px`} w={`100%`}>
                    <Center
                        boxSize="60px"
                        minW="60px"
                        borderRadius={`50%`}
                        position={`relative`}
                        overflow={`hidden`}
                        border={`1px solid`}
                        as={`a`}
                        borderColor={!property?.published_by ? 'brand_color' : `border_color.1`}
                        bg={!property?.developer_image ? 'brand_color' : ''}
                        href={property?.developer_website ? property.developer_website : ``}
                        target="_blank"
                        rel="norefferer noopener"
                    >
                        {
                            property?.developer_image ?
                                <Image
                                src={property?.developer_image}
                                alt={property?.published_by || "Direct developer logo"}
                                width={60}
                                height={60}
                                style={{
                                    objectFit: "cover", 
                                    width: "60px",
                                    height: "60px"
                                }}
                            /> :
                            <ExpertListingIcon boxSize='28px' baseColor="Green.1" />
                        }
                    </Center>
                    <Stack flex="1" lineHeight={`100%`} gap={`12px`}>
                        <HStack width="100%" justifyContent="flex-start" gap="6px" divider={<Icon as={FaCircle} size={6} boxSize="6px" color="Grey.20" />}>
                            <Text
                                as={`a`}
                                href={property?.developer_website ? property.developer_website : `#`}
                                target="_blank"
                                rel="norefferer noopener"
                                fontWeight={`500`}
                                fontSize={`16px`}
                                letterSpacing={`0%`}
                                color="#1E1E1E"
                            >
                                {property?.published_by ? property.published_by : property?.transaction_type === "sale" ? "Direct to developer" : "Direct to Principal"}
                            </Text>
                            {
                                property?.published_by && property?.developer_image && property?.developer_website ?
                                    <Text lineHeight="100%" fontSize="16px" fontWeight="500" color="Grey.2">Developer</Text> :
                                    null
                            }
                        </HStack>
                        {
                            Boolean(property?.published_by) && property?.developer_image && property?.developer_website ?
                            <HStack justifyContent="flex-start">
                                <Text mt="2px" fontWeight="400" fontSize="14px" lineHeight="100%" color="Grey.20">5.0</Text>
                                <HStack gap="2px">
                                {[1, 2, 3, 4, 5].map((item) => <Icon key={item} as={FaStar} size={16} boxSize="16px" color="Green.1" />)}
                                </HStack>
                                <Text fontWeight="400" fontSize="14px" lineHeight="100%" color="Grey.20" textDecoration="underline">(9,310 reviews)</Text>
                            </HStack> :
                            null
                        }
                    </Stack>
                </HStack>
                {
                    property?.contact_person_phone_number ?
                        <HStack gap={`8px`}>
                            <Center
                                as={`a`}
                                href={`tel:${property.contact_person_phone_number}`}
                                target="_blank"
                                rel="norefferer noopener"
                                boxSize={`52px`}
                                minW={`52px`}
                                borderRadius={`50%`}
                                border={`1px solid`}
                                borderColor={`border_color.1`}
                                cursor={`pointer`}
                            >
                                <PhoneCallIcon baseColor="Green.1" />
                            </Center>
                            <Center
                                as={`a`}
                                href={property.contact_whatsapp_number ? `https://wa.me/${property.contact_whatsapp_number}` : `https://wa.me/${property.contact_person_phone_number}`}
                                target="_blank"
                                rel="norefferer noopener"
                                boxSize={`52px`}
                                minW={`52px`}
                                borderRadius={`50%`}
                                border={`1px solid`}
                                borderColor={`border_color.1`}
                                cursor={`pointer`}
                            >
                                <WhatsappIcon baseColor="Green.1" />
                            </Center>
                        </HStack> :
                        null
                            
                }
                </Flex>
                {
                    property?.longitude && property?.latitude ? (
                        <Stack width="100%" rounded="16px" border="1px solid" bg="background.2" borderColor="border_color.1">
                            <MyMap 
                                zoom={15}
                                width="100%" 
                                roundedTop="16px" 
                                roundedBottom="0" 
                                height="224px" 
                                properties={[property]}
                                isShowingJustMarker
                            />
                            <VStack alignItems="flex-start" width="100%" gap="8px" p="16px" pt="12px">
                                <Text color="#191E3B" fontWeight={`500`} fontSize={`15px`} lineHeight="18px" letterSpacing={`0%`}>
                                    {property.address}
                                </Text>
                                <Button variant="unstyled" color="#1668E3" display="flex" alignItems="center" justifyContent="center" onClick={hideReview ? navigateToMapURL : displayMapModal}>
                                    <Text fontSize="14px" lineHeight="18px" fontWeight="500">View in a map</Text>
                                    <Center width="18px" height="18px">
                                        <FaAngleRight size={10} />
                                    </Center>
                                </Button>
                            </VStack>
                        </Stack>
                        ) : null
                    }
            </Stack>
            <PriceAndNumbers property={property} hideReview={hideReview} display={{ lg: "none", base: "flex "}} />
        </Flex>
        <ExpandedMap property={property} isShowingMapModal={isShowingMapModal} hideMapModal={hideMapModal} />
        </>
    )
};

interface DetailsProps extends ChakraProps {
    property?: PropertyMoreType,
    hideReview?: boolean;
};

function PropertyInfo({ property, hideReview }: DetailsProps) {
    const [isReadingMore, setIsReadingMore] = useState(false);

    const informations = [
        {Icon: BuildingsIcon, title: "Property Type", value: property?.property_type?.replace(/[^a-z]/ig, ' ')},
        {Icon: HammerIcon, title: "Year Built", value: property?.construction_end_year},
        {Icon: LandIcon, title: "Size", value: `${property?.size}${!/[a-z]/i.test(String(property?.size)) ? ' Sqm' : ''}`},
        {Icon: ClockIcon, title: "on Expert Listing", value: formatListingCreatedAtDate(property?.created_at)},
        {Icon: ArticleIcon, title: "Title", value: (property as ModifiedProperty)?.governor_consent},
        {Icon: ArticleIcon, title: "Permit", value: (property as ModifiedProperty)?.plan_approval}
    ]

    return (
        <Stack 
            mb={hideReview ? "0" : { md: "40px", base: "0" }}
            mt={{ lg: "24px", base: "0" }}
            p={{ md: "32px", sm: "32px 24px", base: hideReview ? "32px 16px" : "32px 24px" }}
            width="100%" 
            gap="32px" 
            borderX={{ md: "1px solid", base: "0" }}
            borderTop="1px solid"
            borderBottom={{ md: "1px", base: !hideReview ? "1px solid" : "0" }}
            borderColor={{ md: "border_color.1", base: "border_color.1" }}
            bg={{ md: "background.2", base: "transparent" }}
            rounded={{ md: "16px", base: "0" }}
        >
            <VStack width="100%" alignItems="stretch" gap="24px">
                <HStack justifyContent="flex-start" pb={{ md: "24px", base: "0" }} borderBottom={{ md: "1px solid", base: "none" }} borderColor={{ md: "border_color.1", base: "transparent" }}>
                    <Heading width="100%" fontSize={{ md: "28px", base: "20px" }} fontWeight="700" lineHeight="100%" color="Grey.2">About</Heading>
                </HStack>
                <VStack alignItems="flex-start" gap="16px" width="100%">
                    <Text width="100%" fontSize="16px" fontWeight="400" color="Grey.20" letterSpacing="2%">{property?.description?.substring(0, isReadingMore ? undefined : 200)}{!isReadingMore && Number(property?.description?.length) > 200 ? "..." : ""}</Text>
                    {
                        Number(property?.description?.length) > 200 ?
                        <Button onClick={() => setIsReadingMore(!isReadingMore)} variant="unstyled" display="flex" alignItems="center" justifyContent="center" gap="4px" width="fit-content" height="fit-content" color="Green.1">
                            <Text fontSize="16px" fontWeight="600">Read {isReadingMore ? 'Less' : 'More'}</Text>
                            <Center width="20px" height="20px" transform={`rotate(${isReadingMore ? '180deg' : '0deg'})`}>
                                <LiaAngleDownSolid size={14} width="14px" />
                            </Center>
                        </Button> :
                        null
                    }
                </VStack>
            </VStack>
            <Grid gridTemplateColumns="repeat(2, 1fr)" rowGap="16px" columnGap="8px">
                {
                    informations.map(({ Icon, title, value }) => (
                        value ? 
                        <GridItem key={title} colSpan={{ md: 1, base: title === "Title" || title === "Permit" ? 2 : 1 }} display="flex" alignItems="flex-start" justifyContent="flex-start" gap="12px" minHeight="62px" padding="6px 12px">
                            <Center width="24px" height="24px" minWidth="24px">
                                <Icon baseColor="Green.1" boxSize="24px" width="24px" />
                            </Center>
                            <Stack alignItems="flex-start" gap="8px">
                                <Text color="#2A2A33" fontSize={{ md: "23px", base: "16px" }} lineHeight="100%" fontWeight="500" textTransform={title == "Title" || title == "Permit" ? undefined : "capitalize"}>{value}</Text>
                                <Text color="Grey.20" fontSize="13px" fontWeight="400" lineHeight="150%" letterSpacing="2%">{title}</Text>
                            </Stack>
                        </GridItem> :
                        null
                    ))
                }
            </Grid>
            <VStack width="100%" gap="24px" alignItems="flex-start" pt="32px" borderTop="1px solid" borderColor="border_color.1">
                <Heading fontSize="19px" lineHeight="100%" fontWeight="700" color="Grey.2">{`What's Special?`}</Heading>
                <ListingAmenities amenities={property?.amenities} hideAvailableText={hideReview} />
            </VStack>
            {
                !hideReview ?
                    <Box width="100%" pt="24px" borderTop="1px solid" borderColor="border_color.1">
                        <Text fontSize="16px" lineHeight="24px" color="Grey.20" fontWeight="500">Want to make this listing better? <Text as="span" color="Green.1" textDecoration="underline">Click here</Text> to suggest an edit. If it&apos;s yours, <Text as="span" color="Green.1" textDecoration="underline">claim it now</Text>.</Text>
                    </Box> :
                    null
            }
        </Stack>
    )
};

const MotionText = motion.create(Text);

function SnaggingCard({ property }: DetailsProps) {
    const title = "Your future home deserves a second opinion.";
    const interval = useRef<NodeJS.Timeout>(null as unknown as NodeJS.Timeout);
    const [textLength, setTextLength] = useState(1);
    const text = useMemo(() => title.slice(0, textLength), [textLength]);

    const [isDisplayingBottomText, setIsDisplayingBottomText] = useState(false);

    const startInterval = () => {
        interval.current = setInterval(() => { 
            setTextLength((prev) => {
                const nextLength = prev + 1;
                if (nextLength > title.length) {
                    setIsDisplayingBottomText(true);
                    stopInterval();
                    return prev;
                };
                return nextLength;
            });
        }, 50);
    };
    const stopInterval = () => {
        clearInterval(interval.current);
    };

    return (
        <Box width="100%" padding={{ md: "0", base: "40px 24px" }}>
            <Flex 
                direction={{ md: "row", base: "column" }}
                mb={{ md: "40px", base: "0" }}
                width="100%" 
                position="relative" 
                minHeight="180px" 
                justifyContent="flex-start" 
                alignItems="stretch" 
                gap="24px"
                rounded="16px" 
                overflow="hidden"
                bg="Green.1" 
                color="White"
            >
                <Box display={{ md: "block", base: "none" }} position="absolute" top="0" left="0" width="100%" height="100%">
                    <Image width={80} height={80} src="/images/snagging/bg1.png" alt="Snagging backdrop"  style={{ position: "absolute", top: "0", right: "0", width: "20px", height: "60px" }} />
                    <Image width={80} height={80} src="/images/snagging/bg2.png" alt="Snagging backdrop 2"  style={{ position: "absolute", bottom: "0", right: "0", width: "44px", height: "64px" }} />
                </Box>
                <Box display={{ md: "none", base: "block" }} position="absolute" top="0" left="0" width="100%" height="100%">
                    <Image width={80} height={80} src="/images/snagging/bg3.png" alt="Snagging backdrop 3"  style={{ position: "absolute", bottom: "0", right: "0", width: "auto", height: "auto" }} />
                    <Image width={80} height={80} src="/images/snagging/bg4.png" alt="Snagging backdrop 4"  style={{ position: "absolute", bottom: "0", left: "0", width: "auto", height: "auto" }} />
                </Box>
                <Box position="relative" flex="1" maxWidth={{ md: "268px", base: "auto" }} minHeight={{ lg: "180px", md: "205px", base: "190px" }}>
                    <Image src={property?.photos[0] || `${IMAGE_BUCKET_URL}/home.webp`} alt="Snagging listing image" fill objectFit='cover' />
                </Box>
                <VStack position="relative" flex="1" alignItems="flex-start" justifyContent="space-between" gap="32px" padding={{ md: "24px", base: "24px 20px" }}>
                    <VStack alignItems="flex-start" gap="10px">
                        <MotionText onViewportEnter={startInterval} fontSize="20px" fontWeight="700" lineHeight="130%">
                            <Text as="span">{text}</Text>
                            {!isDisplayingBottomText ? <Box display="inline-block" width="1.5px" height="20px" bg="White" transform="translateY(4px)" /> : null}
                        </MotionText>
                        <MotionText animate={{ opacity: isDisplayingBottomText ? 1 : 0, y: isDisplayingBottomText ? '0' : '50%' }} transition={{ duration: 0.3, ease: 'easeInOut' }} maxWidth="48ch" fontSize="16px" fontWeight="400" lineHeight="130%" color="#FAFAFA">Our experts will assess the property so you can buy with confidence.</MotionText>
                    </VStack>
                    <Center width="fit-content" height="36px" opacity={isDisplayingBottomText ? 1 : 0} transition="0.3s">
                        <Text height="36px"fontSize="16px" fontWeight="700" textDecor="underline" display="flex" alignItems="center" justifyContent="center" width="fit-content">Book Now</Text>
                    </Center>
                </VStack>
            </Flex>
        </Box>
    )
};

function PriceAndNumbers({ property, hideReview, ...rest }: DetailsProps) {
    return (
        <VStack alignItems="flex-start" p={{ md: "0", sm: "24px", base: hideReview ? "24px 16px" : "24px" }} gap="14px" {...rest}>
            {
                property?.transaction_type ?
                    <HStack justify="flex-start" gap="8px">
                        <HStack gap="4px" alignItems="center" justifyContent="flex-start">
                            <Center color="Green.1">
                            <FaCircle size={10} width="10px" color="Green.1" />
                            </Center>
                            <Text textTransform={{ md: "uppercase", base: hideReview ? "capitalize" : "uppercase" }} fontSize={{ md: "14px", base: "13px" }} color="#5E5E5E">For {property.transaction_type}</Text>
                        </HStack>
                        <HStack gap="8px" display={{ md: "none", base: hideReview ? "flex" : "none" }} color="Grey.20">
                            <FaCircle size={6} width="6px" />
                            <Text fontSize="13px" lineHeight="150%" letterSpacing="2%">{property?.transaction_type === "sale" ? "Direct to Developer" : "Direct to Principal"}</Text>
                        </HStack>
                    </HStack> :
                    null
            }
            <Text fontWeight="700" fontSize={{ md: "40px", base: "30px" }} lineHeight="100%" letterSpacing="0%" color="#1E1E1E">
                {formatToCurrency({ amount: property?.price })}
            </Text>
            <HStack gap="12px" color="Grey.20" divider={<FaCircle size={6} width="6px" />}>
                {
                    [{ title: "Beds", value: property?.bedrooms || property?.beds }, { title: "Baths", value: property?.bathrooms || property?.beds }, { title: !/[a-z]/.test(String(property?.size)) ? "Sqm" : "'", value: property?.size }].map(({ title, value }, index) => (
                        value ?
                        <Text key={index} color="Grey.2" fontSize={{ md: "16px", base: "13px" }}><Text as="span" fontWeight="600">{value}</Text> {title}</Text> :
                        null
                    ))
                }
            </HStack>
            <HStack display={{ md: "flex", base: "none" }} justify="flex-start" align="center" gap="16px">
                {
                    [
                        {title: formatPhoneNumber(property?.contact_person_country_code, property?.contact_person_phone_number || property?.contact_whatsapp_number), value: `tel:${property?.contact_person_phone_number || property?.contact_whatsapp_number}`, Icon: <FaPhone size={16} width="16px" />, color: "Grey.2" }, 
                        {title: "Chat on WhatsApp", value: `https://wa.me/${property?.contact_whatsapp_number || property?.contact_person_phone_number}`, Icon: <Image src="/images/icons/Whatsapp.svg" alt="Whatsapp icon" width={18} height={18} objectFit="contain" />, color: "Green.1"}
                    ].map(({ title, Icon, value, color }) => (
                        <Center as="a" display="flex" href={value} target="_blank" fontSize={{ md: "16px", base: "13px" }} key={title} gap="4px" color={color}>
                            {Icon}
                            <Text fontSize="16px" fontWeight="600" lineHeight="100%">{title}</Text>
                        </Center>
                    ))
                }
            </HStack>
        </VStack>
    );
};

function formatPhoneNumber(countryCode?: string | null, value?: string | null,) {
    if (!value) return "";
    const numberString = /^0/.test(String(value)) ? String(value) : `0${value}`;
    const result = `+${countryCode || "234"} ${numberString.slice(1, 4)} ${numberString.slice(4, 7)} ${numberString.slice(7, 11)}`;
    return result;
};

function ExpandedMap({ isShowingMapModal, property, hideMapModal }: { isShowingMapModal: boolean; property?: PropertyMoreType; hideMapModal: () => void; }) {
    const { isOpen, onOpen, onClose } = useDisclosure();

    const handleModalClose = () => {
        onClose();
        hideMapModal();
    }

    useEffect(() => {
        if (isShowingMapModal && property) onOpen();
    }, [isShowingMapModal, property]);

    return (
        <Modal isOpen={isOpen} onClose={handleModalClose} isCentered>
            <ModalOverlay bg="rgba(0, 0, 0, 0.5)" />
            <ModalContent m="0" p="0" bg="transparent" boxShadow="none" dropShadow="none" outline="none" border="none" rounded="none" overflow="visible" width="90%" maxWidth="1360px" height={{ md: "760px", base: "90dvh" }} maxHeight="90dvh" display="flex">
                <Box display="flex" flex="1" p={{ md: "8px", base: "4px" }} bg="background.2" border="1px solid" borderColor="border_color.1" overflow="hidden" rounded={{ md: "24px", base: "20px" }}>
                    <MyMap 
                        zoom={15}
                        width="100%" 
                        borderRadius="16px"
                        borderRightRadius="16px"
                        height="100%"
                        flex="1"
                        properties={property ? [property] : []}
                        isShowingJustMarker
                        handleExpand={handleModalClose}
                        isMapExpanded={isShowingMapModal}
                    />
                </Box>
            </ModalContent>
        </Modal>
    )
}