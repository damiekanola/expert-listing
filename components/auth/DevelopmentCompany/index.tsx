
import { Box, Modal, ModalBody, ModalContent, ModalHeader } from "@chakra-ui/react";
import { useState } from "react";
import SignUpHeader from "../Header";
import CheckPhoneNumber from "./CheckPhoneNumber";
import { AuthScreensProps } from "@/utils/types/general";
import ConfirmPhoneNumber from "./ConfirmPhoneNumber";
import SignUpDevelopmentCompany from "./SignUp";
import LagosStateComplianceCheck from "./LagosStateComplianceCheck";
import FinalStep from "./FinalStep";
import ConfirmEmail from "./ConfirmEmail";

export default function ProfessionalSignUp({ handleScreen, onClose, isOpen }: { isOpen: boolean; onClose: () => void; handleScreen: (scrn: string) => () => void; }) {    
    const [screen, setScreen] = useState("sign-in");
    const Screen = getScreen(screen);

    const selectScreen = (scrn: string) => {
        return () => setScreen(scrn);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalContent p="0" m="0" w="100%" maxWidth="none" minHeight="100dvh" bg="background.2" border="none" outline="none" rounded="none">
                <ModalHeader p="0" m="0" position="sticky" top="0">
                    <SignUpHeader closeModal={handleScreen("")} />
                </ModalHeader>
                <ModalBody width="100%" maxWidth="none" p={{ md: "63px 24px", base: "15px 24px 32px" }}>
                    <Box width="100%" maxWidth="500px" mx="auto">
                        <Screen screen={screen} selectScreen={selectScreen} handleGlobalScreen={handleScreen} />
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