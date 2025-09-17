import { Box, Center, Grid, GridItem, HStack, List, ListItem, Text, VStack } from "@chakra-ui/react";
import { ExpertListingLogo } from "../assets";
import { LuMenu } from "react-icons/lu";
import { NavbarMenu } from "../layout/Navbar/NavbarMenu";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import Link from "next/link";


const NAV_LINKS = [
    { title: "Rent", href: "/" },
    { title: "Buy", href: "/" },
    { title: "Commercial", href: "/" },
    { title: "Snugging", href: "/" },
]

export default function HomeHeader({ stickyNav }: { stickyNav: boolean }) {

    return (
        <>
        <DesktopHeader stickyNav={stickyNav} />
        <MobileHeader headerIsSticky />
        </>
    )
};

function DesktopHeader({ stickyNav }: { stickyNav: boolean }) {
    return (
        <Box
            color="White"
            position="sticky"
            zIndex={2}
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
            display={{ xl: 'none', base: 'block' }} 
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
                <HStack justify="space-between" width="100%" gap="24px" px="24px" flexWrap="wrap">
                    <Center h="40px" px="12px" rounded="full" fontSize="16px" fontWeight="500" color="Green.2">List your Property</Center>
                    <Center h="40px" px="18px" bg={"Green.1"} color={'White'} rounded="full" fontSize="16px" fontWeight="500">Sign in</Center>
                </HStack>
            </VStack>
        </Box>
    )
};