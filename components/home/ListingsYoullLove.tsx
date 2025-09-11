
import { CustomerContext } from "@/app/context";
import { Box, Button, Grid, GridItem, Heading, Text, VStack } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useMemo, useState } from "react";
import { LiaAngleLeftSolid, LiaAngleRightSolid } from "react-icons/lia";

type FilterType = {
    title: string;
    isFullRow: boolean;
    image: string;
    filter: string;
};

const FILTERS_1: FilterType[][][] = [
    [
        [
            {
                title: "100 Million & Below",
                image: "/images/listings/home-filters/100-million-and-below.webp",
                isFullRow: true,
                filter: "min_price=0&max_price=100000000",
            },
        ],
        [
            {
                title: "Lagos",
                image: "/images/listings/home-filters/lagos-filter.webp",
                isFullRow: false,
                filter: "longitude=3.3792&latitude=3.3792&location=Lagos",
            },
            {
                title: "Abuja",
                image: "/images/listings/home-filters/abuja-filter.webp",
                isFullRow: false,
                filter: "latitude=9.0563&longitude=7.4985&location=Abuja",
            },
        ],
        [
            {
                title: "Ibadan",
                image: "/images/listings/home-filters/ibadan-filter.webp",
                isFullRow: true,
                filter: "latitude=7.3775&longitude=3.9470&location=Ibadan",
            },
        ],
        [
            {
                title: "Kano",
                image: "/images/listings/home-filters/kano-filter.webp",
                isFullRow: false,
                filter: "latitude=11.7471&longitude=8.5247&location=Kano",
            },
            {
                title: "Port-Harcourt",
                image: "/images/listings/home-filters/port-harcourt-filter.webp",
                isFullRow: false,
                filter: "latitude=4.8472&longitude=6.9746&location=Port-Harcourt",
            },
        ]
    ],
    [
        [
            {
                title: "Off-Plan Properties",
                image: "/images/listings/home-filters/off-plan-properties.webp",
                isFullRow: true,
                filter: "status=off-plan-properties",
            },
        ]
    ]
];

const FILTERS_2 = [
    [
        [
            {
                title: "10 Million & Below",
                image: "/images/listings/home-filters/100-million-and-below.webp",
                isFullRow: true,
                filter: "min_price=0&max_price=10000000",
            },
        ],
        [
            {
                title: "Lagos",
                image: "/images/listings/home-filters/lagos-filter.webp",
                isFullRow: false,
                filter: "longitude=3.3792&latitude=3.3792&location=Lagos",
            },
            {
                title: "Abuja",
                image: "/images/listings/home-filters/abuja-filter.webp",
                isFullRow: false,
                filter: "latitude=9.0563&longitude=7.4985&location=Abuja",
            },
        ],
        [
            {
                title: "Ibadan",
                image: "/images/listings/home-filters/ibadan-filter.webp",
                isFullRow: true,
                filter: "latitude=7.3775&longitude=3.9470&location=Ibadan",
            },
        ],
        [
            {
                title: "Kano",
                image: "/images/listings/home-filters/kano-filter.webp",
                isFullRow: false,
                filter: "latitude=11.7471&longitude=8.5247&location=Kano",
            },
            {
                title: "Port-Harcourt",
                image: "/images/listings/home-filters/port-harcourt-filter.webp",
                isFullRow: false,
                filter: "latitude=4.8472&longitude=6.9746&location=Port-Harcourt",
            },
        ]
    ],
];


