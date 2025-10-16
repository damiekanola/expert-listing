import { Center, Grid, GridItem, Text } from "@chakra-ui/react";
import { AmenityIcon } from "./AmenityIcon";


export default function ListingAmenities({ amenities, hideAvailableText }: { amenities?: string[], hideAvailableText?: boolean; }) {
    return (
        <Grid gridTemplateColumns={{ md: "repeat(2, 1fr)", base: "1fr" }} width="100%" columnGap="20px" rowGap="18px">
            {
                amenities?.map((value) => (
                    <GridItem key={value} gap="8px" display="flex" justifyContent="flex-start" alignItems="center" color="Grey.20">
                        <Center width="22px" minWidth="22px" height="22px">
                            <AmenityIcon type={value} baseColor="Grey.20" boxSize="18px" width="18px" height="18px" />
                        </Center>
                        <Center flex="1" justifyContent="flex-start" minHeight="22px">
                            <Text color="Grey.20" fontSize="16px" fontWeight="400" lineHeight="130%" letterSpacing="2%">
                                {
                                    /kitchen/i.test(value) ?
                                        "Fully equipped kitchen" :
                                        /pool/i.test(value) ?
                                            "Private swimming pool" :
                                            /garden/i.test(value) ?
                                                "Garden & patio" :
                                                /(park|garage)/i.test(value) ?
                                                    "Parking garage available" :
                                                    /view/i.test(value) ?
                                                        "Ocean view" :
                                                        /security/i.test(value) ?
                                                            "24/7 security" :
                                                            /smart/i.test(value) ?
                                                                "Smart home system" :
                                                                `${value?.substring(0, 1)?.toUpperCase()}${value?.substring(1,)}${!hideAvailableText ? " available" : ""}`
                                }
                            </Text>
                        </Center>
                    </GridItem>
            ))
            }
        </Grid>
    )
}