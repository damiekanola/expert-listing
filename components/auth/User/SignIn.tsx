import { Box, HStack, Text, useToast, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { useContext, useEffect, useState } from "react";
import { AuthScreensProps } from "@/utils/types/general";
import { GoogleAuth, ProceedButton } from ".";


import * as Yup from 'yup';
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { signIn, submitGoogleAccessToken } from "@/app/api/auth";
import { UserContext } from "@/app/context";


export default function SignIn({ selectScreen, handleGlobalScreen }: AuthScreensProps) {
    const { getUserDetails } = useContext(UserContext);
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
        
                mutateAsync(body);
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
            getUserDetails();

            toast({
                position: "top-right",
                title: "Signed in successfully",
                description: ` Welcome back, ${result.user.first_name}!`,
                status: 'success',
                duration: 4000,
                isClosable: true,
            });
        },
        onError: (err) => {
            const isUserDeactivated = (err as any)?.response?.data?.code?.includes("user_inactive");
            const description = isUserDeactivated ?
                "Your account has been deactivated. Please contact support for assistance." :
                (err as any)?.response?.data?.error?.[0]?.includes("credentials") ?
                    "Email address or password is incorrect" :
                    (err as Error)?.message || "Please check your credentials and try again.";

            toast({
                position: 'top-right',
                title: "Sign in failed!",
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
                getUserDetails();

                toast({
                    position: "top-right",
                    title: "Signed in successfully",
                    description: ` Welcome back, ${result.user.first_name}!`,
                    status: 'success',
                    duration: 4000,
                    isClosable: true,
                });
            })
            .catch(() => {
                toast({
                    position: "top-right",
                    title: "Google sign in failed",
                    description: "We could not sign you in with your Google account, please try again.",
                    status: 'error',
                    duration: 4000,
                    isClosable: true,
                });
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
                        inputType={isPasswordVisible ? "text" : "password"}
                        placeholder="Password" 
                        value={formik.values.password} 
                        onChange={formik.handleChange} 
                        isPassword 
                        isShowingPassword={isPasswordVisible} 
                        showPassword={showPassword} 
                        hidePassword={hidePassword} 
                    />
                    <Box onClick={resetOTP} as="button" fontSize="14px" fontWeight="500" lineHeight="130%" textDecoration="underline " color="Green.1">Forgot Password?</Box>
                </VStack>
            </VStack>
            <VStack width="100%" gap="10px">
                <ProceedButton onClick={formik.submitForm} isLoading={isLoading} isDisabled={!formik.isValid} />  
                <HStack width="100%" py="10px" justify="center">
                    <Text fontSize="14px" lineHeight="100%" fontWeight="500" color="Grey.20" textAlign="center">
                        <Text as="span">New? </Text>
                        <Text as="button"  cursor="pointer" color="Green.1" textDecoration="underline" onClick={selectScreen("sign-up")}>Register here</Text>
                    </Text>
                </HStack>
            </VStack>
            <GoogleAuth handleAccessToken={handleAccessToken} />
        </VStack>
    )
};