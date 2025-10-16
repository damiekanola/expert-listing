import { formatNotificationDateTime } from "@/utils/formatting/date";
import { Box, Button, Heading, HStack, List, ListItem, Modal, ModalBody, ModalContent, Text } from "@chakra-ui/react";
import { Header } from "../auth/EditUser";


const NOTIFICATIONS = [
    {
        title: "RevolutionPlus responded to you review",
        detail: `Thank you for this wonderful review! We're thrilled you and your daughters felt like you "stepped into a fairytale" - that's exactly what we hoped to achieve. We'd love to help make this your new home, so please reach out with any questions!`,
        timestamp: (new Date(Date.now() - (1000 * 60 * 5))).toISOString()
    },
    {
        title: "Snag request confirmed!",
        detail: "Your inspection is all set. Our certified inspector will identify any property issues and provide a detailed report.",
        timestamp: `${(new Date()).toLocaleDateString()}, 10:25:00 AM`
    },
    {
        title: "Important updates to our policies",
        detail: "Our privacy matters to us. Check out what's changed in our latest policy updates.",
        timestamp: `${(new Date()).toLocaleDateString()}, 8:30:00 AM`
    },
    {
        title: "Great News!",
        detail: "A saved property is back on the market in 25, Adonia St. Ikeja, Lagos is available again. Don't miss out this time!",
        timestamp: "9/4/2025, 12:00:00 AM",
        highlight: "25, Adonia St. Ikeja, Lagos"
    },
    {
        title: "Thank you for your review!",
        detail: "We appreciate you taking the time to share your experience with us. Your feedback helps us continue providing quality homes and excellent service to our community.",
        timestamp: "8/28/2025, 12:00:00 AM",
    },
    {
        title: "Thank you for taking the time to share your experience!",
        detail: "We're so glad you enjoyed your visit and that our property met your expectations. Your feedback means the world to us and helps other families find their perfect home.",
        timestamp: "8/20/2025, 12:00:00 AM",
    },
    {
        title: "Great News!",
        detail: "A saved property is back on the market in 40, Abubakar St. Surulere, Lagos  is available again. Act fast!",
        timestamp: "5/7/2025, 12:00:00 AM",
        hightlight: "40, Abubakar St. Surulere, Lagos"
    }
];


export default function Notifications({ onClose }: { onClose: () => void; }) {

    return (
        <Box width="100%">
            <Box display="block" width="100%" p="16px" pt="24px" borderBottom="1px solid" borderBottomColor="border_color.1">
                <Heading fontSize="16px" fontWeight="600" lineHeight="100%" color="Grey.2">Notifications</Heading>
            </Box>
            <List width="100%" maxHeight="75vh" overflowY="auto">
                {
                    NOTIFICATIONS.map(({ title, detail, timestamp, highlight }) => (
                        <ListItem key={`${title}${detail}${timestamp}`} width="100%" borderBottom="1px solid" borderBottomColor="border_color.1" _last={{ borderBottomColor: "transparent" }}>
                            <Button onClick={onClose} variant="unstyled" whiteSpace="wrap" wordBreak="break-word" width="100%" height="none" maxHeight="none" textAlign="left" display="flex" flexDirection="column" gap="8px" p="16px" rounded="none" _hover={{ bg: "background.1" }}>
                                <HStack width="100%" align="flex-start" justify="space-between" gap="20px">
                                    <Text fontSize="13px" fontWeight="600" lineHeight="140%" letterSpacing="2%" color="Grey.2">{title}</Text>
                                    <Text fontSize="13px" fontWeight="400" lineHeight="140%" letterSpacing="2%" color="Grey.20" whiteSpace="nowrap">{formatNotificationDateTime(timestamp)}</Text>
                                </HStack>
                                <Text width="100%" fontSize="13px" fontWeight="400" lineHeight="140%" letterSpacing="2%" color="Grey.20">
                                    {
                                        highlight ? 
                                            detail.split(new RegExp(`(${highlight})`, 'gi')).map((part, index) => (
                                                (new RegExp(`(${highlight})`, 'gi')).test(part) ?
                                                    <Text key={index} as="span" fontWeight="500" color="Grey.2">{part}</Text> :
                                                    <Text key={index} as="span">{part}</Text>
                                            )) :
                                            detail
                                    }
                                </Text>
                            </Button>
                        </ListItem>
                    ))
                }
            </List>
        </Box>
    )
};

export function NotificationsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void; }) {

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalContent width="100%" maxWidth="none" p="0" m="0" border="none" dropShadow="none" boxShadow="none" height="100dvh" display="flex" flexDirection="column" rounded="none" bg="background.2">
                <Header title="Notifications" closeModal={onClose} />
                <ModalBody p="0" m="0">
                    <List width="100%">
                        {
                            NOTIFICATIONS.map(({ title, detail, timestamp, highlight }) => (
                                <ListItem key={`${title}${detail}${timestamp}`} width="100%" borderBottom="1px solid" borderBottomColor="border_color.1" _last={{ borderBottomColor: "transparent" }}>
                                    <Button onClick={onClose} variant="unstyled" whiteSpace="wrap" wordBreak="break-word" width="100%" height="auto" maxHeight="none" textAlign="left" display="flex" flexDirection="column" gap="8px" p="16px 24px" rounded="none" _hover={{ bg: "background.1" }}>
                                        <HStack width="100%" align="flex-start" justify="space-between" gap="20px">
                                            <Text fontSize="13px" fontWeight="600" lineHeight="140%" letterSpacing="2%" color="Grey.2">{title}</Text>
                                            <Text fontSize="13px" fontWeight="400" lineHeight="140%" letterSpacing="2%" color="Grey.20" whiteSpace="nowrap">{formatNotificationDateTime(timestamp)}</Text>
                                        </HStack>
                                        <Text width="100%" fontSize="13px" fontWeight="400" lineHeight="140%" letterSpacing="2%" color="Grey.20">
                                            {
                                                highlight ? 
                                                    detail.split(new RegExp(`(${highlight})`, 'gi')).map((part, index) => (
                                                        (new RegExp(`(${highlight})`, 'gi')).test(part) ?
                                                            <Text key={index} as="span" fontWeight="500" color="Grey.2">{part}</Text> :
                                                            <Text key={index} as="span">{part}</Text>
                                                    )) :
                                                    detail
                                            }
                                        </Text>
                                    </Button>
                                </ListItem>
                            ))
                        }
                    </List>
                </ModalBody>
            </ModalContent>
        </Modal>
    )
};