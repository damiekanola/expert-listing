import { IMAGE_BUCKET_URL } from "@/utils/data";
import { Box, Center, Heading, Image, List, ListItem, Text, VStack } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

const ITEMS = [
    {
        title: "Map - powered property discovery",
        description: "Explore listings geographically with Google Maps integration",
        backgroundColor: "Green.1",
        textColor: "White",
        Component: FirstAnimatedImage,
        backgroundImages: [
            {
                src: "/images/home-snagging/snagging-background-2.png",
                alt: "Snagging background image 1",
                styling: {
                    top: "0",
                    left: "0",
                    width: "auto",
                    height: "auto"
                }
            },
            {
                src: "/images/home-snagging/snagging-background-1.png",
                alt: "Snagging background image 2",
                styling: {
                    top: "236px",
                    right: "0",
                    width: "auto",
                    height: "auto"
                }
            },
        ]
    },
    {
        title: "Get pre-qualified for Rental Loan",
        description: "Explore listings geographically with Google Maps integration",
        backgroundColor: "border_color.1",
        textColor: "Gray.2",
        Component: SecondAnimatedImage
    },
    {
        title: "Connect with verified skilled professionals",
        description: "Access skilled workers, architects, and engineers for your projects",
        backgroundColor: "Green.14",
        textColor: "#04261E",
        Component: ThirdAnimatedImage,
    }
];

export default function WhyExpertListing() {

    return (
        <Box width="100%" padding={{ xl: "80px", lg: "80px 40px", base: "48px 24px" }} paddingBottom={{ xl: "111.1px", base: "48px" }} bg="#FDFFFA" display={{ md: "block", base: "none" }}>
            <VStack width="100%" maxWidth="1360px" mx="auto" gap="64px" alignItems="flex-start">
                <Heading color="Grey.2" fontSize={{ xl: "48px", base: "32px" }} fontWeight="600">Why Expert Listing?</Heading>
                <List as="ul" width="100%" display="flex" gap={{ xl: "23.06px", base: "12px" }}>
                    {
                        ITEMS.map(({ title, description, backgroundColor, textColor, backgroundImages, Component}) => (
                            <ListItem 
                                key={title} 
                                background={backgroundColor} 
                                color={textColor} 
                                as="li" 
                                padding={{ lg: "30.75px 23.06px 33.79px", base: "16px 12px 20px" }}
                                borderRadius="15.38px" 
                                display="flex" 
                                flexDirection="column" 
                                gap="38px"
                                position="relative"
                                overflow="hidden"
                                flex="1"
                            >
                                {
                                    Array.isArray(backgroundImages) ?
                                        <Box position="absolute" top="0" left="0" width="100%" height="100%">
                                            {
                                                backgroundImages.map(({ src, alt, styling }) => (
                                                    <Image key={src} src={src} alt={alt} position="absolute" {...styling} />
                                                ))
                                            }
                                        </Box> :
                                        null
                                }
                                <VStack position="relative" alignItems="flex-start" width="100%" height="100%" display="flex" gap="38.15px">
                                    {
                                        Component ?
                                            <Component /> :
                                            null
                                    }
                                    <VStack width="100%" alignItems="flex-start" gap="23.06px">
                                        <Text fontSize={{ xl: "26.91px", base: "14.71px" }} fontWeight="800" lineHeight="100%">{title}</Text>
                                        <Text fontSize={{ xl: "15.38px", base: "8.41px" }} lineHeight="140%">{description}</Text>
                                    </VStack>
                                </VStack>
                            </ListItem>
                        ))
                    }
                </List>
            </VStack>
        </Box>
    )
};


const MotionBox = motion.create(Box);

