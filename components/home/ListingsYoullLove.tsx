
import { IMAGE_BUCKET_URL } from "@/utils/data";
import { useGetScrollPages } from "@/utils/hooks/useGetScrollPages";
import { Box, Button, Heading, Text, VStack } from "@chakra-ui/react";
import { cubicBezier, motion, ResolvedValues } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { useEffect, useMemo, useState } from "react";

import { HiArrowLongLeft, HiArrowLongRight } from "react-icons/hi2";

type FilterType = {
    title: string;
    isFullRow: boolean;
    image: string;
    filter: string;
};

const FILTERS_1: FilterType[][] = [
    [
        {
            title: "100 Million & Below",
            image: `${IMAGE_BUCKET_URL}/100-million-and-below_1__2_.webp`,
            isFullRow: true,
            filter: "min_price=0&max_price=100000000",
        },
    ],
    [
        {
            title: "Lagos",
            image: `${IMAGE_BUCKET_URL}/lagos-filter.webp`,
            isFullRow: false,
            filter: "longitude=3.3792&latitude=6.5243793&location=Lagos",
        },
        {
            title: "Abuja",
            image: `${IMAGE_BUCKET_URL}/abuja-filter.webp`,
            isFullRow: false,
            filter: "latitude=9.0563&longitude=7.4985&location=Abuja",
        },
    ],
    [
        {
            title: "Ibadan",
            image: `${IMAGE_BUCKET_URL}/ibadan-filter.webp`,
            isFullRow: true,
            filter: "latitude=7.3775&longitude=3.9470&location=Ibadan",
        },
    ],
    [
        {
            title: "Kano",
            image: `${IMAGE_BUCKET_URL}/kano-filter.webp`,
            isFullRow: false,
            filter: "latitude=11.7471&longitude=8.5247&location=Kano",
        },
        {
            title: "Port-Harcourt",
            image: `${IMAGE_BUCKET_URL}/port-harcourt-filter.webp`,
            isFullRow: false,
            filter: "latitude=4.8472&longitude=6.9746&location=Port-Harcourt",
        },
    ],
    [
        {
            title: "Off-Plan Properties",
            image: `${IMAGE_BUCKET_URL}/off-plan-properties.webp`,
            isFullRow: true,
            filter: "property_type=off-plan-properties",
        },
    ]
];

const FILTERS_2: FilterType[][] = [
    [
        {
            title: "10 Million & Below",
            image: `${IMAGE_BUCKET_URL}/100-million-and-below.webp`,
            isFullRow: true,
            filter: "min_price=0&max_price=10000000",
        },
    ],
    [
        {
            title: "Lagos",
            image: `${IMAGE_BUCKET_URL}/lagos-filter.webp`,
            isFullRow: false,
            filter: "longitude=3.3792&latitude=6.5243793&location=Lagos",
        },
        {
            title: "Abuja",
            image: `${IMAGE_BUCKET_URL}/abuja-filter.webp`,
            isFullRow: false,
            filter: "latitude=9.0563&longitude=7.4985&location=Abuja",
        },
    ],
    [
        {
            title: "Ibadan",
            image: `${IMAGE_BUCKET_URL}/ibadan-filter.webp`,
            isFullRow: true,
            filter: "latitude=7.3775&longitude=3.9470&location=Ibadan",
        },
    ],
    [
        {
            title: "Kano",
            image: `${IMAGE_BUCKET_URL}/kano-filter.webp`,
            isFullRow: false,
            filter: "latitude=11.7471&longitude=8.5247&location=Kano",
        },
        {
            title: "Port-Harcourt",
            image: `${IMAGE_BUCKET_URL}/port-harcourt-filter.webp`,
            isFullRow: false,
            filter: "latitude=4.8472&longitude=6.9746&location=Port-Harcourt",
        },
    ]
];

const EASE = cubicBezier(0.16, 1, 0.3, 1);

