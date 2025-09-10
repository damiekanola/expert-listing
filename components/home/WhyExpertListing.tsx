import { Box, Center, Heading, HStack, Image, List, ListItem, Text, VStack } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

const ITEMS = [
    {
        title: "Map - powered property discovery",
        description: "Explore listings geographically with Google Maps integration",
        backgroundColor: "Green.2",
        textColor: "White",
        images: [
            {
                src: "/images/home-snagging/snagging-image-1.png",
                alt: "Snagging image 1",
                styling: {
                    width: "100%",
                    height: "auto"
                }
            }
        ],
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
        images: [
            {
                src: "/images/home-snagging/snagging-image-2-1.png",
                alt: "Snagging image 2 (1)",
                styling: {
                    width: "100%",
                    height: "auto"
                }
            },
            {
                src: "/images/home-snagging/snagging-image-2-2.png",
                alt: "Snagging image 2 (2)",
                styling: {
                    width: "auto",
                    height: "auto"
                }
            }
        ],
        backgroundImages: []
    },
    {
        title: "Connect with verified skilled professionals",
        description: "Access skilled workers, architects, and engineers for your projects",
        backgroundColor: "Green.14",
        textColor: "#04261E",
        Component: AnimatedImage,
        images: [
            {
                src: "/images/home-snagging/snagging-image-3.png",
                alt: "Snagging image 3",
                styling: {
                    width: "100%",
                    height: "auto"
                }
            }
        ],
        backgroundImages: []
    }
]

