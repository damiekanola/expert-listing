
import { CustomerContext } from "@/app/context";
import { IMAGE_BUCKET_URL } from "@/utils/data";
import { Box, Button, Heading, Text, VStack } from "@chakra-ui/react";
import { motion, ResolvedValues } from "framer-motion";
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
            filter: "longitude=3.3792&latitude=3.3792&location=Lagos",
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
            filter: "status=off-plan-properties",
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
            filter: "longitude=3.3792&latitude=3.3792&location=Lagos",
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


export function ListingsYoullLove() {
    const { type: customerType } = useContext(CustomerContext);

    const filters = useMemo(() => customerType === "sale" ? FILTERS_1 : FILTERS_2, [customerType]);
    const [pages, setPages] = useState<number[]>([]);
    const [page, setPage] = useState(0);

    // const translateX = useMemo(() => pages[page] || 0, [pages, page]);

    const nextPage = () => {
        if (page < (pages.length - 1)) setPage(page + 1);
    };
    const prevPage = () => {
        if (page > 0) setPage(page - 1);
    };
    const handleDragUpdate = (latest: ResolvedValues) => {
        const absPages = pages.map((page) => Math.abs(page))
        const xValue = Math.max(0, Math.min(pages[pages.length -1 ], Math.abs(Number(latest.x))));
        const currentPageIndex = absPages.findIndex((page, index) => (xValue >= (absPages[index - 1] || 0)) && xValue <= page)

        setPage(currentPageIndex)
    }

    useEffect(() => {
        
        setPage(0);
        setPages([]);
        const filterGridContainer = document.getElementById("listing-filter-grid-container");
        const filterGrid = document.getElementById("listing-filter-grid");
        const filterCards = (document.getElementsByClassName('filter-card') as HTMLCollectionOf<HTMLElement>);

        if (!filterGrid || !filterGridContainer || !filterCards.length) return;
        const filterGridContainerWidth = filterGridContainer.offsetWidth;

        const minColumnWidth = 280;
        const columns = Math.max(2, Math.min(4, Math.floor(filterGridContainerWidth/ minColumnWidth)));
        const gap = filterGridContainerWidth <= 800 ? 10 : 12;
        const columnWidth = Math.max(minColumnWidth, (filterGridContainerWidth / columns) - (gap * (columns - 1)));
        
        filterGrid.style.gap = `${gap}px`;

        for(let i = 0; i < filterCards.length; i++) {
            filterCards[i].style.width = `${columnWidth}px`;
        };
        
        if (!gap && !columnWidth) return;

        const arrayLength = Math.ceil(filterGrid.offsetWidth / filterGridContainerWidth);
        
        if (arrayLength <= 1) return;

        const widths = Array.from({ length: arrayLength }, () => filterGridContainerWidth + gap);
        widths[0] = 0;
        widths[widths.length - 1] = filterGrid.offsetWidth % filterGridContainerWidth;
        const newPages = widths.reduce((arr, a, i) => [...arr, a - arr[i]], [0]).slice(1, );
        setPages(newPages);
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
                    display={{ xl: page <= 0 ? "none" : "flex", base: "none" }}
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
                    display={{ xl: page >= (pages.length - 1) ? "none" : "flex", base: "none" }}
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
                <VStack id="listing-filter-grid-container" alignItems="flex-start" width="100%" overflow="hidden" gap={{ xl: "24px", base: "12px" }}>
                    <FiltersGrid filterItems={filters} translateX={0} handleDragUpdate={handleDragUpdate} />
                    <Box width="100%" display="flex" flexWrap="wrap" alignItems="center" justifyContent="center" gap="4px">
                        {
                            pages.map((_, index) => (
                                <MotionBox 
                                    key={index}
                                    onClick={() => setPage(index)}
                                    layout
                                    role="button"
                                    display="block"
                                    bg={index === page ? 'Green.2' : 'rgba(0, 0, 0, 0.16)'}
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

const MotionBox = motion(Box)

function FiltersGrid({ filterItems, translateX, handleDragUpdate }: { filterItems: FilterType[][], translateX: number, handleDragUpdate: (latest: ResolvedValues) => void }) {

    const [sliderLeftConstraint, setSliderLeftConstraint] = useState(0);

    useEffect(() => {
        const filterGridContainer = document.getElementById('listing-filter-grid-container');
        const filterGrid = document.getElementById("listing-filter-grid");
        if (!filterGrid || !filterGridContainer) return;
        setSliderLeftConstraint(filterGridContainer.offsetWidth - filterGrid.offsetWidth);
    }, []);
    
    return (
        <MotionBox 
            width="fit-content" 
            id="listing-filter-grid" 
            height={{ xl: "480px", base: "402px" }} 
            display="flex" 
            gap="12px" 
            drag="x" 
            dragConstraints={{ left: sliderLeftConstraint, right: 0 }}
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
                                        <Text position="relative" color="White" fontSize={{ xl: "22.73px", base: "19px" }} lineHeight="130$" fontWeight="600">{title}</Text>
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