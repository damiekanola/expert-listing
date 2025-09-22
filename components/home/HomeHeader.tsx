import { Box, Center, Grid, GridItem, HStack, Icon, List, ListItem, Text, VStack } from "@chakra-ui/react";
import { ExpertListingLogo } from "../assets";
import { LuMenu } from "react-icons/lu";
import { NavbarMenu, NavbarTabletMenu } from "../layout/Navbar/NavbarMenu";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import Link from "next/link";
import SignInAuth from "../auth";

const NAV_LINKS = [
    { title: "Rent", value: "rent", href: "/search" },
    { title: "Buy", value: "sale", href: "/search" },
    { title: "Commercial", value: "commercial", href: "/search" },
    { title: "Snugging", value: "snagging", href: "/#snagging-card" },
];

export default function HomeHeader({ stickyNav }: { stickyNav: boolean }) {

    return (
        <>
            <DesktopHeader stickyNav={stickyNav} />
            <MobileHeader headerIsSticky />
        </>
    )
};

function DesktopHeader({ stickyNav }: { stickyNav: boolean }) {
    const [isDisplayingMenu, setIsDisplayingMenu] = useState(false);
    const openMenu = () => {
        setIsDisplayingMenu(true);
    };
    const closeMenu = () => {
        setIsDisplayingMenu(false);
    };

    return (
        <Box width="100%" position="sticky" top="0" left="0" height="88px" zIndex={isDisplayingMenu ? 4 : 2}>
            <Box
                color={isDisplayingMenu ? "Grey.2" : "White"}
                zIndex={2}
                px={{ xl: "80px", lg: "40px", base: "24px" }}
                width="100%"
                transition="0.3s"
                display={{ md: "block", base: "none" }}
                background={
                    isDisplayingMenu ?
                        "background.2" :
                        stickyNav
                            ? `Green.1`
                            : 'transparent'
                }
            >
                <Grid
                    maxWidth="2000px"
                    my="0"
                    mx="auto"
                    w="100%"
                    height="88px"
                    p="0"
                    gap="30px"
                    transition=".5s"
                    gridTemplateColumns={{ lg: "1fr auto 1fr", base: "repeat(2, 1fr)" }}
                >
                    <GridItem display="flex" alignItems="center" justifyContent="flex-start">
                        <ExpertListingLogo height={{ lg: "22px", base: "17px" }} />
                    </GridItem>
                    <GridItem display={{ lg: "flex", base: "none" }} alignItems="center" justifyContent="center">
                        <NavbarMenu />
                    </GridItem>
                    <GridItem display={{ lg: "flex", base: "none "}} alignItems="center" justifyContent="flex-end">
                        <Center h="40px" px="12px" rounded="full" fontSize="16px" fontWeight="500">List your Property</Center>
                        <SignInAuth buttonStyling={{ bg: stickyNav ? "White" : "Green.1", color: stickyNav ? "Green.1" : "White" }} />
                    </GridItem>
                    <GridItem display={{ lg: "none", base: "flex" }} alignItems="center" justifyContent="flex-end" gap="8px">
                        <Center height="40px" color={isDisplayingMenu ? "Grey.2" : "White"} fontSize="16px" fontWeight="500" lineHeight="140%">List your Property</Center>
                        <Center onClick={isDisplayingMenu ? closeMenu : openMenu} as="button" width="40px" height="40px" color={isDisplayingMenu ? "Grey.2" : "White"}>
                            <Icon as={isDisplayingMenu ? IoMdClose : LuMenu} size={24} width="24px" />
                        </Center>
                    </GridItem>
                </Grid>
            </Box>
            <NavbarTabletMenu isShowingHeaderMenu={isDisplayingMenu} hideHeaderMenu={closeMenu} headerHeight={88} />
        </Box>
    )
}

export function MobileHeader({ headerIsSticky }: { headerIsSticky?: boolean }) {
    const [isShowingHeaderMenu, setIsShowingHeaderMenu] = useState(false);

    const displayHeaderMenu = () => {
        setIsShowingHeaderMenu(true);
        if (!headerIsSticky) window.scrollTo(0, 0);
    };
    const hideHeaderMenu = () => {
        setIsShowingHeaderMenu(false);
        if (!headerIsSticky) window.scrollTo(0, 0);
    };

    return (
        <Box 
            width="100%" 
            position={isShowingHeaderMenu || headerIsSticky ? "sticky" : "relative"} 
            zIndex={isShowingHeaderMenu ? 9 : headerIsSticky ? 2 : 0} 
            top="0" 
            left="0" 
            display={{ md: 'none', base: 'block' }} 
            bg="background.2" 
            height="48px"
        >
            <HStack justify="space-between" align="center" gap="24px" width="100%" minHeight="48px" bg="background.2" px="24px">
                <Link href="/"><ExpertListingLogo height="17px" color="Green.2" /></Link>
                <Center role="button" onClick={isShowingHeaderMenu ? hideHeaderMenu : displayHeaderMenu} width="24px" height="24px">
                    {
                        isShowingHeaderMenu ?
                            <IoMdClose size={16} /> :
                            <LuMenu size={16} />
                    }
                </Center>
            </HStack>
            <VStack display={isShowingHeaderMenu ? "flex" : "none"} alignItems="stretch" width="100%" height="calc(100dvh - 48px)" bg="background.2">
                <List width="100%" flex="1" display="flex" flexDirection="column" gap="24px" py="36px">
                    {
                        NAV_LINKS.map(({ title, href }) => (
                            <ListItem key={title} width="100%">
                                <Box as={Link} onClick={hideHeaderMenu} href={href} width="100%" display="flex" px="24px" height="52px" alignItems="center" justifyContent="flex-start" color="Green.2">
                                    <Text fontSize="19px" fontWeight="500" lineHeight="130%">{title}</Text>
                                </Box>
                            </ListItem>
                        ))
                    }
                </List>
                <HStack justify="space-between" width="100%" gap="24px" p="24px" flexWrap="wrap">
                    <Center h="40px" px="12px" rounded="full" fontSize="16px" fontWeight="500" color="Green.2">List your Property</Center>
                    <Center h="40px" px="18px" bg={"Green.1"} color={'White'} rounded="full" fontSize="16px" fontWeight="500">Sign in</Center>
                </HStack>
            </VStack>
        </Box>
    )
};