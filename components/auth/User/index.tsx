
import { useState } from "react";

import { Box, Button, Heading, HStack, Icon, Modal, ModalContent, ModalHeader, ModalOverlay, Text, VStack } from "@chakra-ui/react";
import { FcGoogle } from "react-icons/fc";

import PasswordSetup from "./PasswordSetup";
import SignUp, { SignUpFooterText } from "./SignUp";
import SignIn, { SignInFooterText } from "./SignIn";

import { ExpertListingIcon } from "../../assets";
import { FaApple } from "react-icons/fa6";
import ConfirmOTP from "./ConfirmOtp";
import { AuthScreensProps } from "@/utils/types/general";
import SignUpHeader from "../Header";



export default function UserAuth({ handleScreen, isOpen, onClose }: { handleScreen: (scrn: string) => () => void; isOpen: boolean; onClose: () => void }) {

    const [screen, setScreen] = useState("sign-in");
    const { headerText, Body, FooterText, SigningOptions } = getScreen(screen);

    const selectScreen = (scrn: string) => {
        return () => setScreen(scrn);
    };

    const handleClick = (scrn: string) => {
        switch (scrn) {
            case "sign-up":
                return selectScreen("otp");
            case "otp":
                return selectScreen("password-setup");
            default:
                return undefined;
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered={screen === "otp" || screen === "password-setup"}>
            <ModalOverlay bg="rgba(0, 0, 0, 0.5)" />
            <ModalContent m={{ md: "48px 24px", base: "0" }} p="0" width="100%" maxWidth={{ md: "488px", base: "none" }} height={{ md: "auto", base: "100dvh" }} bg={{ md: "transparent", base: "background.2" }} boxShadow="none" dropShadow="none" border="none">
                <ModalHeader p="0" m="0" position="sticky" top="0" zIndex="1" display={{ md: "none", base: "block" }}>
                    <SignUpHeader closeModal={handleScreen("")} />
                </ModalHeader>
                <Box width="100%" maxWidth={{ md: "480px", base: "none" }} bg="background.2" rounded="24px" p={{ md: "40px 32px 32px", base: "37px 24px 40px" }} dropShadow="none" boxShadow="none">
                    <VStack width="100%" align="flex-start" gap="20px" >
                        <ExpertListingIcon boxSize="40px" baseColor="Green.2" display={{ md: "block", base: "none" }} />
                        <Heading fontSize={{ md: "25px", base: "24px" }} color="text.1" fontWeight="600" lineHeight="130%" maxWidth="24ch">{headerText}</Heading>
                    </VStack>
                    {Body ? <Body selectScreen={selectScreen} handleGlobalScreen={handleScreen} /> : null}
                    <VStack width="100%" gap="10px">
                        <ProceedButton onClick={handleClick(screen)} />
                        {FooterText ? <FooterText selectScreen={selectScreen} handleGlobalScreen={handleScreen} /> : null}
                        {SigningOptions ? <SigningOptions /> : null}
                    </VStack>
                </Box>
            </ModalContent>
        </Modal>
    )
};


type ModalComponent = ((props: AuthScreensProps) => JSX.Element);

function getScreen(screen: string): { headerText?: string; Body?: ModalComponent; FooterText?: ModalComponent; SigningOptions?: () => JSX.Element } {
    switch (screen) {
        case "otp":
            return { headerText: "We Sent You a Code!", Body: ConfirmOTP };
        case "password-setup":
            return { headerText: "Secure Your Account", Body: PasswordSetup };
        case "sign-up":
            return { headerText: "Create Account", Body: SignUp, FooterText: SignUpFooterText, SigningOptions: AuthOptions };
        default:
            return { headerText: "Sign In to unlock the best of Expert Listing", Body: SignIn, FooterText: SignInFooterText, SigningOptions: AuthOptions };
    }
};

export function AuthOptions() {

    return (
        <VStack width="100%" gap="20px" pt="14px">
            <HStack gap="16px" width="100%" color="Grey.20">
                <Box flex="1" height="1px" bg="border_color.1" />
                <Text fontSize="12px" fontWeight="400" lineHeight="24px">or</Text>
                <Box flex="1" height="1px" bg="border_color.1" />
            </HStack>
            <VStack width="100%" gap="12px">
                <Button variant="unstyled" width="100%" height="56px" rounded="full" border="1px solid" borderColor="border_color.1" display="flex" alignItems="center" justifyContent="center" gap="10px">
                    <Icon as={FcGoogle} size={22} boxSize="22px" />
                    <Text fontSize="14px" fontWeight="500" lineHeight="24px" color="Grey.20">Continue with Google</Text>
                </Button>
                <Button variant="unstyled" width="100%" height="56px" rounded="full" border="1px solid" borderColor="border_color.1" display="flex" alignItems="center" justifyContent="center" gap="10px">
                    <Icon as={FaApple} size={22} boxSize="22px" />
                    <Text fontSize="14px" fontWeight="500" lineHeight="24px" color="Grey.20">Continue with Apple</Text>
                </Button>
            </VStack>
        </VStack>
    )
};

export function ProceedButton({ onClick }: { onClick?: () => void }) {
    return (
        <Button onClick={onClick} width="100%" variant="unstyled" height="48px" rounded="full" px="20px" bg="Green.2" color="White" display="flex" alignItems="center" justifyContent="center" _hover={{ bg: "brand_color" }}>
            <Text fontSize="16px" fontWeight="500" lineHeight="130%">Proceed</Text>
        </Button>
    )
}