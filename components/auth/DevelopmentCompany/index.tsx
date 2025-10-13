
import { Box, Modal, ModalBody, ModalContent, ModalHeader } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import SignUpHeader from "../Header";
import CheckPhoneNumber from "./CheckPhoneNumber";
import { AuthScreenModalProps, AuthScreensProps } from "@/utils/types/general";
import ConfirmPhoneNumber from "./ConfirmPhoneNumber";
import SignUpDevelopmentCompany from "./SignUp";
import LagosStateComplianceCheck from "./LagosStateComplianceCheck";
import FinalStep from "./FinalStep";
import ConfirmEmail from "./ConfirmEmail";
import PasswordSetup from "./PasswordSetup";

export default function ProfessionalSignUp({ isEdittingProfessionalDetails, handleGlobalScreen, onClose, isOpen }: AuthScreenModalProps) {    
    const [screen, setScreen] = useState("");
    const Screen = getScreen(screen);

    const selectScreen = (scrn: string) => {
        return () => setScreen(scrn);
    };

    useEffect(() => {
        if (isOpen) setScreen(isEdittingProfessionalDetails ? "register" : "confirm-email");
    }, [isOpen, isEdittingProfessionalDetails]);

    return (
        <Modal isOpen={isOpen} onClose={onClose} closeOnEsc={false}>
            <ModalContent p="0" m="0" w="100%" maxWidth="none" minHeight="100dvh" bg="background.2" border="none" outline="none" rounded="none">
                <ModalHeader p="0" m="0" position="sticky" top="0">
                    <SignUpHeader closeModal={handleGlobalScreen("")} />
                </ModalHeader>
                <ModalBody width="100%" maxWidth="none" p={{ md: "58px 24px", base: "15px 24px 32px" }}>
                    <Box width="100%" maxWidth="500px" mx="auto">
                        <Screen screen={screen} selectScreen={selectScreen} handleGlobalScreen={handleGlobalScreen} />
                    </Box>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
};


type ModalBodyComponent = ((props: AuthScreensProps) => JSX.Element);

function getScreen(screen: string): ModalBodyComponent {
    switch (screen) {
        case "check-phone-number":
            return CheckPhoneNumber
        case "confirm-phone-number":
            return ConfirmPhoneNumber;
        case "password-setup":
            return PasswordSetup;
        case "register":
            return SignUpDevelopmentCompany;
        case "lagos-state-compliance":
            return LagosStateComplianceCheck;
        case "final-step":
            return FinalStep;
        default:
            return ConfirmEmail;
    }
};