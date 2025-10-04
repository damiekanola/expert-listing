"use client";

import { CarouselPages } from "@/components/home/TrendingProperties";
import { Footer } from "@/components/layout/Footer";
import PropertyCard, { OnboardingModal, WaitingListHeader } from "@/components/property/card/WaitingListPropertyCard";
import { PROPERTIES } from "@/components/property/card/WaitingListPropertyCard";
import { IMAGE_BUCKET_URL } from "@/utils/data";
import { useGetScrollPages } from "@/utils/hooks/useGetScrollPages";
import { Box, Button, Center, Image as ChakraImage, Flex, Grid, GridItem, Heading, HStack, Input, Text, useDisclosure, VStack } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

const REASONS_AGENTS_SHOULD_JOIN = [
    {
        title: "We take you to the property gate",
        description: "Not just listings; We verify and map every site so you can walk in confidently.",
        Design: FirstAnimation,
        backgrounds: [
            {
                src: `${IMAGE_BUCKET_URL}/waitlist/reason-background-1.png`,
                styling: { top: "0", left: "0", width: "68px", height: "84px" }
            },
            {
                src: `${IMAGE_BUCKET_URL}/waitlist/reason-background-2.png`,
                styling: { bottom: "140px", right: "0", width: "64px", height: "96px" }
            },
        ],
        styling: {
            display: { md: "flex", base: "none" },
            bg: "Green.2",
            color: "White"
        }
    },
    {
        title: "We scout. You handle the close",
        description: "Cut down on fuel, maintenance, and wasted hours with smarter, centralized property sourcing.",
        Design: SecondAnimation,
        backgrounds: [],
        styling: {
            bg: "#E4E4E7",
            color: "Grey.2"
        }
    },
    {
        title: "We take you to the property gate",
        description: "Not just listings; We verify and map every site so you can walk in confidently.",
        Design: FirstAnimation,
        backgrounds: [
            {
                src: `${IMAGE_BUCKET_URL}/waitlist/reason-background-1.png`,
                styling: { top: "0", left: "0", width: "68px", height: "84px" }
            },
            {
                src: `${IMAGE_BUCKET_URL}/waitlist/reason-background-2.png`,
                styling: { bottom: "140px", right: "0", width: "64px", height: "96px" }
            },
        ],
        styling: {
            display: { md: "none", base: "flex" },
            bg: "Green.2",
            color: "White"
        }
    },
    {
        title: "Direct to Developer",
        description: "Access verified property listings with owner/developer contact.",
        Design: ThirdAnimation,
        backgrounds: [],
        styling: {
            bg: "#A8DC66",
            color: "#04261E"
        }
    },
];

const STEPS = [
    {
        title: "Get a Sneak peek",
        description: "Start with free access to 6 sample properties. No commitment — just see what it's like to find verified listings without the usual stress."
    },
    {
        title: "Secure your spot",
        description: "Enter your name and email to save your place on the list and keep your preferences on file—so your account is ready when doors open."
    },
    {
        title: "Tell us what you think",
        description: "Rate your experience and let us know what you'd expect to pay. Your feedback helps us make the product better — and tailor it to you."
    },
];


const MotionBox = motion.create(Box);

