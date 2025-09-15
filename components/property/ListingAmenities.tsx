import { Grid, GridItem, Text } from "@chakra-ui/react";
import { AmenityIcon } from "./AmenityIcon";


export default function ListingAmenities({ amenities }: { amenities?: string[] }) {
    return (
        <Grid gridTemplateColumns={{ xl: "repeat(2, 1fr)", base: "1fr" }} width="100%" columnGap="20px" rowGap="24px">
            {
                amenities?.map((value) => (
                    <GridItem key={value} gap="8px" display="flex" justifyContent="flex-start" alignItems="center" color="Grey.20">
                        <AmenityIcon type={value} baseColor="Grey.20" />
                        <Text color="Grey.20" fontSize="16px" fontWeight="400" lineHeight="140%">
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
                                                            `${value?.substring(0, 1)?.toUpperCase()}${value?.substring(1,)} available`
                            }
                        </Text>
                    </GridItem>
            ))
            }
        </Grid>
    )
}