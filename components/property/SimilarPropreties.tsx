import { fetchListingDetails } from "@/app/api/listings";
import { PropertyType } from "@/utils/types/property";
import { Box, Center, Heading, Stack } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { PropertyGrid } from "./PropertyGrid";
import EmptyListing from "./EmptyListings";



export default function SimilarProperties({ propertyId }: { propertyId: string }) {

    const { isLoading: isLoadingSimilarPropertiesLoading, data: similarPropertiesData } = useQuery<{results: PropertyType[]}>({
        queryKey: ["similar_listing_details"],
        queryFn: () => fetchListingDetails(propertyId)
    });

    return (
        <Stack width="100%" alignItems="flex-start" pt={{ md: "80px", base: "40px" }} px={{ md: "0", base: "20px" }} pb="50px" gap={{ md: "40px", base: "24px" }}>
        <Heading
            fontWeight={`600`}
            fontSize={{ lg: "40px", md: "32px", base: "20px" }}
            lineHeight={`130%`}
            letterSpacing={`0%`}
            textAlign={`center`}
            color="#1E1E1E"
        >Similar homes you might like</Heading>
        <Box width="100%">
            {
            Boolean(similarPropertiesData?.results?.length) ?
                <PropertyGrid isLoading={isLoadingSimilarPropertiesLoading} properties={similarPropertiesData?.results} /> :
                <Center width="100%" height="480px">
                    <EmptyListing />
                </Center>
            }
        </Box>
        </Stack>

    )
}