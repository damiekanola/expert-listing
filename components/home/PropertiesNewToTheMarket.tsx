import { Box, Heading, VStack } from "@chakra-ui/react";
import { useContext, useEffect, useMemo, useState } from "react";
import { CustomerContext } from "@/app/context";
import { useQuery } from "@tanstack/react-query";
import { fetchListings } from "@/app/api/listings";
import { CarouselPages, ListingsCarousel } from "./TrendingProperties";



export default function PropertiesNewToTheMarket () {
    const { type: transactionType } = useContext(CustomerContext);
    const [pages, setPages] = useState<number[]>([]);
    const [page, setPage] = useState(0);
    const translateX = useMemo(() => pages[page], [page, pages]);

    const { isLoading, data, refetch } = useQuery({
        queryKey: ["listings"],
        queryFn: () => fetchListings("", `transaction_type=${transactionType}`),
    });

    const selectTranslation = (index: number) => {
        setPage(index);
    };

    useEffect(() => {
        refetch();
    }, [transactionType]);

    useEffect(() => {
        const container = document.getElementById('property-cards-container');
        const propertyCardsElement = document.getElementById("property-cards");

        if (!container || !propertyCardsElement) return;

        const containerWidth = container.offsetWidth;
        const propertiesWidth = propertyCardsElement.offsetWidth;

        if (propertiesWidth <= containerWidth) return;
        const widths = Array.from({ length: Math.ceil(propertiesWidth / containerWidth) }, () => containerWidth);
        widths[widths.length - 1] = propertiesWidth % containerWidth || containerWidth;
        widths[0] = 0;
        const carouselPages = widths.reduce((arr, a, i) => [...arr, -a + arr[i]], [0]).slice(1,)
        setPages(carouselPages);
    }, [data]);

    return (
        <Box bg="#FCFCFC" width="100%" padding={{ xl: "64px 80px", base: "60px 15px 44px" }} display={{ xl: "none", base: "block" }}>
            <VStack width="100%" maxWidth="1360px" mx="auto" alignItems="flex-start" gap={{ xl: "40px", base: "24px" }}>
                <Heading fontSize={{ xl: "48px", base: "23px" }} lineHeight="130%" fontWeight="600" color="Grey.2">New to the market</Heading>
                <VStack width="100%" alignItems="flex-start" gap="24px">
                    <ListingsCarousel properties={data?.results} isLoading={isLoading} translateX={translateX} />
                    <CarouselPages pages={pages} page={page} selectPage={selectTranslation} />
                </VStack>
            </VStack>
        </Box>
    );
};