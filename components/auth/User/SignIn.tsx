import { HStack, Text, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { useState } from "react";
import { AuthScreensProps } from "@/utils/types/general";


export default function SignIn({ selectScreen }: AuthScreensProps) {
    const [values, setValues] = useState<{ email: string; password: string }>({ email: "", password: "" });
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        const fieldName = event.target.name == "email" ? "email" : "password";
        setValues((prev) => ({...prev, [fieldName]: event.target.value }));
    };

    const showPassword = () => {
        setIsPasswordVisible(true);
    };
    const hidePassword = () => {
        setIsPasswordVisible(false);
    }

    return (
        <VStack width="100%" pt={{ md: "40px", base: "32px" }} pb="24px" gap="24px">
            <InputField 
                name="email" 
                id="sign-in-email" 
                inputType="email" 
                placeholder="Email Address" 
                value={values.password} 
                onChange={handleChange} 
            />
            <VStack gap="16px" alignItems="flex-end" width="100%">
                <InputField 
                    name="password" 
                    id="sign-in-password" 
                    inputType="password" 
                    placeholder="Password" 
                    value={values.email} 
                    onChange={handleChange} 
                    isPassword 
                    isShowingPassword={isPasswordVisible} 
                    showPassword={showPassword} 
                    hidePassword={hidePassword} 
                />
                <Text fontSize="14px" fontWeight="500" lineHeight="130%" textDecoration="underline " color="Green.2" onClick={selectScreen("otp")}>Forgot Password?</Text>
            </VStack>
        </VStack>
    )
};

export function SignInFooterText({ selectScreen }: AuthScreensProps) {
    return (
        <HStack width="100%" py="10px" justify="center">
            <Text fontSize="14px" fontWeight="500" color="Grey.20" textAlign="center">
                <Text as="span">New? </Text>
                <Text as="button"  cursor="pointer" color="Green.2" textDecoration="underline" onClick={selectScreen("sign-up")}>Register here</Text>
            </Text>
        </HStack>
    )
}