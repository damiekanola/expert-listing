import { Box, HStack, Text, useToast, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { useEffect, useState } from "react";
import { AuthScreensProps } from "@/utils/types/general";
import { GoogleAuth, ProceedButton } from ".";


import * as Yup from 'yup';
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { submitGoogleAccessToken } from "./SignUp";


export default function SignIn({ selectScreen, handleGlobalScreen }: AuthScreensProps) {
    const toast = useToast();
    const [accessToken, setAccessToken] = useState("");

    const handleAccessToken = (value: string) => {
        setAccessToken(value);
    };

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
        onSuccess: (result) => {
            localStorage.setItem("authAccessToken", result.access);
            localStorage.setItem("authRefreshToken", result.refresh);

            const closeModal = handleGlobalScreen("");
            const goToDefaultPage = selectScreen("");
            goToDefaultPage();
            closeModal();

            toast({
                title: "Signed in successfully",
                description: ` Welcome back, ${result.user.first_name}!`,
                status: 'success',
                duration: 4000,
                isClosable: true,
            })
        },
        onError: (err) => {
            const description = (err as Error)?.message || "Please check your credentials and try again.";

            toast({
                title: "Could not sign in",
                description,
                status: 'error',
                duration: 4000,
                isClosable: true,
            })
        },
    });

    const resetOTP = () => {
        localStorage.setItem("registrationEmail", formik.values.email);
        localStorage.setItem("isResendingOTP", "true");
        localStorage.setItem("isResettingPassword", "true");
        localStorage.setItem("emailShouldPersist", "true");
        
        const goToOTP = selectScreen("otp");
        goToOTP();
    }

    const isLoading = formik.isSubmitting || isPending;
    
    useEffect(() => {
        if (!accessToken) return;

        submitGoogleAccessToken(accessToken)
            .then((result) => {
                localStorage.setItem("authAccessToken", result.access);
                localStorage.setItem("authRefreshToken", result.refresh);

                const closeModal = handleGlobalScreen("");
                const goToDefaultPage = selectScreen("");
                goToDefaultPage();
                closeModal();

                toast({
                    title: "Signed in successfully",
                    description: ` Welcome back, ${result.user.first_name}!`,
                    status: 'success',
                    duration: 4000,
                    isClosable: true,
                });
            })
            .catch((error) => {
                console.error(error)
            });
    }, [accessToken]);

    return (
        <VStack width="100%" pt="32px" gap="24px">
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
                    <Box onClick={resetOTP} as="button" fontSize="14px" fontWeight="500" lineHeight="130%" textDecoration="underline " color="Green.2">Forgot Password?</Box>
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
            <GoogleAuth handleAccessToken={handleAccessToken} />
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