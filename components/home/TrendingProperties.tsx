import { Box, Button, Heading, HStack, Skeleton, VStack } from "@chakra-ui/react";
import {dummy_properties} from '@/utils/data/property';
import { PropertyType } from "@/utils/types/property";
import { useContext, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { customerContext } from "@/app/context";
import { useQuery } from "@tanstack/react-query";
import { fetchListings } from "@/app/api/listings";
import PropertyCard from "../property/card/PropertyCard";


const MotionBox = motion(HStack);

type ListingsCarouselProps = { 
    translateX?: number;
    properties?: PropertyType[];
    renderButtons?: boolean;
    cardStyling?: {[key: string]: any};
    wrapperStyling?: {[key: string]: any};
    isLoading?: boolean;
    isError?: boolean;
};



export default function TrendingProperties () {
    const { type: transactionType } = useContext(customerContext);
    const [pages, setPages] = useState<number[]>([]);
    const [page, setPage] = useState(0);
    const translateX = useMemo(() => pages[page], [page, pages]);

    const { isLoading, data } = useQuery({
        queryKey: ["listings"],
        queryFn: () => fetchListings("", `transaction_type=${transactionType}`),
    });

    const selectTranslation = (index: number) => {
        setPage(index);
    };

    useEffect(() => {
        const container = document.getElementById('property-cards-container');
        const propertyCardsElement = document.getElementById("property-cards");

        if (!container || !propertyCardsElement) return;

        const contWidth = container.offsetWidth;
        const propertiesWidth = propertyCardsElement.offsetWidth;

        if (propertiesWidth <= contWidth) {
            alert(`${propertiesWidth} ${contWidth}`);
            return;
        }
        const widths = Array.from({ length: Math.ceil(propertiesWidth / contWidth) }, () => contWidth);
        widths[widths.length - 1] = propertiesWidth % contWidth || contWidth;
        widths[0] = 0
        const carouselPages = widths.reduce((arr, a, i) => [...arr, -a + arr[i]], [0]).slice(1,)
        setPages(carouselPages);
    }, [data]);

    return (
        <Box bg="#F4F4F4" width="100%" padding="64px 80px">
            <VStack width="100%" alignItems="flex-start" gap="40px">
                <Heading fontSize="48px" fontWeight="600" color="Gray.2">Trending Properties</Heading>
                <VStack width="100%" alignItems="flex-start" gap="24px">
                    <ListingsCarousel properties={data?.results} isLoading={isLoading} translateX={translateX} />
                    <CarouselPages pages={pages} page={page} selectPage={selectTranslation} />
                </VStack>
            </VStack>
        </Box>
    );
};

export function ListingsCarousel({ isLoading, properties, translateX = 0, cardStyling = {}, wrapperStyling = {} }: ListingsCarouselProps) {
    const propertiesList = properties || dummy_properties;
    const [containerWidth, setContainerWidth] = useState(0);

    useEffect(() => {
        const container = document.getElementById('property-cards-container');

        if (!container) return;
        setContainerWidth(container.offsetWidth);
    }, []);

    return (
        <Box id="property-cards-container" width={`${containerWidth}px`} minWidth="100%" overflow="hidden">
            <MotionBox id="property-cards" width="fit-content" animate={{ translateX }} gap="16px" justifyContent="flex-start" alignItems="stretch" as="ul" {...wrapperStyling}>
                {
                    isLoading ?
                        [1, 2, 3, 4].map((item) => (
                            <Skeleton flex="1" minWidth="340px" minHeight="100%" key={item} rounded="24px" />
                        )) :
                        propertiesList.map((data) => (
                            <PropertyCard key={data.id} data={data} {...cardStyling} />
                        ))
                }
            </MotionBox>
        </Box>
    )
};

function CarouselPages({ pages, page, selectPage }: { pages: number[], page: number, selectPage: (index: number) => void }) {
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