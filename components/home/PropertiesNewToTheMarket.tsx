import { Box, Heading, VStack } from "@chakra-ui/react";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchListings } from "@/app/api/listings";
import { CarouselPages, ListingsCarousel } from "./TrendingProperties";
import { useGetScrollPages } from "@/utils/hooks/useGetScrollPages";
import { PropertyType } from "@/utils/types/property";



export default function PropertiesNewToTheMarket ({ transactionType }: { transactionType: string }) {
    const { isFetching, data } = useQuery({
        queryKey: ["listings", transactionType],
        queryFn: () => fetchListings("", `transaction_type=${transactionType}`),
    });
    const properties = useMemo(() => {
        if (!data || !data?.results?.length) return retrieveSavedProperties(`propertiesNewToTheMarket${transactionType}`);
        else {
            savePropertiesToLocalStorage(data.results?.slice(0, 6), `propertiesNewToTheMarket${transactionType}`);
            return data.results?.slice(0, 6)
        }
    }, [data, transactionType]);
    const { pages, page, handleDragUpdate, translateX, moveCarousel } = useGetScrollPages({ containerSelector: '#new-to-the-market-container', contentSelector: '#new-to-the-market', dependencies: [transactionType, isFetching, data] });

    return (
        <Box key={transactionType} bg="#FCFCFC" width="100%" padding={{ md: "64px 80px", base: "60px 15px 44px" }} display={{ md: "none", base: "block" }}>
            <VStack width="100%" maxWidth="1360px" mx="auto" alignItems="flex-start" gap={{ xl: "40px", base: "24px" }}>
                <Heading fontSize={{ xl: "48px", base: "23px" }} lineHeight="130%" fontWeight="600" color="Grey.2">New to the market</Heading>
                <VStack width="100%" alignItems="flex-start" gap="24px">
                    <ListingsCarousel handleDragUpdate={handleDragUpdate} pages={pages} properties={properties} isLoading={!Boolean(properties.length) && isFetching} translateX={translateX} containerId="new-to-the-market-container" listsId="new-to-the-market" />
                    <CarouselPages pages={pages} page={page} selectPage={moveCarousel} />
                </VStack>
            </VStack>
        </Box>
    );
};

export function savePropertiesToLocalStorage (properties: PropertyType[], fieldname = "properties") {
    const stringifiedProperties = JSON.stringify(properties);
    localStorage.setItem(fieldname, stringifiedProperties);
}

export function retrieveSavedProperties(fieldname = "properties"): PropertyType[] {
    try {
        const savedPropertiesString = localStorage.getItem(fieldname);
        if (!savedPropertiesString) return [];
        const propertiesArray = JSON.parse(savedPropertiesString);

        return Array.isArray(propertiesArray) ? propertiesArray : [];
    } catch (error) {
        console.error((error as Error).message)
        return [];
    }
} 