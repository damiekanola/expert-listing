import { Box, Center, Grid, GridItem, HStack } from "@chakra-ui/react";
import { ExpertListingLogo } from "../assets";
import { LuMenu } from "react-icons/lu";
import { NavbarMenu } from "../layout/Navbar/NavbarMenu";


export default function HomeHeader({ stickyNav }: { stickyNav: boolean }) {

    return (
        <>
        <DesktopHeader stickyNav={stickyNav} />
        <MobileHeader />
        </>
    )
};

function DesktopHeader({ stickyNav }: { stickyNav: boolean }) {
    return (
        <Box
            color="White"
            position="sticky"
            zIndex={15}
            px={{ xl: "80px", base: "40px" }}
            top="0"
            left="0"
            width="100%"
            transition="0.3s"
            display={{ xl: "block", base: "none" }}
            background={
            stickyNav
                ? `Green.1`
                : 'linear-gradient(360deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 100%)'
            }
        >
            <Grid
                maxWidth="1360px"
                my="0"
                mx="auto"
                w="100%"
                height="88px"
                p="0"
                gap="30px"
                transition=".5s"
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
                <Center h="40px" px="18px" bg={stickyNav ? 'White' : 'Green.1'} color={stickyNav ? 'Green.1' : 'White'} rounded="full" fontSize="16px" fontWeight="500">Sign in</Center>
            </GridItem>
            </Grid>
        </Box>
    )
}

function MobileHeader() {

    return (
        <Box display={{ xl: 'none', base: 'block' }}>
            <HStack justify="space-between" align="center" gap="24px" width="100%" height="48px" bg="background.2" px="24px">
                <ExpertListingLogo height="17px" />
                <Center role="button" width="24px" height="24px">
                    <LuMenu size={16} />
                </Center>
            </HStack>
        </Box>
    )
}