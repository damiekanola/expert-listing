import { Button, ChakraProps, Text, useDisclosure } from "@chakra-ui/react";
import { useContext, useEffect } from "react";
import { useState } from "react";

import UserAuth from "./User";
import ProfessionalAuth from "./Professional";
import DevelopmentCompanyAuth from "./DevelopmentCompany";
import AgentAuth from "./Agent";
import BrokerageCompanyAuth from "./BrokerageCompany";
import { UserContext } from "@/app/context";
import UserDropDown from "./UserDropDown";


export default function Authentications({ buttonStyling = {}, actionAfterButtonClick }: { actionAfterButtonClick?: () => void; buttonStyling?: ChakraProps }) {
    const { userDetails, getUserDetails } = useContext(UserContext);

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

    useEffect(() => {
        getUserDetails();
    }, []);

    return (
        <>
            {
                userDetails ?
                    <UserDropDown /> :
                    <Button variant="unstyled" onClick={openUser} display="flex" alignItems="center" justifyContent="center" height="40px" px="18px" bg="Green.2" color="White" rounded="full" {...buttonStyling}>
                        <Text fontSize="16px" fontWeight="500" lineHeight="140%">Sign In</Text>
                    </Button>
            }
            <UserAuth isOpen={isOpen && !userDetails && screen == "user"} onClose={onClose} handleScreen={handleScreen} />
            <ProfessionalAuth isOpen={isOpen && !userDetails && screen == "professional"} globalScreen={screen} onClose={onClose} handleScreen={handleScreen} />
            <DevelopmentCompanyAuth isOpen={isOpen && !userDetails && screen == "development"} onClose={onClose} handleScreen={handleScreen} />
            <AgentAuth isOpen={isOpen && !userDetails && screen == "agent"} onClose={onClose} handleScreen={handleScreen} />
            <BrokerageCompanyAuth isOpen={isOpen && !userDetails && screen == "brokerage"} onClose={onClose} handleScreen={handleScreen} />
        </>
    );
};