export default function WaitingListPage() {
    const [email, setEmail] = useState("");

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        setEmail(event.target.value);
    }

    const [leftConstraint, setLeftConstraint] = useState(0);

    const { pages, moveCarousel, page, handleDragUpdate, } = useGetScrollPages({ containerSelector: "#why-should-agents-join", contentSelector: "#reasons-why-agents-should-join", dependencies: [] });

    const { isOpen, onOpen, onClose } = useDisclosure();

    useEffect(() => {
        const containerElement = document.getElementById("why-should-agents-join");
        const listElement = document.getElementById("reasons-why-agents-should-join");

        if(!containerElement || !listElement) return;

        setLeftConstraint(Math.min(0, (containerElement.offsetWidth - listElement.offsetWidth)));
    }, []);

    return (
        <Box width="100%">
            <WaitingListHeader onOpen={onOpen} />
            <Box width="100%" bg="#F4F4F4" p={{ xl: "54px 80px 72px", lg: "54px 40px 72px", md: "60px 32px 64px", base: "60px 20px 54px" }}>
                <Flex width="100%" maxWidth="1360px" mx="auto" gap="40px" align="stretch" justify="space-between">
                    <VStack align="flex-start" justify="center" gap={{ md: "40px", base: "88px" }}>
                        <VStack gap="36px" align="flex-start">
                            <Heading fontSize={{ lg: "48px", md: "28px", base: "20px" }} fontWeight="800" lineHeight={{ lg: "60px", md: "46px", base: "36px" }} color="Green.2">
                                <Text as="span" display="block">Get properties at your </Text>
                                <Text as="span" display="block">fingertips without scouting</Text>
                            </Heading>
                            <Text fontSize={{ md: "19px", base: "16px" }} fontWeight="400" lineHeight="130%" color="#627A74" maxWidth="44ch">Save time, energy, and money. Stop driving around, burning fuel, or chasing unreliable leads.</Text>
                        </VStack>

                        <VStack direction={{ md: "column", base: "column-reverse" }} align="flex-start" width="100%" maxWidth="444px" gap={{ md: "44px", base: "16px" }}>
                            <HStack width="100%" justify="flex-start" align="center" gap="12px">
                                <ChakraImage src={`${IMAGE_BUCKET_URL}/waitlist/Profiles.png`} alt="Profile images" height={{ md: "40px", base: "24px" }} width="auto" objectFit="contain" />
                                <VStack align="flex-start" gap="4px">
                                    <Text fontSize={{ md: "16px", base: "14px" }} fontWeight="600" lineHeight="150%" color="Grey.2">1,200+ agents already on the waitlist</Text>
                                    <Text fontSize="14px" fontWeight="400" lineHeight="150%" color="Grey.20" display={{ md: "block", base: "none" }}>Be among the first to get access</Text>
                                </VStack>
                            </HStack>
                            <VStack align="flex-start" width="100%" gap="12px">
                                <Text fontSize={{ md: "16px", base: "14px" }} fontWeight="500" lineHeight="150%" color="Green.2">Want early access before everyone else?</Text>
                                <VStack width="100%" gap={{ md: "10px", base: "16px" }}>
                                    <Input 
                                        variant="unstyled" 
                                        width="100%" 
                                        height="50px"
                                        bg="#FAFAFA" 
                                        color="Grey.2" 
                                        px="12px"
                                        rounded="8px"
                                        border="1px solid" 
                                        borderColor="border_color.1"
                                        fontSize="16px"
                                        fontWeight="400"
                                        type="email"
                                        placeholder="Enter your email address"
                                        name="email"
                                        value={email}
                                        onChange={handleChange}
                                        _placeholder={{ color: "Grey.20" }} 
                                        _focus={{ borderColor: "border_color.1" }}
                                    />
                                    <Button
                                        variant="unstyled"
                                        display="flex"
                                        alignItems="center"
                                        justifyContent="center"
                                        height="48px"
                                        width="100%"
                                        rounded="full"
                                        bg="Green.2"
                                        color="White"
                                        px="24px"
                                        onClick={onOpen}
                                    >
                                        <Text fontSize="16px" fontWeight="600" lineHeight="150%">Join Waitlist</Text>
                                    </Button>
                                </VStack>
                            </VStack>
                        </VStack>
                    </VStack>
                    <Box position="relative" flex="1" maxWidth="687px" height={{ lg: "557px", base: "438px" }} rounded="16px" display={{ md: "block", base: "none" }} overflow="hidden">
                        <Image src={`${IMAGE_BUCKET_URL}/waitlist/Hero-image.jpg`} alt="Hero image" fill objectFit="cover" />
                    </Box>
                </Flex>
            </Box>
            <Box width="100%" bg="backgroud.2" p={{ xl: "64px 80px", lg: "40px 64px", md: "56px 32px", base: "36px 16px" }}>
                <VStack align="flex-start" gap={{ md: "48px", base: "24px" }} width="100%" maxWidth="1360px" mx="auto">
                    <Heading fontSize={{ lg: "48px", md: "32px", base: "23px" }} fontWeight="600" lineHeight="130%" color="Grey.2">Instant access. Zero scouting</Heading>
                    <Grid width="100%" columnGap="16px" rowGap="24px" gridTemplateColumns={{ lg: "repeat(3, 1fr)", md: "repeat(2, 1fr)", base: "1fr" }}>
                        {
                            PROPERTIES.map((property) => (
                                <GridItem key={property.id} display="flex">
                                    <PropertyCard {...property} />
                                </GridItem>
                            ))
                        }
                    </Grid>
                </VStack>
            </Box>
            <Box width="100%" bg="#FAFAFA" p={{ xl: "80px 80px 130px", lg: "80px 40px 120px", md: "64px 32px", base: "48px 16px" }}>
                <VStack width="100%" maxWidth="1360px" mx="auto" gap={{ md: "48px", base: "24px" }} align="flex-start">
                    <Heading fontSize={{ lg: "48px", md: "36px", base: "23px" }} fontWeight="600" lineHeight="130%" letterSpacing="0%">Why should Agents Join?</Heading>
                    <VStack width="100%" gap="24px" align="stretch">
                        <Box id="why-should-agents-join" overflow="hidden" flex="1">
                            <MotionBox drag="x" dragConstraints={{ left: leftConstraint, right: 0 }} onUpdate={handleDragUpdate} id="reasons-why-agents-should-join" display="flex" gap={{ lg: "24px", base: "16px" }} width="fit-content" minWidth="100%">
                                {
                                    REASONS_AGENTS_SHOULD_JOIN.map(({ title, description, backgrounds, styling, Design }) => (
                                        <VStack key={title} position="relative" flex="1" gap="24px" minWidth="388px" borderRadius={{ md: "15px", base: "14px" }} overflow="hidden" p={{ md: "30px 23px", base: "28px 20px" }} {...styling}>
                                            {
                                                backgrounds.map(({ src, styling: backgroundStyling }) => (
                                                    <Image key={src} src={src} alt="Background image for card" width={96} height={96} style={{ position: "absolute", ...backgroundStyling }} />
                                                ))
                                            }
                                            <Box position="relative" display="flex" width="100%" aspectRatio={1.2}>
                                                <Design />
                                            </Box>
                                            <VStack align="flex-start" position="relative" width="100%" gap={{ md: "23px", base: "21px" }}>
                                                <Text fontSize={{ md: "26.91px", base: "25.38px" }} fontWeight="800" lineHeight="100%" letterSpacing="1%">{title}</Text>
                                                <Text fontSize={{ md: "15.38px", base: "14.5px" }} fontWeight="400" lineHeight="140%" letterSpacing="1%">{description}</Text>
                                            </VStack>
                                        </VStack>
                                    ))
                                }
                            </MotionBox>
                        </Box>
                        <CarouselPages pages={pages} page={page} selectPage={moveCarousel} />
                    </VStack>
                </VStack>
            </Box>
            <Box width="100%" bg="background.2" p={{ xl: "62px 80px", lg: "62px 40px", base: "0" }}>
                <VStack width="100%" maxWidth="1360px" mx="auto" gap="72px" rounded={{ lg: "24px", base: "0" }} bg="Green.2" color="White" p={{ lg: "68px 60px 64px", md: "68px 58px 64px", base: "68px 16px 64px" }}>
                    <Heading textAlign="center" fontSize={{ lg: "48px", md: "36px", base: "19px" }} fontWeight="600" lineHeight="130%" letterSpacing="0%">Join the waitlist in 3 simple steps.</Heading>
                    <Box width="100%" display="flex" alignItems="center" justifyContent="space-between" flexDirection={{ md: "row", base: "column" }} gap="48px" flexWrap="wrap">
                        {
                            STEPS.map(({ title, description }, index) => (
                                <VStack key={title} alignItems="center" flex="1" maxWidth={{ xs: "313px", base: "none" }} gap="24px">
                                    <Center border="2px solid" borderColor="#A8DC66" width="50px" height="50px" rounded="full">
                                        <Text fontSize="25px" fontWeight="600" lineHeight="150%" letterSpacing="2%">{index + 1}</Text>
                                    </Center>
                                    <VStack width="100%" gap="23px" alignItems="center" textAlign="center">
                                        <Text fontSize={{ md: "26.91px", base: "20px" }} fontWeight="800" lineHeight="100%" letterSpacing="1%">{title}</Text>
                                        <Text fontSize="15.38px" fontWeight="400" lineHeight="140%" letterSpacing="1%" opacity="0.8">{description}</Text>
                                    </VStack>
                                </VStack>
                            ))
                        }
                    </Box>
                    <Center as="button" onClick={onOpen} width="100%" mx="auto" maxWidth="220px" height="48px" px="24px" rounded="full" bg="#A8DC66">
                        <Text fontSize="16px" fontWeight="600" letterSpacing="0%" lineHeight="150%" color="text.1">Join Waitlist Today</Text>
                    </Center>
                </VStack>
            </Box>
            <Button 
                position="fixed" 
                bottom="24px"
                right="24px"
                variant="unstyled"
                alignItems="center"
                justifyContent="center"
                gap="8px"
                bg="#105B48D9"
                color="White"
                rounded="full"
                _hover={{ bg: "#105B48" }}
                display={{ md: "none", base: "flex" }}
                height="48px"
                px="16px"
                zIndex={1}
                onClick={onOpen}
            >
                <ChakraImage src={`${IMAGE_BUCKET_URL}/waitlist/Profiles.png`} alt="Profile images" height="24px" width="auto" objectFit="contain" />
                <Text fontSize="16px" fontWeight="600" lineHeight="150%" letterSpacing="0%">Get Early Access</Text>
            </Button>
            <Footer />
            <OnboardingModal onClose={onClose} isOpen={isOpen} passedEmail={email} />
        </Box>
    )
};