function FirstAnimatedImage() {

    return (
        <Box position="relative" width="100%" aspectRatio="1.258" borderRadius="9.27px" display="flex" flexDirection="column" gap="23.06px">
            <Box position="relative" width="100%" flex="1" display="flex" flexDirection="column" rounded="23px" overflow="hidden">
                <Image src={`${IMAGE_BUCKET_URL}/waitlist/map-zoomed.jpg`} alt="background image" position="absolute" top="0" left="0" width="100%" height="100%" objectFit="cover" />
                <MotionBox whileInView={{ y: "0" }} initial={{ y: "-100%" }} transition={{ duration: 0.3, ease: "easeInOut", delay: 0.2 }} position="relative" width="100%" p="9.5px 7.5px">
                    <Image src={`${IMAGE_BUCKET_URL}/expert-listing-home-card-map-details.png`} alt="notification image" width="100%" height="auto" />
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
                            initial={{scale: 0, opacity: 0}} 
                            animate={{scale: 2, opacity: [0, 1, 0]}} 
                            transition={{duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <Center width="23.06px" aspectRatio="1" bg="White" rounded="full" border="1px solid" borderColor="#6393F2" dropShadow="md">
                            <Box width="16px" aspectRatio="1" bg="#6393F2" rounded="full" />
                        </Center>
                    </Box>
                </Center>
            </Box>
        </Box>
    )
}

export function SecondAnimatedImage() {

    return (
        <Box position="relative" width="100%" aspectRatio={{ md: "1.258", base: "auto" }} borderRadius="9.27px" display="flex" gap="23.06px" flexDirection={{ xl: "column", base: "column-reverse" }}>
            <Box position="relative" width="100%" minHeight={{ md: "auto", base: "380px" }} pb="12px" flex="1" display="flex" alignItems="flex-end" rounded="9.27px" overflow="hidden">
                <MotionBox position="absolute" top="0" left="0" width="100%" height="100%" initial={{ scale: 1.2 }} whileInView={{ scale: 1 }} transition={{ duration: 0.5, }}>
                    <Image src={`${IMAGE_BUCKET_URL}/snagging-image-2-1.png`} alt="background image" position="absolute" top="0" left="0" width="100%" height="100%" objectFit="cover" />
                </MotionBox>
                <MotionBox whileInView={{ y: "0" }} initial={{ y: "100%" }} transition={{ duration: 0.3, ease: "easeInOut", delay: 0.2 }} position="relative" width="100%" p="12px 6px" pb="0">
                    <Image src={`${IMAGE_BUCKET_URL}/expert-listing-home-card-notifications.png`} alt="notification image" width="100%" height="auto" />
                </MotionBox>
            </Box>
            <Box>
                <Image src={`${IMAGE_BUCKET_URL}/expert-listing-home-card-companies.png`} alt="image" width="100%" height="auto" />
            </Box>
        </Box>
    )
}

export function ThirdAnimatedImage() {
    const CARDS = [
        `${IMAGE_BUCKET_URL}/expert-listing-home-card-user-profile.png`,
        `${IMAGE_BUCKET_URL}/expert-listing-home-card-user-profile-1.png`,
        `${IMAGE_BUCKET_URL}/expert-listing-home-card-user-profile-2.png`,
        `${IMAGE_BUCKET_URL}/expert-listing-home-card-user-profile-3.png`,
        `${IMAGE_BUCKET_URL}/expert-listing-home-card-user-profile-4.png`
    ];
    
    const containerRef = useRef<HTMLDivElement>(null);
    const interval = useRef<NodeJS.Timeout|null>(null);

    const [imageHeight, setImageHeight] = useState(0);
    const [sliceStart, setSliceStart] = useState(0);

    const cards = useMemo(() => [CARDS[sliceStart%CARDS.length], CARDS[(sliceStart + 1)%CARDS.length], CARDS[(sliceStart + 2)%CARDS.length]], [sliceStart]);

    useEffect(() => {
        if (!containerRef.current) return;
        setImageHeight((containerRef.current?.offsetHeight - 32) / 3 || 88);
    }, []);

    useEffect(() => {
        if (interval.current) clearInterval(interval.current);
        interval.current = setInterval(() => setSliceStart((prev) => prev + 1), 2000);

        return () => {
            if (interval.current) clearInterval(interval.current);
        }
    }, [interval]);

    return (
        <MotionBox ref={containerRef} layout p="8px 8px" rounded="16px" bg="#F4F4F5" display="flex" flexDirection="column" justifyContent="stretch" width="100%" aspectRatio="1.258" gap="8px" overflow="hidden">
            <AnimatePresence>
                {
                    cards.map((card) => (
                            <MotionBox key={card}
                                position="relative"
                                width="100%"
                                height="fit-content"
                                exit={{ height: 0, translateY: '-88px', opacity: 0, scale: 0.8 }} 
                                animate={{ height: imageHeight, translateY: '0', opacity: 1, scale: 1 }} 
                                initial={{ height: 0, translateY: '0', opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                                <Image className="animated-profile-image" position="relative" top="0" left="0" src={card} width="100%" height="auto" objectFit="contain" />
                            </MotionBox>
                    ))
                }
            </AnimatePresence>
        </MotionBox>
    )
};