export function ListingsYoullLove() {
    const { type: customerType } = useContext(CustomerContext);

    const filters = useMemo(() => customerType === "sale" ? FILTERS_1 : FILTERS_2, [customerType]);
    const [pages, setPages] = useState<number[]>([]);
    const [page, setPage] = useState(0);

    const translateX = useMemo(() => pages[page] || 0, [pages, page]);

    const nextPage = () => {
        if (page < (pages.length - 1)) setPage(page + 1);
    };
    const prevPage = () => {
        if (page > 0) setPage(page - 1);
    }

    useEffect(() => {
        setPage(0);
        setPages([]);

        const cardWidth = (document.querySelector('.filter-card') as HTMLElement)?.offsetWidth + 12 || 0;
        const arrayLength = filters.flat().length - 4;

        if (!arrayLength) return;

        const widths = Array.from({ length: arrayLength }, () => cardWidth);
        const newPages = widths.reduce((arr, a, i) => [...arr, -(a + arr[i])], [0]);
        setPages(newPages)
    }, [filters])

    return (
        <Box padding={{ xl: "74.3px 80px", base: "40px 15px 54px" }} bg="#F4F4F4">
            <VStack width="100%" mx="auto" maxWidth="1360px" position="relative" alignItems="flex-start" gap={{ xl: "40px", base: "24px" }}>
                <Heading fontSize={{ xl: "48px", base: "23px" }} fontWeight="600" color="Grey.2">{"Listings You'll Love"}</Heading>
                <Button 
                    variant="unstyled" 
                    position="absolute" 
                    top="50%"
                    left="-12px"
                    zIndex="2"
                    minWidth="24px" 
                    height="24px" 
                    display={page <= 0 ? "none" : "flex"}
                    alignItems="center"
                    justifyContent="center"
                    rounded="full"
                    border="1px solid"
                    borderColor="border_color.1"
                    bg="background.2"
                    color="#1E1E1E"
                    boxShadow="1.5px 2.25px 9px #00000014"
                    onClick={prevPage}
                >
                    <LiaAngleLeftSolid size={12} width="12px" />
                </Button>
                <Button 
                    variant="unstyled" 
                    position="absolute" 
                    top="50%"
                    right="-12px"
                    zIndex="2"
                    minWidth="24px" 
                    height="24px" 
                    display={page >= (pages.length - 1) ? "none" : "flex"}
                    alignItems="center"
                    justifyContent="center"
                    rounded="full"
                    border="1px solid"
                    borderColor="border_color.1"
                    bg="background.2"
                    color="#1E1E1E"
                    boxShadow="1.5px 2.25px 9px #00000014"
                    onClick={nextPage}
                >
                    <LiaAngleRightSolid size={12} width="12px" />
                </Button>
                <VStack width="100%" gap="24px">
                    <FiltersGrid filterItems={filters} translateX={translateX} />
                    <Box display="flex" alignItems="center" justifyContent="center" gap="4px">
                        {
                            pages.map((_, index) => (
                                <Button 
                                    key={index}
                                    onClick={() => setPage(index)}
                                    variant="unstyled"
                                    display="flex"
                                    bg={index === page ? 'Green.2' : 'rgba(0, 0, 0, 0.16)'}
                                    minW={index === page ? '10' : '2.5'}
                                    h="9.6px"
                                    rounded="full"
                                />
                            ))
                        }
                    </Box>
                </VStack>
            </VStack>
        </Box>
    )
};

const MotionBox = motion(Grid)

function FiltersGrid({ translateX, filterItems }: { filterItems: FilterType[][][], translateX: number }) {
    
    return (
        <Box as="div" width="100%" overflow="hidden" display="flex" gap="12px">
            {
                filterItems.map((filters, index) => (
                    <MotionBox key={index} animate={{ translateX }} minWidth="100%" height={{ xl: "480px", base: "402px" }} gridTemplateColumns="repeat(4, 1fr)" gap="12px">
                        {
                            filters.map((filtersContainer, index2) => (
                                <GridItem className="filter-card" key={index2} gap="12px" display="flex" flexDirection="column">
                                    {
                                        filtersContainer.map(({ title, filter, image }) => (
                                            <Box
                                                key={title}
                                                width="100%"
                                                flex="1"
                                                position="relative"
                                                borderRadius="20px"
                                                overflow="hidden"
                                                as={Link}
                                                className="group"
                                                href={`/search/?${filter}`}
                                            >
                                                <Box position="absolute" top="0" left="0" width="100%" height="100%"  _groupHover={{ transform: "scale(1.05)" }} transition="0.3s">
                                                    <Image src={image} alt={`${title} background`} objectFit="cover" fill />
                                                </Box>
                                                <VStack
                                                    position="relative"
                                                    height="100%"
                                                    width="100%"
                                                    padding="28.71px 14.35px"
                                                    justifyContent="flex-end"
                                                    alignItems="flex-start"
                                                    bg="rgba(0,0,0,0.3)"
                                                    _before={{
                                                        content: "''",
                                                        position: "absolute",
                                                        top: "0",
                                                        left: "0",
                                                        width: "100%",
                                                        height: "70.57px",
                                                        background: "linear-gradient(rgba(0,0,0,0.5),transparent)"
                                                    }}
                                                >
                                                    <Text position="relative" color="White" fontSize="22.73px" lineHeight="130$" fontWeight="600">{title}</Text>
                                                </VStack>
                                            </Box>
                                        ))
                                    }
                                </GridItem>
                            ))
                        }
                    </MotionBox>
                ))
            }
        </Box>
    )
}