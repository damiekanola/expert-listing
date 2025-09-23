import { Text, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { useState } from "react";
import { AuthScreensProps } from "@/utils/types/general";

export default function SignUp({}: AuthScreensProps) {
    const [values, setValues] = useState<{ firstName: string; lastName: string; email: string; }>({ firstName: "", lastName: "", email: "" });

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        const fieldName = event.target.name as keyof typeof values;
        setValues((prev) => ({ ...prev, [fieldName]: event.target.value }));
    };
    
    return (
        <VStack width="100%" pt={{ md: "40px", base: "25px" }} pb="24px" gap="24px">
            <InputField 
                name="firstName" 
                id="sign-up-first-name" 
                inputType="text" 
                placeholder="First Name" 
                value={values.firstName} 
                onChange={handleChange} 
            />
            <InputField 
                name="lastName" 
                id="sign-up-last-name" 
                inputType="text" 
                placeholder="Last Name" 
                value={values.lastName} 
                onChange={handleChange} 
            />
            <InputField 
                name="email" 
                id="sign-up-email" 
                inputType="email" 
                placeholder="Email Address" 
                value={values.email} 
                onChange={handleChange} 
            />
        </VStack>
    )
};

export function SignUpFooterText({ selectScreen, handleGlobalScreen }: AuthScreensProps) {
    return (
        <VStack alignItems="flex-start" gap="16px" width="100%" py="10px">
            <Text fontSize="14px" fontWeight="500" color="Grey.20">
                <Text as="span">Have an Expert Listing account? </Text>
                <Text as="button" onClick={selectScreen("sign-in")} color="Green.2" textDecoration="underline">Sign In</Text>
            </Text>
            <Text as="button" onClick={handleGlobalScreen("professional")} color="Green.2" textDecoration="underline">I am a professional</Text>
        </VStack>
    )
}