export function ListingsYoullLove({ transactionType }: { transactionType: string }) {
    const filters = useMemo(() => transactionType === "sale" ? FILTERS_1 : FILTERS_2, [transactionType]);
    const { page, pages, nextPage, prevPage, moveCarousel, translateX, handleDragUpdate } = useGetScrollPages({ containerSelector: '#listing-filter-grid-container', contentSelector: '#listing-filter-grid', dependencies: [filters, transactionType] });

    return (
        <Box padding={{ xl: "74.3px 80px", md: "78px 24px", base: "40px 15px 54px" }} bg="#F4F4F4">
            <VStack width="100%" mx="auto" maxWidth="1360px" position="relative" alignItems="flex-start" gap={{ xl: "40px", md: "26px", base: "24px" }}>
                <Heading fontSize={{ xl: "48px", md: "32px", base: "23px" }} fontWeight="600" color="Grey.2">{"Listings You'll Love"}</Heading>
                <Button 
                    variant="unstyled" 
                    p="0"
                    position="absolute" 
                    top="50%"
                    left="-12px"
                    zIndex={1}
                    width="56px"
                    height="56px"
                    bg="Green.1"
                    color="White"
                    alignItems="center"
                    justifyContent="center"
                    rounded="full"
                    opacity={"0.8"}
                    transition="0.3s"
                    _hover={{ opacity: "1" }}
                    _focus={{ transform: "scale(0.9)" }}
                    _disabled={{ opacity: 0, pointerEvents: "none" }}
                    display={{ xl: "flex", base: "none" }}
                    isDisabled={page <= 0}
                    aria-label="Previous page"
                    onClick={prevPage}
                >
                    <HiArrowLongLeft size={36} width="36px" />
                </Button>
                <Button 
                    variant="unstyled" 
                    p="0"
                    position="absolute" 
                    top="50%"
                    right="-12px"
                    zIndex={1}
                    width="56px"
                    height="56px"
                    bg="Green.1"
                    color="White"
                    alignItems="center"
                    justifyContent="center"
                    rounded="full"
                    opacity=".8"
                    transition="0.3s"
                    _hover={{ opacity:  "1" }}
                    _focus={{ transform: "scale(0.9)" }}
                    _disabled={{ opacity: 0, pointerEvents: "none" }}
                    display={{ xl: "flex", base: "none" }}
                    isDisabled={page >= (pages.length - 1)}
                    aria-label="Next page"
                    onClick={nextPage}
                >
                    <HiArrowLongRight size={36} width="36px" />
                </Button>
                <VStack id="listing-filter-grid-container" alignItems="flex-start" width="100%" overflow="hidden" gap={{ xl: "24px", base: "12px" }}>
                    <FiltersGrid transactionType={transactionType} filterItems={filters} translateX={translateX} handleDragUpdate={handleDragUpdate} />
                    <Box width="100%" display="flex" flexWrap="wrap" alignItems="center" justifyContent="center" gap="4px">
                        {
                            pages.map((_, index) => (
                                <MotionBox 
                                    key={index}
                                    onClick={() => moveCarousel(index)}
                                    layout
                                    role="button"
                                    display="block"
                                    bg={index === page ? 'Green.1' : 'rgba(0, 0, 0, 0.16)'}
                                    animate={{ minWidth: index === page ? "40px" : "10px" }}
                                    h="10px"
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

const MotionBox = motion.create(Box)

function FiltersGrid({ transactionType, filterItems, translateX, handleDragUpdate }: { transactionType: string; filterItems: FilterType[][], translateX: number, handleDragUpdate: (latest: ResolvedValues) => void }) {
    const [sliderLeftConstraint, setSliderLeftConstraint] = useState(0);

    useEffect(() => {
        const filterGridContainer = document.getElementById("listing-filter-grid-container");
        const filterGrid = document.getElementById("listing-filter-grid");
        const filterCards = (document.getElementsByClassName('filter-card') as HTMLCollectionOf<HTMLElement>);

        if (!filterGrid || !filterGridContainer || !filterCards.length) return;
        const filterGridContainerWidth = filterGridContainer.offsetWidth;

        const minColumnWidth = 280;
        const columns = Math.max(2, Math.min(4, Math.floor(filterGridContainerWidth/ minColumnWidth)));
        const gap = filterGridContainerWidth <= 800 ? 10 : 12;
        const columnWidth = Math.max(minColumnWidth, (filterGridContainerWidth / columns) - gap);
        
        filterGrid.style.gap = `${gap}px`;

        for(let i = 0; i < filterCards.length; i++) {
            filterCards[i].style.width = `${columnWidth}px`;
        };

        setTimeout(() => {
            const filterGridContainer = document.getElementById('listing-filter-grid-container');
            const filterGrid = document.getElementById("listing-filter-grid");
            if (!filterGrid || !filterGridContainer) return;
            setSliderLeftConstraint(filterGridContainer.offsetWidth - filterGrid.offsetWidth);
        }, 500);
    }, [filterItems]);
    
    return (
        <MotionBox 
            width="fit-content" 
            id="listing-filter-grid" 
            height={{ xl: "480px", base: "402px" }} 
            display="flex" 
            gap="12px" 
            drag="x" 
            dragConstraints={{ left: sliderLeftConstraint, right: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            animate={{ x: translateX }}
            onUpdate={handleDragUpdate}
        >
            {
                filterItems.map((filters, index) => (
                    <VStack key={index} className="filter-card" gap={{ xl: "12px", base: "10px" }} display="flex" flexDirection="column" alignItems="stretch" justifyContent="stretch" width={`280px`}>
                        {
                            filters.map(({ title, filter, image }) => (
                                <Box
                                    key={title}
                                    width="100%"
                                    flex="1"
                                    position="relative"
                                    borderRadius="20px"
                                    overflow="hidden"
                                    as={Link}
                                    className="group"
                                    href={`/search/?${filter}&transaction_type=${transactionType}`}
                                    zIndex={0}
                                >
                                    <Box position="absolute" top="0" left="0" zIndex={0} width="100%" height="100%"  _groupHover={{ transform: "scale(1.05)" }} transition="0.3s">
                                        <Image src={image} alt={`${title} background`} objectFit="cover" fill />
                                    </Box>
                                    <VStack
                                        zIndex={0}
                                        position="relative"
                                        height="100%"
                                        width="100%"
                                        padding={{ xl: "28.71px 14.35px", base: "21px 10px" }}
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
                                        <Text position="relative" color="White" fontSize={{ xl: "22.73px", md: "15px", base: "19px" }} lineHeight="130$" fontWeight="600">{title}</Text>
                                    </VStack>
                                </Box>
                            ))
                        }
                    </VStack>
                ))
            }
        </MotionBox>
    )
}