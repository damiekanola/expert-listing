import { Box, Center, Grid, GridItem, HStack, Icon, List, ListItem, Modal, ModalBody, ModalContent, ModalHeader, Text, useDisclosure } from "@chakra-ui/react";
import { ExpertListingLogo } from "../assets";
import { LuMenu } from "react-icons/lu";
import { NavbarMenu, NavbarTabletMenu } from "../layout/Navbar/NavbarMenu";
import { useContext, useState } from "react";
import { IoMdClose } from "react-icons/io";
import Link from "next/link";
import Authentications from "../auth";
import { UserContext } from "@/app/context";
import { NotificationsModal } from "../user/Notifications";
import Snagging from "../user/Snagging";
import { HeaderWithUserDptions } from "../auth/UserDropDown";

const NAV_LINKS = [
    { title: "Rent", value: "rent", href: "/search" },
    { title: "Buy", value: "sale", href: "/search" },
    { title: "Commercial", value: "commercial", href: "/search" },
    { title: "Snugging", value: "snagging", href: "/#snagging-card" },
];

export default function HomeHeader() {

    return (
        <>
            <DesktopHeader />
            <MobileHeader isSticky />
        </>
    )
};

function DesktopHeader() {
    const [isDisplayingMenu, setIsDisplayingMenu] = useState(false);
    const openMenu = () => {
        setIsDisplayingMenu(true);
    };
    const closeMenu = () => {
        setIsDisplayingMenu(false);
    };

    return (
        <Box width="100%" position="relative" top="0" left="0" height={{ md: "88px", base: "44px" }} display={{ md: "block", base: "none" }} zIndex={isDisplayingMenu ? 4 : 2}>
            <Box
                color={isDisplayingMenu ? "Grey.2" : "White"}
                zIndex={2}
                px={{ xl: "80px", lg: "40px", base: "24px" }}
                width="100%"
                transition="0.3s"
                background={
                    isDisplayingMenu ?
                        "background.2" :
                        'transparent'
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
                        <Authentications buttonStyling={{ bg: "Green.1", color: "White" }} />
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

export function MobileHeader({ isSticky, isSearchPage }: { isSticky?: boolean, isSearchPage?: boolean; }) {
    const { userDetails, isShowingNotifications, isShowingSnagging, removeUserDetails, displayNotifications, hideNotifications, displaySnagging, hideSnagging } = useContext(UserContext);
    const { isOpen, onOpen, onClose } = useDisclosure();

    const handleClose = () => {
        onClose();
        hideNotifications();
        hideSnagging();
    }

    return (
        <>
            <Box 
                width="100%" 
                position={isSticky ? "sticky" : "relative"} 
                zIndex={isSticky ? 2 : 0} 
                top="0" 
                left="0" 
                display={{ md: 'none', base: 'block' }} 
                bg="background.2"
                height="48px"
                borderBottom={!isSearchPage ? "1px solid" : "none"}
                borderBottomColor={!isSearchPage ? "border_color.1" : "transparent"}
            >
                <HStack justify="space-between" align="center" gap="24px" width="100%" minHeight="48px" bg="background.2" px="24px">
                    <Link href="/"><ExpertListingLogo height="17px" baseColor="Green.1" /></Link>
                    <Center role="button" onClick={onOpen} width="24px" height="24px">
                        <LuMenu size={16} />
                    </Center>
                </HStack>
            </Box>
            {
                userDetails ?
                    isShowingNotifications ?
                        <NotificationsModal isOpen={isOpen} onClose={handleClose} /> :
                        isShowingSnagging ?
                            <Snagging isOpen={isOpen} onClose={handleClose} /> :
                            <HeaderWithUserDptions onClose={onClose} removeUser={removeUserDetails} displaySnagging={displaySnagging} displayNotifications={displayNotifications} user={userDetails} isOpen={isOpen} /> :
                    <MobileHeaderWithoutUserDetails isOpen={isOpen} onClose={onClose} />
            }
        </>
    )
};

function MobileHeaderWithoutUserDetails ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    return (
        <Modal onClose={onClose} isOpen={isOpen}>
            <ModalContent width="100%" maxWidth="none" p="0" m="0" border="none" dropShadow="none" boxShadow="none" height="100dvh" display="flex" flexDirection="column" rounded="none" bg="background.2">
                <ModalHeader position="sticky" top="0" m="0" display="flex" justifyContent="space-between" alignItems="center" gap="24px" width="100%" minHeight="48px" bg="background.2" px="24px">
                    <Link href="/"><ExpertListingLogo height="17px" baseColor="Green.1" /></Link>
                    <Center role="button" onClick={onClose} width="24px" height="24px">
                        <IoMdClose size={16} />
                    </Center>
                </ModalHeader>
                <ModalBody flex="1" p="0" m="0" display="flex" flexDirection="column" gap="24px" width="100%">
                    <List width="100%" flex="1" display="flex" flexDirection="column" gap="24px" py="36px">
                        {
                            NAV_LINKS.map(({ title, href }) => (
                                <ListItem key={title} width="100%">
                                    <Box as={Link} onClick={onClose} href={href} width="100%" display="flex" px="24px" height="52px" alignItems="center" justifyContent="flex-start" color="Green.1">
                                        <Text fontSize="19px" fontWeight="500" lineHeight="130%">{title}</Text>
                                    </Box>
                                </ListItem>
                            ))
                        }
                    </List>
                    <HStack justify="space-between" width="100%" gap="24px" p="24px" flexWrap="wrap">
                        <Center h="40px" px="12px" rounded="full" fontSize="16px" fontWeight="500" color="Green.1">List your Property</Center>
                        <Authentications />
                    </HStack>
                </ModalBody>
            </ModalContent>
        </Modal>
    )
}