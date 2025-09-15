import { Box, Heading, VStack } from "@chakra-ui/react";
import { PropertyGrid } from "../property/PropertyGrid";
import { useQuery } from "@tanstack/react-query";
import { useContext, useMemo } from "react";
import { CustomerContext } from "@/app/context";
import { fetchListings } from "@/app/api/listings";



export default function FeaturedProperties() {
    const { type: transactionType } = useContext(CustomerContext);
    const { data, isLoading } = useQuery({
        queryFn: () => fetchListings('', `transaction_type=${transactionType}`),
        queryKey: ['fetch_listings']
    });
    const properties = useMemo(() => data?.results?.slice(0, 6), [data]);

    return (
        <Box display={{ xl: "block", base: "none" }} px="80px" py="64px" bg="#F4F4F4">
            <VStack alignItems="flex-start" gap="40px">
                <Heading fontSize="48px" fontWeight="600" lineHeight="130%" color="Grey.2">Featured Properties</Heading>
                <Box width="100%">
                    <PropertyGrid properties={properties} isLoading={isLoading} />
                </Box>
            </VStack>
        </Box>
    )
}