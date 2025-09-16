import { Box, Button, Center, Heading, HStack, HTMLChakraProps, Skeleton, VStack } from "@chakra-ui/react";
import {dummy_properties} from '@/utils/data/property';
import { PropertyType } from "@/utils/types/property";
import { useContext, useEffect, useState } from "react";
import { motion, PanInfo } from "framer-motion";
import { CustomerContext } from "@/app/context";
import { useQuery } from "@tanstack/react-query";
import { fetchListings } from "@/app/api/listings";
import PropertyCard from "../property/card/PropertyCard";
import EmptyListing from "../property/EmptyListings";
import { useGetScrollPages } from "@/utils/hooks/useGetScrollPages";

type ListingsCarouselProps = { 
    translateX?: number;
    properties?: PropertyType[];
    renderButtons?: boolean;
    cardStyling?: HTMLChakraProps<"div">;
    wrapperStyling?: HTMLChakraProps<"div">;
    loaderWrapperStyling?: HTMLChakraProps<"div">;
    isLoading?: boolean;
    isError?: boolean;
    isUnit?: boolean;
    containerId?: string;
    listsId?: string;
    selectPage?: (index: number) => void;
    pages?: number[];
};


const MotionBox = motion(HStack);


export default function TrendingProperties () {
    const { type: transactionType } = useContext(CustomerContext);
    const { isLoading, data, refetch } = useQuery({
        queryKey: ["listings"],
        queryFn: () => fetchListings("", `transaction_type=${transactionType}`),
    });

    const { pages, page, selectPage, translateX, moveCarousel } = useGetScrollPages('#property-cards-container', '#property-cards', isLoading, data, transactionType);

    useEffect(() => {
        refetch();
    }, [transactionType]);

    return (
        <Box bg="#F4F4F4" width="100%" padding={{ xl: "64px 80px", base: "60px 15px 44px" }} display={{ xl: "none", base: "block" }}>
            <VStack width="100%" maxWidth="1360px" mx="auto" alignItems="flex-start" gap={{ xl: "40px", base: "24px" }}>
                <Heading fontSize={{ xl: "48px", base: "23px" }} lineHeight="130%" fontWeight="600" color="Grey.2">Trending Properties</Heading>
                <VStack width="100%" alignItems="flex-start" gap="24px">
                    <ListingsCarousel selectPage={selectPage} pages={pages} properties={data?.results} isLoading={isLoading} translateX={translateX} />
                    <CarouselPages pages={pages} page={page} selectPage={moveCarousel} />
                </VStack>
            </VStack>
        </Box>
    );
};

export function ListingsCarousel({ selectPage, pages, isLoading, isUnit, properties, translateX = 0, cardStyling = {}, wrapperStyling = {}, loaderWrapperStyling={}, containerId = "property-cards-container", listsId = "property-cards" }: ListingsCarouselProps) {
    const propertiesList = properties || dummy_properties;
    const [containerWidth, setContainerWidth] = useState(0);
    const [leftConstraint, setLeftConstraint] = useState(0);

    const handleDragEnd = (event: PointerEvent, info: PanInfo) => {
        if (!event || !Array.isArray(pages)) return;

        const absPages = pages.map((page) => Math.abs(page))
        const xValue = Math.max(0, Math.min(pages[pages.length -1 ], Math.abs(Number(info.point.x))));
        const currentPageIndex = absPages.findIndex((page, index) => (xValue >= (absPages[index - 1] || 0)) && xValue <= page)

        console.log(info.point.x, info.point);

        if (typeof currentPageIndex === 'number' && selectPage) selectPage(currentPageIndex);
    }

    useEffect(() => {
        const container = document.getElementById(containerId);

        if (!container) return;
        setContainerWidth(container.offsetWidth);
    }, []);

    useEffect(() => {
        const propertiesContainerElement = document.getElementById(containerId);
        const propertiesElement = document.getElementById(listsId);

        if(!propertiesContainerElement || !propertiesElement) return;

        setLeftConstraint(Math.min(0, (propertiesContainerElement.offsetWidth - propertiesElement.offsetWidth)));
    }, [isLoading, properties]);

    return (
        <Box id={containerId} width={`${containerWidth}px`} minWidth="100%" overflow="hidden">
            {
                isLoading ?
                    <HStack gap="12px" width="100%" height="360px" {...loaderWrapperStyling}>
                        {
                            [1, 2, 3, 4].map((item) => <Skeleton flex="1" minWidth="340px" minHeight="100%" key={item} rounded="24px" />)
                        }
                    </HStack> :
                    Boolean(propertiesList.length) ?
                        <Box {...wrapperStyling}>
                            <MotionBox 
                                id={listsId}
                                width="fit-content" 
                                drag="x" 
                                dragConstraints={{ right: 0, left: leftConstraint }}
                                onDragEnd={handleDragEnd}
                                animate={{ translateX }}
                                gap="16px" 
                                justifyContent="flex-start" 
                                alignItems="stretch" 
                                as="ul"
                            >
                                {
                                    propertiesList.map((data) => (
                                        <PropertyCard key={data.id} data={data} isUnit={isUnit} {...cardStyling} />
                                    ))
                                }
                            </MotionBox>
                        </Box> :
                        <Center width="100%" height="400px">
                            <EmptyListing />
                        </Center>
            }
        </Box>
    )
};

export function CarouselPages({ pages, page, selectPage }: { pages: number[], page: number, selectPage: (index: number) => void }) {
    return (
        <HStack width="100%" alignItems="center" justifyContent="center" gap="4px">
            {
                pages.map((_, index) => (
                    <Button 
                        onClick={() => selectPage(index)} 
                        variant="unstyled" 
                        key={index} 
                        height="10px" 
                        rounded="full" 
                        minWidth={index === page ? '40px' : '10px'} 
                        backgroundColor={index === page ? 'Green.2' : 'rgba(0, 0, 0, 0.16)'} 
                    />
                ))
            }
        </HStack>
    )
};