import { Box, Center, Grid, GridItem } from "@chakra-ui/react";
import { ExpertListingLogo } from "../assets";
import { NavbarMenu } from "../layout/Navbar/NavbarMenu";


export default function HomeHeader({ stickyNav }: { stickyNav: boolean }) {

    return (
        <Box
            color="#FFFFFF"
            position="sticky"
            zIndex={15}
            px="80px"
            top="0"
            left="0"
            width="100%"
            transition="0.3s"
            background={
            stickyNav
                ? `Green.1`
                : 'linear-gradient(360deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 100%)'
            }
        >
            <Grid
            maxW={`1360px`}
            mx="auto"
            w="100%"
            height="88px"
            m="0"
            p="0"
            gap="30px"
            transition={`.5s`}
            gridTemplateColumns="1fr auto 1fr"
            >
            <GridItem display="flex" alignItems="center" justifyContent="flex-start">
                <ExpertListingLogo height={`17px`} />
            </GridItem>
            <GridItem display="flex" alignItems="center" justifyContent="center">
                <NavbarMenu />
            </GridItem>
            <GridItem display="flex" alignItems="center" justifyContent="flex-end">
                <Center h="40px" px="12px" rounded="full" fontSize="16px" fontWeight="500">List your Property</Center>
                <Center h="40px" px="18px" bg={stickyNav ? '#FFFFFF' : 'Green.1'} color={stickyNav ? 'Green.1' : '#FFFFFF'} rounded="full" fontSize="16px" fontWeight="500">Sign in</Center>
            </GridItem>
            </Grid>
        </Box>
    )
}