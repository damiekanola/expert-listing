import { UserContext } from "@/app/context";
import { Box, Button, Center, HStack, List, ListItem, Modal, ModalBody, ModalContent, ModalHeader, Popover, PopoverContent, PopoverTrigger, Text, useDisclosure, VStack } from "@chakra-ui/react";
import Image from "next/image";
import { useContext, useRef } from "react";
import { useRouter } from "next/navigation";
import { User } from "@/utils/types/general";
import { ExpertListingLogo } from "../assets";
import { IoMdClose } from "react-icons/io";


export default function UserDropdown({ actionAfterButtonClick }: { actionAfterButtonClick?: () => void; }) {
    const { userDetails, removeUserDetails, displayNotifications } = useContext(UserContext);
    
    return (
        <>
        <DesktopUserDropdown user={userDetails} removeUser={removeUserDetails} displayNotifications={displayNotifications} />
        <MobileUserDropdown user={userDetails} removeUser={removeUserDetails} actionAfterButtonClick={actionAfterButtonClick} />
        </>
    )
}


export function DesktopUserDropdown({ user, removeUser, displayNotifications }: { user?: User | null; removeUser: () => void; displayNotifications: () => void; }) {
    const router = useRouter();

    const { isOpen, onOpen, onClose } = useDisclosure();
    const containerRef = useRef(null);

    const goToProfile = () => {
        router.push('/profile');
    }

    const dropDownActions = [
        {
            title: "Notifications",
            isNotification: true,
            notificationCount: 3,
            action: displayNotifications
        },
        {
            title: "Manage Listing"
        },
        {
            title: "Saved Properties"
        },
        {
            title: "Snagging"
        },
        {
            title: "Profile",
            action: goToProfile
        },
        {
            title: "Sign Out",
            action: removeUser
        },
    ];

    if (!user) return;

    return (
        <Box width="fit-cotent" display={{ md: "block", base: "none" }}>
            <Popover 
                isOpen={isOpen}
                onOpen={onOpen}
                onClose={onClose}
                placement="bottom-end"
                initialFocusRef={containerRef}
                closeOnBlur={true}
            >
                <PopoverTrigger>
                    {
                        user.profile_image ?
                            <Box cursor="pointer" as="button" width="40px" height="40px" display="block">
                                <Image 
                                    src={String(user.profile_image)} 
                                    alt={user.first_name && user.last_name ? `${user.first_name} ${user.last_name}` : "Profile picture"} 
                                    width={40} 
                                    height={40} 
                                    style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                                 />
                            </Box> :
                            <Center as="button" cursor="pointer" width="40px" height="40px" bg="brand_color" color="Green.1" rounded="full" border="1px solid" borderColor="brand_color">
                                <Text fontSize="22px" fontWeight="600" lineHeight="100%" textTransform="uppercase">{user.first_name[0]}{user.last_name[0]}</Text>
                            </Center>
                    }
                </PopoverTrigger>
                <PopoverContent
                    zIndex={2}
                    p="0"
                    m="0"
                    pt="8px"
                    boxShadow="none" 
                    dropShadow="none" 
                    width="fit-content" 
                    bg="transparent" 
                    outline="none" 
                    border="none"
                    _focus={{ outline: "none", boxShadow: "none" }}
                >
                    <Box mr="-20px" display="block" width="400px" height="auto" rounded="24px" overflow="hidden" bg="background.2" border="1px solid" borderColor="#F4F4F5" boxShadow="0 0 20px rgba(0, 0, 0, 0.04)">
                        <HStack p="12px 16px" width="100%" justify="flex-start" align="center" gap="10px" borderBottom="1px solid" borderColor="#F4F4F5" >
                            {
                                user.profile_image ?
                                    <Box width="40px" height="40px" display="block">
                                        <Image 
                                            src={String(user.profile_image)} 
                                            alt={user.first_name && user.last_name ? `${user.first_name} ${user.last_name}` : "Profile picture"} 
                                            width={40} 
                                            height={40} 
                                            style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                                        />
                                    </Box> :
                                    <Center width="40px" height="40px" bg="brand_color" color="Green.1" rounded="full" border="1px solid" borderColor="brand_color">
                                        <Text fontSize="22px" fontWeight="600" lineHeight="100%" textTransform="uppercase">{user.first_name?.[0]}{user.last_name?.[0]}</Text>
                                    </Center>
                            }
                            <VStack flex="1" gap="0" align="flex-start" justify="center">
                                <Text fontSize="16px" fontWeight="500" lineHeight="20px" color="Grey.2">{`${user.first_name || ''} ${user.last_name || ''}`}</Text>
                                <Text fontSize="12px" fontWeight="500" lineHeight="16px" color="Grey.20">{user.email}</Text>
                            </VStack>
                        </HStack>
                        <List width="100%">
                            {
                                dropDownActions.map(({ title, isNotification, notificationCount, action }) => (
                                    <ListItem key={title} width="100%" height="fit-content">
                                        <Button
                                            variant="unstyled"
                                            display="flex"
                                            justifyContent="flex-start"
                                            alignItems="center"
                                            gap="8px"
                                            textAlign="left"
                                            whiteSpace="wrap"
                                            width="100%"
                                            minHeight="48px"
                                            maxHeight="fit-content"
                                            p="8px 16px"
                                            rounded="0"
                                            _hover={{ bg: 'background.1' }}
                                            onClick={() => {
                                                if (action) action();
                                                onClose();
                                            }}
                                        >
                                            <Text fontSize="16px" fontWeight="500" lineHeight="20px" letterSpacing="0%" color="Grey.2">{title}</Text>
                                            {
                                                isNotification && notificationCount ?
                                                    <Center minWidth="20px" height="20px" bg="#F3FEE5" border="1px solid" borderColor="brand_color" rounded="full" px="2px">
                                                        <Text fontSize="12px" fontWeight="600" lineHeight="150%" letterSpacing="2%" color="Green.1">{notificationCount}</Text>
                                                    </Center> :
                                                    null
                                            }
                                        </Button>
                                    </ListItem>
                                ))
                            }
                        </List>
                    </Box>
                </PopoverContent>
            </Popover>
        </Box>
    )
};

