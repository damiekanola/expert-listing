import { UserContext } from "@/app/context";
import { Box, Button, Center, HStack, List, ListItem, Popover, PopoverContent, PopoverTrigger, Text, useDisclosure, VStack } from "@chakra-ui/react";
import Image from "next/image";
import { useContext, useRef } from "react";
import { ExpertListingIcon } from "../assets";
import { useRouter } from "next/navigation";



export default function UserDropDown() {
    const router = useRouter();
    const { userDetails, removeUserDetails, displayNotifications } = useContext(UserContext);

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
            action: removeUserDetails
        },
    ];

    if (!userDetails) return;

    return (
        <Box width="fit-cotent">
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
                        userDetails.logo || userDetails.profile_photo ?
                            <Box cursor="pointer" as="button" width="40px" height="40px" display="block">
                                <Image 
                                    src={String(userDetails.logo || userDetails.profile_photo)} 
                                    alt={userDetails.name ? userDetails.name : userDetails.first_name && userDetails.last_name ? `${userDetails.first_name} ${userDetails.last_name}` : "Profile picture"} 
                                    width={40} 
                                    height={40} 
                                    style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                                 />
                            </Box> :
                            <Center as="button" cursor="pointer" width="40px" height="40px" bg="background.2" rounded="full" border="1px solid" borderColor="border_color.1">
                                <ExpertListingIcon boxSize="24px" width="24px" height="24px" baseColor="Green.2" />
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
                    <Box mr="-20px" display="block" width="400px" height="auto" rounded="24px" overflow="hidden" bg="background.2" border="1px solid" borderColor="#F4F4F5" boxShadow="0 0 20px -10px rgba(0, 0, 0, 0.04)">
                        <HStack p="12px 16px" width="100%" justify="flex-start" align="center" gap="10px" borderBottom="1px solid" borderColor="#F4F4F5" >
                            {
                                userDetails.logo || userDetails.profile_photo ?
                                    <Box width="40px" height="40px" display="block">
                                        <Image 
                                            src={String(userDetails.logo || userDetails.profile_photo)} 
                                            alt={userDetails.name ? userDetails.name : userDetails.first_name && userDetails.last_name ? `${userDetails.first_name} ${userDetails.last_name}` : "Profile picture"} 
                                            width={40} 
                                            height={40} 
                                            style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                                        />
                                    </Box> :
                                    <Center width="40px" height="40px" bg="background.2" rounded="full" border="1px solid" borderColor="border_color.1">
                                        <ExpertListingIcon boxSize="24px" width="24px" height="24px" baseColor="Green.2" />
                                    </Center>
                            }
                            <VStack flex="1" gap="0" align="flex-start" justify="content">
                                <Text fontSize="16px" fontWeight="500" lineHeight="20px" color="Grey.2">{userDetails.name ? userDetails.name : `${userDetails.first_name || ''} ${userDetails.last_name || ''}`}</Text>
                                <Text fontSize="12px" fontWeight="500" lineHeight="16px" color="Grey.20">{userDetails.company_email ? userDetails.company_email : userDetails.email}</Text>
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
                                                        <Text fontSize="12px" fontWeight="600" lineHeight="150%" letterSpacing="2%" color="Green.2">{notificationCount}</Text>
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
}