
import { useEffect, useState } from "react";

import { Box, Button, Heading, HStack, Icon, Modal, ModalContent, ModalHeader, ModalOverlay, Text, VStack } from "@chakra-ui/react";
import { FcGoogle } from "react-icons/fc";

import { ExpertListingIcon } from "../../assets";

import PasswordSetup from "./PasswordSetup";
import SignUp from "./SignUp";
import SignIn from "./SignIn";
import ConfirmOTP from "./ConfirmOtp";
import SignUpHeader from "../Header";

import { AuthScreenModalProps, AuthScreensProps } from "@/utils/types/general";
import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google";


type ModalComponent = ((props: AuthScreensProps) => JSX.Element);


export default function UserAuth({ handleGlobalScreen, isOpen, onClose }: AuthScreenModalProps) {

    const [screen, setScreen] = useState("sign-in");
    const { headerText, Body } = getScreen(screen);

    const selectScreen = (scrn: string) => {
        return () => setScreen(scrn);
    };

    function getScreen(screen: string): { headerText?: string; Body: ModalComponent; } {
        switch (screen) {
            case "otp":
                return { headerText: "We Sent You a Code!", Body: ConfirmOTP };
            case "password-setup":
                return { headerText: "Secure Your Account", Body: PasswordSetup };
            case "sign-up":
                return { headerText: "Create Account", Body: SignUp };
            default:
                return { headerText: "Sign In to unlock the best of Expert Listing", Body: SignIn };
        }
    };

    useEffect(() => {
        if (isOpen) setScreen("sign-in");
    }, [isOpen]);

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered={screen === "otp" || screen === "password-setup"} closeOnEsc={false}>
            <ModalOverlay bg="rgba(0, 0, 0, 0.5)" />
            <ModalContent m={{ md: "48px 24px", base: "0" }} p="0" width="100%" maxWidth={{ md: "488px", base: "none" }} height={{ md: "auto", base: "100dvh" }} bg={{ md: "transparent", base: "background.2" }} boxShadow="none" dropShadow="none" border="none">
                <ModalHeader p="0" m="0" position="sticky" top="0" zIndex="1" display={{ md: "none", base: "block" }}>
                    <SignUpHeader closeModal={handleGlobalScreen("")} />
                </ModalHeader>
                <Box width="100%" maxWidth={{ md: "480px", base: "none" }} bg="background.2" rounded={{ md: "24px", base: "0" }} p={{ md: "40px 32px 32px", base: "37px 24px 40px" }} dropShadow="none" boxShadow="none">
                    <VStack width="100%" align="flex-start" gap="20px" >
                        <ExpertListingIcon boxSize="40px" baseColor="Green.1" display={{ md: "block", base: "none" }} />
                        <Heading fontSize={{ md: "25px", base: "24px" }} maxWidth={{ md: !["otp", "password-setup", "sign-up"].includes(screen) ? "20ch" : "none", base: "none" }} color="text.1" fontWeight="600" lineHeight="130%">{headerText}</Heading>
                    </VStack>
                    <Body screen={screen} selectScreen={selectScreen} handleGlobalScreen={handleGlobalScreen} />
                </Box>
            </ModalContent>
        </Modal>
    )
};

export function GoogleAuth({ handleAccessToken }: { handleAccessToken?: (code: string) => void; }) {
    return (
        <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""}>
            <GoogleAuthButton handleAccessToken={handleAccessToken} />
        </GoogleOAuthProvider>
    )
};

export function GoogleAuthButton({ handleAccessToken }: { handleAccessToken?: (code: string) => void; }) {
    const signInToGoogle = useGoogleLogin({
        onSuccess: (result) => {
            if (!result || !handleAccessToken) return;
            handleAccessToken(result.access_token);
        },
        onError: (error) => console.error('Login Failed:', error),
        flow: "implicit",
    });

    return (
        <VStack width="100%" gap="20px">
            <HStack gap="16px" width="100%" color="Grey.20">
                <Box flex="1" height="1px" bg="border_color.1" />
                <Text fontSize="12px" fontWeight="400" lineHeight="24px">or</Text>
                <Box flex="1" height="1px" bg="border_color.1" />
            </HStack>
            <VStack width="100%" gap="12px">
                <Box width="100%" height="fit-content" position="relative" overflow="hidden">
                    <Button onClick={() => signInToGoogle()} variant="unstyled" width="100%" height="56px" rounded="full" border="1px solid" borderColor="border_color.1" display="flex" alignItems="center" justifyContent="center" gap="10px">
                        <Icon as={FcGoogle} size={22} boxSize="22px" />
                        <Text fontSize="14px" fontWeight="500" lineHeight="24px" color="Grey.20">Continue with Google</Text>
                    </Button>
                </Box>
            </VStack>
        </VStack>
    )
};

export function ProceedButton({ onClick, isDisabled, isLoading, buttonText = "Proceed" }: { onClick?: () => void; isDisabled?: boolean; isLoading?: boolean; buttonText?: string }) {
    return (
        <Button 
            onClick={onClick} 
            isDisabled={isDisabled} 
            isLoading={isLoading} 
            width="100%"
            variant="unstyled" 
            height="48px" 
            rounded="full" 
            px="20px" 
            bg="Green.1" 
            color="White" 
            display="flex" 
            alignItems="center" 
            justifyContent="center"
            _disabled={{ pointerEvents: "none", opacity: "0.5" }}
            _loading={{ pointerEvents: "none", opacity: "0.5" }}
        >
            <Text fontSize="16px" fontWeight="500" lineHeight="130%">{buttonText}</Text>
        </Button>
    )
};