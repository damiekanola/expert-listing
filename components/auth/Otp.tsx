import { ChakraProps, Heading, HStack, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";
import InputField from "./InputField";


type Props = {
    title?: string;
    wrapperStyling?: ChakraProps;
    otpResendStyling?: ChakraProps;
    receivedFrom?: "email" | "phone";
    recipient?: string;
    selectScreen?: (screen: string) => void;
}

export default function Otp({ title, wrapperStyling={}, otpResendStyling = {}, receivedFrom = "email", recipient }: Props) {
    const [otp, setOtp] = useState<number[]>([0, 0, 0, 0, 0, 0]);

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target || isNaN(Number(event.target.value)) || isNaN(Number(event.target.name))) return;
        const inputValue = event.target.value;
        const numberValue = Number(event.target.value[inputValue.length - 1]);
        setOtp((prev) => prev.map((value, index) => index === Number(event.target.name) ? numberValue: value));
    }

    return (
        <VStack width="100%" alignItems="flex-start" gap="30px" pt="10px" pb="24px" {...wrapperStyling}>
            <VStack width="100%" py="10px" gap="24px">
                <Heading width="100%" display={title ? "block" : "none"} fontSize="25px" fontWeight="600" lineHeight="130%" color="text.1">{title}</Heading>
                <Text width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">
                    <Text>We have sent a 6 digit OTP code to your{receivedFrom == "email" ? " email address"  : " phone number"}<Text as="span" fontWeight="600" color="Grey.2">{recipient ? recipient : receivedFrom === "email" ? "(yourmail@email.com)" : "+234 701 901 1234"}.</Text> Kindly input to verify and continue</Text>
                </Text>
            </VStack>
            <VStack width="100%" gap="16px">
                <HStack width="100%" justify="space-between" gap="0">
                    {
                        otp.map((value, index) => (
                            <InputField 
                                key={index}
                                id={`otp-field-${index}`}
                                name={String(index)}
                                value={String(otp[index])} 
                                inputType="text"
                                placeholder={String(value)}
                                onChange={handleChange}
                                inputStyling={{ px: "4px", fontSize: "32px", textAlign: "center" }}
                                width="55px"
                            />
                        ))
                    }
                </HStack>
                <Text fontSize="12px" fontWeight="500" lineHeight='130%' mt="18px" {...otpResendStyling}>{`Didn’t receive OTP? `}<Text as='span' color="Green.2" textDecoration="underline">Resend OTP</Text></Text>
            </VStack>
        </VStack>
    )
}