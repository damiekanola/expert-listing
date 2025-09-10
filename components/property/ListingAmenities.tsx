import { Grid, GridItem, Text } from "@chakra-ui/react";
import { GardenIcon, HomeOfficeIcon, KitchenIcon, OceanViewIcon, PoolIcon, SecurityIcon, SmartHomeIcon, TwoCarGarageIcon } from "../assets/property/amenities";
import { BsPatchCheck } from "react-icons/bs";



export default function ListingAmenities({ amenities }: { amenities?: string[] }) {
    return (
        <Grid gridTemplateColumns="repeat(2, 1fr)" width="100%" columnGap="20px" rowGap="24px">
            {
            amenities?.map((value) => (
                <GridItem key={value} gap="8px" display="flex" justifyContent="flex-start" alignItems="center" color="Grey.20">
                {
                    value === 'kitchen' ?
                    <KitchenIcon /> :
                    value === 'pool' ?
                        <PoolIcon />:
                        value === 'garden' ?
                        <GardenIcon />:
                        value === "parking" ?
                            <TwoCarGarageIcon /> :
                            value === "security" ?
                            <SecurityIcon /> :
                            value === "view" ?
                                <OceanViewIcon /> :
                                value === "home_office" ?
                                    <HomeOfficeIcon /> :
                                    value === "smart_home" ?
                                    <SmartHomeIcon /> :
                                        <BsPatchCheck size={20} width="20px" />
                }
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