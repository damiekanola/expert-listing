
import { Modal, ModalContent, ModalOverlay, useDisclosure } from "@chakra-ui/react";
import { useContext, useEffect, useMemo } from "react";
import ChangePassword from "./ChangePassword";
import DeactivateAccount from "./DeactivateAccount";
import EditDisplayName from "./EditDisplayName";
import EditFullName from "./EditFullName";
import EditProfessionalDetails from "../Professional";
import AgentSignUp from "../Agent";
import DevelopmentSignUp from "../DevelopmentCompany";
import { UserContext } from "@/app/context";


export default function EditUserProfile({ screen, handleScreen, resetProfile }: { screen: string; handleScreen: (val: string) => () => void; resetProfile: () => void }) {
    const { userDetails } = useContext(UserContext);

    const { isOpen, onOpen, onClose } = useDisclosure();

    const handleClose = () => {
        handleScreen("")();
        onClose();
    }

    const Screen = useMemo(() => {
        switch (screen) {
            case "change-password":
                return ChangePassword;
            case "deactivate-account":
                return DeactivateAccount;
            case "edit-display-name":
                return EditDisplayName;
            case "edit-full-name":
                return EditFullName;
            case "edit-professional-details":
                return EditProfessionalDetails;
            case "agent":
                return AgentSignUp;
            case "development":
                return DevelopmentSignUp;
            default:
                return null;
        }
    }, [screen]);

    useEffect(() => {
        if (screen && userDetails) {
            onOpen();
        } else {
            onClose();
        }
    }, [screen, onOpen, handleScreen, userDetails]);

    return (
        <Modal onClose={onClose} isOpen={isOpen} isCentered>
            <ModalOverlay bg="rgba(0, 0, 0, 0.4)" />
            <ModalContent>
                {
                    Screen ?
                        <Screen 
                            isOpen={isOpen}
                            onClose={handleClose} 
                            globalScreen={screen} 
                            handleGlobalScreen={handleScreen} 
                            resetProfile={resetProfile}
                            isEdittingProfessionalDetails 
                        /> :
                        null
                }
            </ModalContent>
        </Modal>
    )
};