
import { Center, Heading, Modal, ModalContent, ModalHeader, ModalOverlay, useDisclosure } from "@chakra-ui/react";
import { useContext, useEffect, useMemo } from "react";
import ChangePassword from "./ChangePassword";
import DeactivateAccount from "./DeactivateAccount";
import EditDisplayName from "./EditDisplayName";
import EditFullName from "./EditFullName";
import EditProfessionalDetails from "../Professional";
import AgentSignUp from "../Agent";
import DevelopmentSignUp from "../DevelopmentCompany";
import { UserContext } from "@/app/context";
import { IoMdClose } from "react-icons/io";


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

export function Header({ closeModal, title }: { closeModal: () => void; title: string }) {
    return (
        <ModalHeader 
            m="0" 
            width="100%" 
            gap="16px" 
            borderBottom="1px solid" 
            borderBottomColor="border_color.1"
            display="grid" 
            p={{ md: "22px 24px", base: "16px 24px" }} 
            bg={{ md: "transparent", base: "background.2" }} 
            gridTemplateColumns={{ md: "1fr", base: "40px 1fr 40px" }} 
            position={{ md: "static", base: "sticky" }}
            top="0"
        >
            <Center as="button" onClick={closeModal} display={{ md: "none", base: "flex" }} boxSize="42px" border="1px solid" borderColor="border_color.1" rounded="full" boxShadow="2px 3px 12px rgba(0, 0, 0, 0.08)">
                <IoMdClose size={16} />
            </Center>
            <Center>
                <Heading width="100%" textAlign={{ md: "left", base: "center" }} fontSize={{ md: "17px", base: "20px" }} fontWeight="700" lineHeight="100%" color={{ md: "text.1", base: "Grey.2" }}>{title}</Heading>
            </Center>
        </ModalHeader>
    )
}