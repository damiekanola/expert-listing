import { HTMLChakraProps, Image, Text, VStack } from "@chakra-ui/react";
import Link from "next/link";


export default function EmptyListing({ ...containerStyling }: HTMLChakraProps<"div">) {

    return (
        <VStack {...containerStyling} gap="8px">
            <Image src="/images/icons/Home.png" alt="No listings found image" width="95px" height="auto" objectFit="contain" />
            <Text mt="8px" color="text.1" fontSize="24px" fontWeight="600" lineHeight="100%">Nothing found</Text>
            <Text textAlign="center" fontSize="16px" fontWeight="400" maxWidth="40ch" color="Grey.20">
                <Text lineHeight="150%">Try adjusting your filters to see more results.</Text>
                <Text lineHeight="140%">Prefer to wait? <Text as={Link} href="/search" color="Green.2" textDecoration="underline">Be the first to know</Text> when a matching property is listed.</Text>
            </Text>
        </VStack>
    )
}