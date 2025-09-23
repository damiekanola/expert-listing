import { Heading, Text, VStack } from "@chakra-ui/react";
import { ProceedButton } from "../User";
import { useState } from "react";
import { AuthScreensProps } from "@/utils/types/general";
import { PhoneInput } from "../DevelopmentCompany/CheckPhoneNumber";


export default function CheckPhoneNumber({ selectScreen }: AuthScreensProps) {
    const [phone, setPhone] = useState<{countryCode: string; number: string;}>({countryCode: "+234", number: "" });
    
    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        setPhone((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    };

    return (
        <VStack width="100%" gap="24px">
            <VStack width="100%" py="10px" gap="24px">
                <Heading width="100%" fontSize={{ md: "25px", base: "24px" }} fontWeight="600" lineHeight="130%" color="text.1">One Quick Check Before You Continue</Heading>
                <Text display={{ md: "block", base: "none" }} width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">{`We'll send a quick verification code to your phone to confirm it's you and secure your account.`}</Text>
            </VStack>
            <PhoneInput
                placeholder="Phone Number"
                disclaimer="This number should be a whatsapp number" 
                name="number"
                id="development-company-check-phone-number-input"
                value={phone.number}
                onChange={handleChange}
            />
            <ProceedButton onClick={selectScreen("confirm-phone-number")} />
        </VStack>
    )
};