export function MobileUserDropdown({ user, removeUser, actionAfterButtonClick }: { user?: User | null; removeUser: () => void; actionAfterButtonClick?: () => void; }) {
    const router = useRouter();
    const { isOpen, onOpen, onClose } = useDisclosure();

    const handleOpen = () => {
        if (actionAfterButtonClick) actionAfterButtonClick();
        onOpen();
    };

    const signOut = () => {
        onClose();
        removeUser();
    };

    const firstOptions = [
        {
            title: "Rent",
            action: () => router.push("/search/?transaction_type=rent")
        },
        {
            title: "Buy",
            action: () => router.push("/search/?transaction_type=sale")
        },
        {
            title: "Shortlet",
            action: () => router.push("/search/?transaction_type=shortlet")
        },
        {
            title: "Snagging"
        }
    ];

    const secondOptions = [
        {
            title: "Manage Listing",
        },
        {
            title: "My Watchlist",
        },
        {
            title: "Snagging",
        },
        {
            title: "Profile",
            action: () => router.push("/profile")
        }
    ];

    return (
        <Box width="fit-content" display={{ md: "none", base: "block" }}>
            <Button variant='unstyled' onClick={handleOpen} width="fit-content" height="fit-content" rounded="full" display="block">
                {
                    user?.profile_image ?
                        <Box cursor="pointer" as="button" boxSize="40px" display="block">
                            <Image 
                                src={String(user?.profile_image)} 
                                alt={user?.first_name && user?.last_name ? `${user.first_name} ${user.last_name}` : "Profile picture"} 
                                width={40} 
                                height={40} 
                                style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                                />
                        </Box> :
                        <Center cursor="pointer" boxSize="40px" bg="brand_color" color="Green.1" rounded="full" border="1px solid" borderColor="brand_color">
                            <Text fontSize="22px" fontWeight="600" lineHeight="100%" textTransform="uppercase">{user?.first_name?.[0]}{user?.last_name?.[0]}</Text>
                        </Center>
                }
            </Button>
            <Modal onClose={onClose} isOpen={isOpen}>
                <ModalContent m="0" p="0" width="100%" maxWidth="none" height="100dvh" rounded="none" bg="background.2">
                    <ModalHeader m="0" p="16px 24px" display="flex" alignItems="center" justifyContent="space-between" borderBottom="1px solid" borderBottomColor="border_color.1" bg="background.2" position="sticky" top="0">
                        <ExpertListingLogo height="17.2px" width="auto" baseColor="Green.1" />
                        <Center onClick={onClose} as="button" boxSize="24px" color="text.1">
                            <IoMdClose size={18} />
                        </Center>
                    </ModalHeader>
                    <ModalBody width="100%" p="0" m="0" display="flex" flexDirection="column" gap="16px">
                        <HStack p="12px 16px" width="100%" justify="flex-start" align="center" gap="12px" borderBottom="1px solid" borderColor="#F4F4F5" >
                            {
                                user?.profile_image ?
                                    <Box boxSize="48px" display="block">
                                        <Image 
                                            src={String(user?.profile_image)} 
                                            alt={user?.first_name && user?.last_name ? `${user.first_name} ${user.last_name}` : "Profile picture"} 
                                            width={40} 
                                            height={40} 
                                            style={{ width: "48px", height: "48px", borderRadius: "50%" }}
                                        />
                                    </Box> :
                                    <Center boxSize="48px" bg="brand_color" color="Green.1" rounded="full" border="1px solid" borderColor="brand_color">
                                        <Text fontSize="22px" fontWeight="600" lineHeight="100%" textTransform="uppercase">{user?.first_name?.[0]}{user?.last_name?.[0]}</Text>
                                    </Center>
                            }
                            <VStack flex="1" gap="0px" align="flex-start" justify="center">
                                <Text fontSize="19px" fontWeight="600" lineHeight="130%" color="Grey.2">{`${user?.first_name || ''} ${user?.last_name || ''}`}</Text>
                                <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="Grey.20">{user?.email}</Text>
                            </VStack>
                        </HStack>
                        <VStack width="100%" gap="16px">
                            {
                                firstOptions.map(({ title, action }) => (
                                    <Button key={title} variant="unstyled" onClick={action} display="flex" width="100%" justifyContent="flex-start" alignItems="center" minHeight="54px" p="8px 24px" rounded="none" color="Grey.2">
                                        <Text textAlign="left" fontSize="19px" fontWeight="500" lineHeight="130%" letterSpacing="0">{title}</Text>
                                    </Button>
                                ))
                            }
                        </VStack>
                        <Box width="100%" px="24px">
                            <Box width="100%" height="1px" bg="border_color.1" />
                        </Box>
                        <VStack width="100%" gap="16px">
                            {
                                secondOptions.map(({ title, action }) => (
                                    <Button key={title} variant="unstyled" onClick={action} display="flex" width="100%" justifyContent="flex-start" alignItems="center" minHeight="54px" p="8px 24px" rounded="none" color="Grey.2">
                                        <Text textAlign="left" fontSize="19px" fontWeight="500" lineHeight="130%" letterSpacing="0">{title}</Text>
                                    </Button>
                                ))
                            }
                        </VStack>
                        <Box width="100%" px="24px">
                            <Button onClick={signOut} variant="unstyled" display="flex" alignItems="center" justifyContent="center" width="100%" height="54px" rounded="full" border="1px solid" borderColor="Green.1" color="Green.2" px="16px">
                                <Text fontSize="19px" fontWeight="500" lineHeight="130%" letterSpacing="0">Sign Out</Text>
                            </Button>
                        </Box>
                    </ModalBody>
                </ModalContent>
            </Modal>
        </Box>
    );
}