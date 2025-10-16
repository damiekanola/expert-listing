import { UserContext } from "@/app/context";
import { Box, Button, Center, HStack, List, ListItem, Modal, ModalBody, ModalContent, ModalHeader, Popover, PopoverContent, PopoverTrigger, Text, useDisclosure, VStack } from "@chakra-ui/react";
import Image from "next/image";
import { useContext } from "react";
import { useRouter } from "next/navigation";
import { User } from "@/utils/types/general";
import Notifications from "../user/Notifications";
import Snagging from "../user/Snagging";
import { ExpertListingLogo } from "../assets";
import { IoMdClose } from "react-icons/io";
import Link from "next/link";

export default function UserDropdown () {
    const { userDetails: user, isShowingNotifications, isShowingSnagging, removeUserDetails: removeUser, displayNotifications, hideNotifications, displaySnagging, hideSnagging } = useContext(UserContext);

    const { isOpen, onOpen, onClose } = useDisclosure();
    const handleClose = () => {
        onClose();
        hideNotifications();
        hideSnagging();
    };

    if (!user) return;

    return (
        <Box width="fit-cotent" display={{ md: "block", base: "none" }}>
            <Popover 
                isOpen={isOpen}
                onOpen={onOpen}
                onClose={handleClose}
                placement="bottom-end"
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
                                <Text fontSize="20px" fontWeight="600" lineHeight="100%" textTransform="uppercase">{user.first_name[0]}{user.last_name[0]}</Text>
                            </Center>
                    }
                </PopoverTrigger>
                {
                    isShowingSnagging ?
                        <Snagging isOpen={isOpen} onClose={handleClose} /> :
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
                                {
                                    isShowingNotifications ?
                                        <Notifications onClose={handleClose} /> :
                                        <UserOptions user={user} onClose={handleClose} displayNotifications={displayNotifications} displaySnagging={displaySnagging} removeUser={removeUser} />
                                }
                            </Box>
                        </PopoverContent>
                }
            </Popover>
        </Box>
    )
};

function UserOptions ({ user, onClose, displayNotifications, removeUser , displaySnagging }: { user: User, onClose: () => void; displayNotifications: () => void; removeUser: () => void; displaySnagging: () => void; }) {
    const router = useRouter();

    const goToProfile = () => {
        router.push('/profile');
        onClose();
    };

    const options = [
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
            title: "Snagging",
            action: displaySnagging,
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

    return (
        <Box width="100%">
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
                            <Text fontSize="20px" fontWeight="600" lineHeight="100%" textTransform="uppercase">{user.first_name?.[0]}{user.last_name?.[0]}</Text>
                        </Center>
                }
                <VStack flex="1" gap="0" align="flex-start" justify="center">
                    <Text fontSize="16px" fontWeight="500" lineHeight="20px" color="Grey.2">{`${user.first_name || ''} ${user.last_name || ''}`}</Text>
                    <Text fontSize="12px" fontWeight="500" lineHeight="16px" color="Grey.20">{user.email}</Text>
                </VStack>
            </HStack>
            <List width="100%">
                {
                    options.map(({ title, isNotification, notificationCount, action }) => (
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
                                onClick={action}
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
    )
};

export function HeaderWithUserDptions({ onClose, removeUser, displaySnagging, displayNotifications, user, isOpen }: { isOpen: boolean; onClose: () => void; removeUser: () => void; displayNotifications: () => void; displaySnagging: () => void; user?: User | null}) {
    const router = useRouter();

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
        }
    ];

    const secondOptions = [
        {
            title: "Notifications",
            isNotification: true,
            notificationCount: 3,
            action: displayNotifications
        },
        {
            title: "Manage Listing",
        },
        {
            title: "My Watchlist",
        },
        {
            title: "Snagging",
            action: displaySnagging
        },
        {
            title: "Profile",
            action: () => router.push("/profile")
        }
    ];


    return (
        <Modal onClose={onClose} isOpen={isOpen}>
            <ModalContent width="100%" maxWidth="none" p="0" m="0" border="none" dropShadow="none" boxShadow="none" height="100dvh" display="flex" flexDirection="column" rounded="none" bg="background.2">
                <ModalHeader position="sticky" top="0" m="0" display="flex" justifyContent="space-between" alignItems="center" gap="24px" width="100%" minHeight="48px" bg="background.2" px="24px">
                    <Link href="/"><ExpertListingLogo height="17px" baseColor="Green.1" /></Link>
                    <Center role="button" onClick={onClose} width="24px" height="24px">
                        <IoMdClose size={16} />
                    </Center>
                </ModalHeader>
                <ModalBody p="0" m="0" display="flex" flexDirection="column" gap="16px" width="100%">
                    <HStack p="12px 16px" width="100%" justify="flex-start" align="center" gap="12px" borderY="1px solid" borderColor="#F4F4F5" >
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
                            secondOptions.map(({ title, isNotification, notificationCount, action }) => (
                                <Button key={title} variant="unstyled" onClick={action} display="flex" width="100%" justifyContent="space-between" alignItems="center" minHeight="54px" p="8px 24px" rounded="none" color="Grey.2">
                                    <Text textAlign="left" fontSize="19px" fontWeight="500" lineHeight="130%" letterSpacing="0">{title}</Text>
                                    {
                                        isNotification && notificationCount ?
                                            <Center minWidth="20px" height="20px" bg="#F3FEE5" border="1px solid" borderColor="brand_color" rounded="full" px="2px">
                                                <Text fontSize="12px" fontWeight="600" lineHeight="150%" letterSpacing="2%" color="Green.1">{notificationCount}</Text>
                                            </Center> :
                                            null
                                    }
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
    )
}