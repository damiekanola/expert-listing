import { Box, Heading, Image, List, ListItem, Text, VStack } from "@chakra-ui/react";

const ITEMS = [
    {
        title: "Map - powered property discovery",
        description: "Explore listings geographically with Google Maps integration",
        backgroundColor: "Green.2",
        textColor: "#FFFFFF",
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
        backgroundColor: "#BDE58A",
        textColor: "#04261E",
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
            <VStack width="100%" maxWidth="1360px" gap="64px" alignItems="flex-start">
                <VStack alignItems="justify-centent">
                    <Heading color="Gray.2" fontSize="48px" fontWeight="600">Why Expert Listing?</Heading>
                </VStack>
                <List as="ul" width="100%" display="flex" gap="23.06px">
                    {
                        ITEMS.map(({ title, description, backgroundColor, textColor, images, backgroundImages}) => (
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
                                    <VStack width="100%" alignItems="flex-start" gap="23.06px">
                                        {
                                            images.map(({ src, alt, styling }) => (
                                                <Image key={src} src={src} alt={alt} {...styling} />
                                            ))
                                        }
                                    </VStack>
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
}