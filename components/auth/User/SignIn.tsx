import { HStack, Text, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { useState } from "react";
import { AuthScreensProps } from "@/utils/types/general";
import { GoogleAndAppleAuth, ProceedButton } from ".";


import * as Yup from 'yup';
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";


export default function SignIn({ selectScreen, handleGlobalScreen }: AuthScreensProps) {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const showPassword = () => {
        setIsPasswordVisible(true);
    };
    const hidePassword = () => {
        setIsPasswordVisible(false);
    };
    
    const validationSchema = Yup.object({
        email: Yup.string().required("Email address is required"),
        password: Yup.string().required("Password is required"),
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            email: "",
            password: ""
        },
        validateOnMount: true,
        onSubmit: async (values) => {
                try {
                await formik.validateForm();
        
                if(!formik.isValid) return;

                const body = {
                    email: values.email,
                    password: values.password
                }
        
                await mutateAsync(body);
                } catch (error) {
                console.error("Form submission error:", error);
                }

        }
    });
    
    const { isPending, mutateAsync } = useMutation({
        mutationFn: signIn,
        onSuccess: () => {
            localStorage.setItem("registrationEmail", "");
            localStorage.setItem("lastPage", "");
            
            const closeModal = handleGlobalScreen("");
            const navigateToOtp = selectScreen("");
            navigateToOtp();
            closeModal();
        },
        onError: (err) => {
            console.error('Mutation error:', err.message);
        },
    });

    const resetOTP = () => {
        localStorage.setItem("registerationEmail", formik.values.email);
        localStorage.setItem("isResendingOTP", "true");
        selectScreen("otp");
    }

    const isLoading = formik.isSubmitting || isPending;

    return (
        <VStack width="100%" pt="32px" pb="24px" gap="24px">
            <VStack width="100%" gap="24px" pointerEvents={isLoading ? "none" : "auto"} opacity={isLoading ? 0.6 : 1}>
                <InputField 
                    name="email" 
                    id="sign-in-email" 
                    inputType="email" 
                    placeholder="Email Address" 
                    value={formik.values.email} 
                    onChange={formik.handleChange} 
                />
                <VStack gap="16px" alignItems="flex-end" width="100%">
                    <InputField 
                        name="password" 
                        id="sign-in-password" 
                        inputType="password" 
                        placeholder="Password" 
                        value={formik.values.password} 
                        onChange={formik.handleChange} 
                        isPassword 
                        isShowingPassword={isPasswordVisible} 
                        showPassword={showPassword} 
                        hidePassword={hidePassword} 
                    />
                    <Text fontSize="14px" fontWeight="500" lineHeight="130%" textDecoration="underline " color="Green.2" onClick={resetOTP}>Forgot Password?</Text>
                </VStack>
            </VStack>
            <VStack width="100%" gap="10px">
                <ProceedButton onClick={formik.submitForm} isLoading={isLoading} isDisabled={!formik.isValid} />  
                <HStack width="100%" py="10px" justify="center">
                    <Text fontSize="14px" lineHeight="100%" fontWeight="500" color="Grey.20" textAlign="center">
                        <Text as="span">New? </Text>
                        <Text as="button"  cursor="pointer" color="Green.2" textDecoration="underline" onClick={selectScreen("sign-up")}>Register here</Text>
                    </Text>
                </HStack>
            </VStack>
            <GoogleAndAppleAuth />
        </VStack>
    )
};


type Result = {
    access: string;
    refresh: string;
    message: string;
    user: {
        id: string;
        email: string;
        first_name: string;
        last_name: string;
        phone_number: string;
        is_email_verified: boolean;
        is_phone_verified: boolean;
        two_factor_enabled: boolean;
        profile: string | null;
        date_of_birth: string | null;
        created_at: string;
        updated_at: string;
    };
};

const signIn = (values: { email: string; password: string; }) => new Promise<Result>(async (resolve, reject) => {
    try {
        const url = "https://expertlisting-a5870bda380c.herokuapp.com/api/v1/auth/professional-login/"
        const response = await axios.post(url, values, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});