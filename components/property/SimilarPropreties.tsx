import { fetchSimilarListings } from "@/app/api/listings";
import { PropertyType } from "@/utils/types/property";
import { Box, Center, Heading, Skeleton, Stack } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { PropertyGrid } from "./PropertyGrid";
import EmptyListing from "./EmptyListings";



export default function SimilarProperties({ propertyId }: { propertyId: string }) {

    const { isFetching, data } = useQuery<{results: PropertyType[]}>({
        queryKey: ["similar_listing_details"],
        queryFn: () => fetchSimilarListings(propertyId)
    });

    return (
        <Stack width="100%" alignItems="flex-start" pt={{ md: "80px", base: "40px" }} px={{ md: "0", base: "20px" }} pb="50px" gap={{ md: "40px", base: "24px" }}>
            {
                isFetching ?
                    <Skeleton width={{ md: "30%", base: "40%" }} minWidth="200px" rounded="16px" height={{ lg: "40px", md: "32px", base: "24px" }} /> :
                    <Heading
                        fontWeight={`700`}
                        fontSize={{ lg: "40px", md: "32px", base: "20px" }}
                        lineHeight={`130%`}
                        letterSpacing={`0%`}
                        textAlign={`center`}
                        color="#1E1E1E"
                    >Similar homes you might like</Heading>
            }
            <Box width="100%">
                {
                    isFetching || Boolean(data?.results?.length) ?
                        <PropertyGrid isLoading={isFetching} properties={data?.results?.slice(0, 6)} /> :
                        <Center width="100%" height="480px">
                            <EmptyListing />
                        </Center>
                }
            </Box>
        </Stack>

    )
}