function FirstAnimation() {

    return (
        <Box width="100%" display="flex" flexDirection="column" position="relative" borderRadius="24px" overflow="hidden" height="284px">
            <Image src={`${IMAGE_BUCKET_URL}/waitlist/map.jpg`} alt="Map image" fill objectFit="cover" />
            <Box position="relative" width="100%" p="9px 8px">
                <Image width={400} height={100} src={`${IMAGE_BUCKET_URL}/waitlist/map-detail.png`} alt="Map details image" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
            </Box>
            <Center flex="1">
                <Box position="relative" width="fit-content" height="fit-content">
                    <MotionBox 
                        position="absolute" 
                        display="block"
                        top="0" 
                        left="0"
                        width="100%" 
                        aspectRatio="1" 
                        rounded="full" 
                        bg="#6393F2" 
                        initial={{scale: 0, opacity: 0}} 
                        animate={{scale: 2, opacity: [0, 1, 0]}} 
                        transition={{duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <Center width="23.06px" aspectRatio="1" position="relative" bg="White" rounded="full" border="1px solid" borderColor="#6393F2" dropShadow="md">
                        <Box width="16px" aspectRatio="1" bg="#6393F2" rounded="full" />
                    </Center>
                </Box>
            </Center>
        </Box>
    )
}

function SecondAnimation() {

    return (
        <Box flex="1" borderRadius="8px" overflow="hidden" position="relative" display="flex" alignItems="flex-end">
            <MotionBox position="absolute" top="0" left="0" width="100%" height="100%" initial={{ scale: 1.2 }} whileInView={{ scale: 1 }} transition={{ duration: 0.5, }}>
                <Image src={`${IMAGE_BUCKET_URL}/waitlist/reason-2-background.jpg`} alt="Background image" fill style={{ objectFit: "cover" }} />
            </MotionBox>
            <MotionBox position="relative" width="100%" p="16px 7px" initial={{ y: "100%" }} whileInView={{ y: "0" }} transition={{ duration: 0.5 }}>
                <Image width={400} height={100} src={`${IMAGE_BUCKET_URL}/waitlist/notification.png`} alt="Notification image" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
            </MotionBox>
        </Box>
    )
}

function ThirdAnimation() {
    const CARDS = [
        `${IMAGE_BUCKET_URL}/waitlist/reason-card-1.png`,
        `${IMAGE_BUCKET_URL}/waitlist/reason-card-2.png`,
        `${IMAGE_BUCKET_URL}/waitlist/reason-card-3.png`,
        `${IMAGE_BUCKET_URL}/waitlist/reason-card-4.png`,
        `${IMAGE_BUCKET_URL}/waitlist/reason-card-5.png`,
    ];
    
    const interval = useRef<NodeJS.Timeout|null>(null);

    const [imageHeight, setImageHeight] = useState(0);
    const [sliceStart, setSliceStart] = useState(0);

    const cards = useMemo(() => [CARDS[sliceStart%CARDS.length], CARDS[(sliceStart + 1)%CARDS.length], CARDS[(sliceStart + 2)%CARDS.length]], [sliceStart]);

    useEffect(() => {
        const imageElement = document.querySelector('.animated-profile-image') as HTMLImageElement;
        if (!imageElement) return;
        setImageHeight(imageElement.offsetHeight);
    }, []);

    useEffect(() => {
        if (interval.current) clearInterval(interval.current);
        interval.current = setInterval(() => setSliceStart((prev) => prev + 1), 2000);

        return () => {
            if (interval.current) clearInterval(interval.current);
        }
    }, [interval]);

    return (
        <Box flex="1" display="flex" flexDirection="column" gap="8px" p="8px" borderRadius="16px" bg="#F4F4F5" overflow="hidden">
            <AnimatePresence>
                {
                    cards.map((card) => (
                            <MotionBox key={card}
                                width="100%"
                                height="fit-content"
                                exit={{ height: 0, translateY: '-88px', opacity: 0, scale: 0.8 }} 
                                animate={{ height: imageHeight, translateY: '0', opacity: 1, scale: 1 }} 
                                initial={{ height: 0, translateY: '0', opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                                <Image className="animated-profile-image" src={card} alt="Animated image" width={400} height={100} style={{ width: "100%", aspectRatio: 2.98, height: "auto", objectFit: "contain" }} />
                            </MotionBox>
                    ))
                }
            </AnimatePresence>
        </Box>
    )
};