export default function WhyExpertListing() {

    return (
        <Box width="100%" padding="80px" paddingBottom="111.1px" bg="#FDFFFA">
            <VStack width="100%" maxWidth="1360px" mx="auto" gap="64px" alignItems="flex-start">
                <VStack alignItems="justify-centent">
                    <Heading color="Gray.2" fontSize="48px" fontWeight="600">Why Expert Listing?</Heading>
                </VStack>
                <List as="ul" width="100%" display="flex" gap="23.06px">
                    {
                        ITEMS.map(({ title, description, backgroundColor, textColor, images, backgroundImages, Component}) => (
                            <ListItem 
                                key={title} 
                                background={backgroundColor} 
                                color={textColor} 
                                as="li" 
                                padding="30.75px 23.06px 33.79px" 
                                borderRadius="15.38px" 
                                display="flex" 
                                flexDirection="column" 
                                gap="38px"
                                position="relative"
                                overflow="hidden"
                                flex="1"
                            >
                                <Box position="absolute" top="0" left="0" width="100%" height="100%">
                                    {
                                        backgroundImages.map(({ src, alt, styling }) => (
                                            <Image key={src} src={src} alt={alt} position="absolute" {...styling} />
                                        ))
                                    }
                                </Box>
                                <VStack position="relative" alignItems="flex-start" width="100%" height="100%" display="flex" gap="38.15px">
                                    {
                                        Component ?
                                            <Component /> :
                                            <VStack width="100%" height="282.65px" alignItems="flex-start" gap="23.06px">
                                                {
                                                    images.map(({ src, alt, styling }) => (
                                                        <Image key={src} src={src} alt={alt} {...styling} />
                                                    ))
                                                }
                                            </VStack>
                                    }
                                    <VStack width="100%" alignItems="flex-start" gap="23.06px">
                                        <Text fontSize="26.91px" fontWeight="800" lineHeight="100%">{title}</Text>
                                        <Text fontSize="15.38px" lineHeight="140%">{description}</Text>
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

function AnimatedImage() {
    const CARDS = [
        {
            id: "123",
            image: "/images/home/profile-1.jpg",
            name: "James Doyin",
            role: "Architect",
            rating: 4.5,
            noOfRatings: "7.2K"
        },
        {
            id: "213",
            image: "/images/home/profile-2.jpg",
            name: "Nedu Okafor",
            role: "Structural Engineer",
            rating: 4.2,
            noOfRatings: "4.8K"
        },
        {
            id: "312",
            image: "/images/home/profile-3.jpg",
            name: "Emeka Nwosu",
            role: "Plumber",
            rating: 4.8,
            noOfRatings: "5.3K"
        },
        {
            id: "132",
            image: "/images/home/profile-4.jpg",
            name: "Tunde Adebayo",
            role: "Electrician",
            rating: 4.7,
            noOfRatings: "8.1K"
        },
        {
            id: "321",
            image: "/images/home/profile-5.jpg",
            name: "Obinna Ibe",
            role: "Painter",
            rating: 4.8,
            noOfRatings: "6.7K"
        },
    ];
    
    const interval = useRef<NodeJS.Timeout|null>(null);
    const [sliceStart, setSliceStart] = useState(0);
    const cards = useMemo(() => [CARDS[sliceStart%CARDS.length], CARDS[(sliceStart + 1)%CARDS.length], CARDS[(sliceStart + 2)%CARDS.length]], [sliceStart]);

    useEffect(() => {
        if (interval.current) clearInterval(interval.current);
        interval.current = setInterval(() => setSliceStart((prev) => prev + 1), 2000);

        return () => {
            if (interval.current) clearInterval(interval.current);
        }
    }, [interval]);

    return (
        <MotionBox layout p="7px 8px 7px" rounded="16px" bg="#F4F4F5" display="flex" flexDirection="column" width="100%" height="282.65px" gap="8px" overflow="hidden">
            <AnimatePresence>
                {
                    cards.slice(0, 3).map((card) => (
                            <MotionBox key={card.id} 
                                width="100%" 
                                exit={{ height: 0, translateY: '-88px', opacity: 0, scale: 0.8 }} 
                                animate={{ height: 84, translateY: '0', opacity: 1, scale: 1 }} 
                                initial={{ height: 0, translateY: '0', opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                                <Card {...card} />
                            </MotionBox>
                    ))
                }
            </AnimatePresence>
        </MotionBox>
    )
}

function Card({ image, name, role, rating, noOfRatings }: { image: string; name: string; role: string; rating: number; noOfRatings: string; }) {
    return (
        <Box width="100%" rounded="20px" bg="White" border="1px solid" borderColor="border_color.1">
            <HStack gap="13px" height="84px" px="16px" width="100%" alignItems="center">
                <Box pt="10px" height="100%">
                    <Image src={image} minWidth="44.94px" height="44.94px" objectFit="cover" rounded="full" alt="image" />
                </Box>
                <VStack flex="1" alignItems="flex-start" justifyContent="center" height="100%" gap="10px">
                    <Box height="15.99px" width="100%" position="relative">
                        <Text position="absolute" top="0" left="0" isTruncated width="100%" height="100%" fontSize="15.99px" fontWeight="600" color="Grey.2" lineHeight="100%">{name}</Text>
                    </Box>
                    <Box height="15.99px" width="100%" position="relative">
                        <Text position="absolute" top="0" left="0" isTruncated width="100%" height="100%" fontSize="13.98px" fontWeight="400" color="Grey.20" lineHeight="100%">{role}</Text>
                    </Box>
                    <HStack justifyContent="flex-start" gap="4px">
                        <Text fontSize="13.98px" fontWeight="400" color="Grey.20" lineHeight="100%">{rating}</Text>
                        <Image src="/images/home/stars.png" alt="Stars" width="auto" height="14px" objectFit="contain" />
                        <Text ml="4px" fontSize="12.98px" fontWeight="400" color="Grey.20" lineHeight="100%">({noOfRatings})</Text>
                    </HStack>
                </VStack>
                <Center height="100%">
                    <Center px="11px" width="100%" height="26px" rounded="full" bg="#A8DC6640" border="1px solid" borderColor="#E8FECB">
                        <Text fontSize="14px" fontWeight="500" color="Green.2" lineHeight="100%">Connect</Text>
                    </Center>
                </Center>
            </HStack>
        </Box>
    )
}