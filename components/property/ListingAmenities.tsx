import { Grid, GridItem, Text } from "@chakra-ui/react";
import { AmenityIcon } from "./AmenityIcon";


export default function ListingAmenities({ amenities }: { amenities?: string[] }) {
    return (
        <Grid gridTemplateColumns="repeat(2, 1fr)" width="100%" columnGap="20px" rowGap="24px">
            {
            amenities?.map((value) => (
                <GridItem key={value} gap="8px" display="flex" justifyContent="flex-start" alignItems="center" color="Grey.20">
                <AmenityIcon type={value} baseColor="Grey.20" />
                <Text color="Grey.20" fontSize="16px" fontWeight="400" lineHeight="140%">
                    {
                        value === 'kitchen' ?
                            "Fully equipped kitchen" :
                            value === 'pool' ?
                            "Private swimming pool" :
                            value === 'garden' ?
                                "Garden & patio" :
                                value === "parking" ?
                                "Parking garage available" :
                                value === "security" ?
                                    "Smart home system" :
                                    value === "view" ?
                                    "Home office space" :
                                    value === "home_office" ?
                                        "24/7 security" :
                                        value === "smart_home" ?
                                        "Smart home system" :
                                        `${value.substring(0, 1).toUpperCase()}${value.substring(1,)} available`
                    }
                </Text>
                </GridItem>
            ))
            }
        </Grid>
    )
}