import { Heading, Text, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { ProceedButton } from "../User";
import { useState } from "react";
import { AuthScreensProps } from "@/utils/types/general";



export default function LagosStateComplianceCheck({ selectScreen }: AuthScreensProps) {
    const [registerationNumber, setRegisterationNumber] = useState("");
    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        setRegisterationNumber(event.target.value);
    }
    return (
        <VStack width="100%" gap="24px">
            <VStack gap={{ md: "24px", base: "16px" }} width="100%" py="10px">
                <Heading width="100%" fontSize="25px" fontWeight="600" lineHeight="130%" color="text.1">Lagos State Compliance Check</Heading>
                <Text width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">Add your LASRERA registration number to build trust with clients and meet local compliance requirements.</Text>
            </VStack>
            <InputField
                name="registerationNumber" 
                id="company-registeration-name" 
                inputType="text" 
                placeholder="LASRERA Registration Number" 
                value={registerationNumber} 
                onChange={handleChange} 
            />
            <ProceedButton onClick={selectScreen("final-step")} />
        </VStack>
    )
}