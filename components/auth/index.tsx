import { Button, ChakraProps, Text, useDisclosure } from "@chakra-ui/react";
import { useEffect } from "react";
import { useState } from "react";

import UserAuth from "./User";
import ProfessionalAuth from "./Professional";
import DevelopmentCompanyAuth from "./DevelopmentCompany";
import AgentAuth from "./Agent";
import BrokerageCompanyAuth from "./BrokerageCompany";


export default function Authentications({ buttonStyling = {}, actionAfterButtonClick }: { actionAfterButtonClick?: () => void; buttonStyling?: ChakraProps }) {
    const [screen, setScreen] = useState("");

    const { onOpen, onClose, isOpen } = useDisclosure();

    const openUser = () => {
        setScreen("user");
        onOpen();

        if (actionAfterButtonClick) actionAfterButtonClick();
    }

    const handleScreen = (scrn: string) => {
        return () => setScreen(scrn);
    }

    useEffect(() => {
        if (!isOpen) setScreen("");
    }, [isOpen, onClose, setScreen]);

    return (
        <>
            <Button variant="unstyled" onClick={openUser} display="flex" alignItems="center" justifyContent="center" height="40px" px="18px" bg="Green.2" color="White" rounded="full" {...buttonStyling}>
                <Text fontSize="16px" fontWeight="500" lineHeight="140%">Sign In</Text>
            </Button>
            <UserAuth isOpen={isOpen && screen == "user"} onClose={onClose} handleScreen={handleScreen} />
            <ProfessionalAuth isOpen={isOpen && screen == "professional"} onClose={onClose} handleScreen={handleScreen} />
            <DevelopmentCompanyAuth isOpen={isOpen && screen == "development-company"} onClose={onClose} handleScreen={handleScreen} />
            <AgentAuth isOpen={isOpen && screen == "agent"} onClose={onClose} handleScreen={handleScreen} />
            <BrokerageCompanyAuth isOpen={isOpen && screen == "brokerage-company"} onClose={onClose} handleScreen={handleScreen} />
        </>
    );
};