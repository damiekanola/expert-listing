import { Box, Heading, VStack } from "@chakra-ui/react";
import { PropertyGrid } from "../property/PropertyGrid";
import { useQuery } from "@tanstack/react-query";
import { useContext, useMemo } from "react";
import { CustomerContext } from "@/app/context";
import { fetchListings } from "@/app/api/listings";
import { useGetScrollPages } from "@/utils/hooks/useGetScrollPages";
import { CarouselPages, ListingsCarousel } from "./TrendingProperties";
import { PropertyType } from "@/utils/types/property";
import { retrieveSavedProperties, savePropertiesToLocalStorage } from "./PropertiesNewToTheMarket";



export default function FeaturedProperties() {
    const { type: transactionType } = useContext(CustomerContext);
    
    const { data, isFetching } = useQuery({
        queryFn: () => fetchListings('', `transaction_type=${transactionType}`),
        queryKey: ['fetch_listings', transactionType]
    });
    const properties = useMemo(() => {
        if (!data || !data?.results?.length) return retrieveSavedProperties(`featuredProperties${transactionType}`);
        else {
            savePropertiesToLocalStorage(data.results?.slice(0, 6), `featuredProperties${transactionType}`);
            return data.results?.slice(0, 6);
        }
    }, [data, transactionType]);

    if (!properties.length && !isFetching) return;

    return (
        <Box key={transactionType} width="100%">
            <Box display={{ md: "block", base: "none" }} px={{ xl: "80px", lg: "40px", base: "24px" }} pt={{ lg: "64px", base: "32px" }} pb={{ lg: "64px", base: "54px" }} bg="#F4F4F4">
                <VStack alignItems="flex-start" width="100%" mx="auto" maxWidth="1360px" gap="40px">
                    <Heading fontSize="48px" fontWeight="600" lineHeight="130%" color="Grey.2">Featured Properties</Heading>
                    <Box width="100%">
                        <PropertyGrid properties={properties} isLoading={isFetching && !Boolean(properties.length)} />
                    </Box>
                </VStack>
            </Box>
            <MobileFeaturedProperties properties={properties} isLoading={isFetching && !Boolean(properties.length)} />
        </Box>
    );
};


export function MobileFeaturedProperties({ properties, isLoading }: { properties?: PropertyType[], isLoading?: boolean }) {
    const { pages, page, translateX, moveCarousel, selectPage } = useGetScrollPages('#featured-properties-container', '#featured-properties', properties, isLoading);

    return (
        <Box bg="#FCFCFC" width="100%" padding={{ xl: "64px 80px", base: "60px 15px" }} display={{ md: "none", base: "block" }}>
            <VStack width="100%" maxWidth="1360px" mx="auto" alignItems="flex-start" gap="24px">
                <Heading fontSize={{ xl: "48px", base: "23px" }} lineHeight="130%" fontWeight="600" color="Grey.2">Featured Properties</Heading>
                <VStack width="100%" alignItems="flex-start" gap="24px">
                    <ListingsCarousel selectPage={selectPage} pages={pages} properties={properties} isLoading={isLoading} translateX={translateX} containerId="featured-properties-container" listsId="featured-properties" />
                    <CarouselPages pages={pages} page={page} selectPage={moveCarousel} />
                </VStack>
            </VStack>
        </Box>
    );
}