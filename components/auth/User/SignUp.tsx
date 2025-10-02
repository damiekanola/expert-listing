import { Text, useToast, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { AuthScreensProps } from "@/utils/types/general";
import { GoogleAuth, ProceedButton } from ".";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";

export default function SignUp({ selectScreen, handleGlobalScreen }: AuthScreensProps) {
    const toast = useToast();
    const [accessToken, setAccessToken] = useState("");

    const handleAccessToken = (value: string) => {
        setAccessToken(value);
    }

    const validationSchema = Yup.object({
        firstName: Yup.string().required("First name is required"),
        lastName: Yup.string().required("Last name is required"),
        email: Yup.string().email("Invalid email address").required("Email is required"),   
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            firstName: "",
            lastName: "",
            email: ""
        },
        validateOnMount: true,
        onSubmit: async (values) => {
              try {
                await formik.validateForm();
        
                if(!formik.isValid) return;

                const body = {
                  email: values.email,
                  first_name: values.firstName,
                  last_name: values.lastName,
                  user_type: "customer"
                }
        
                await mutateAsync(body);
              } catch (error) {
                console.error("Form submission error:", error);
              }

        }
    });

    const { isPending, mutateAsync } = useMutation({
        mutationFn: registerUser,
        onSuccess: (result) => {
            localStorage.setItem("registrationEmail", result.user.email);
            localStorage.setItem("emailShouldPersist", "true");
            localStorage.setItem("authSignUpAccessToken", result.access);
            localStorage.setItem("authSignUpRefreshToken", result.refresh);
            
            const navigateToOtp = selectScreen("otp");
            navigateToOtp();
        },
        onError: (err) => {
            const errorMessage = (err as Error)?.message || "Your account could not be created. Please try again.";

            toast({
                title: 'Something went wrong.',
                description: errorMessage,
                status: 'error',
                duration: 4000,
                isClosable: true,
            })
        },
    });

    useEffect(() => {
        if (!accessToken) return;

        submitGoogleAccessToken(accessToken)
            .then((result) => {
                localStorage.setItem("registrationEmail", result.user.email);
                localStorage.setItem("authSignUpAccessToken", result.access);
                localStorage.setItem("authSignUpRefreshToken", result.refresh);

                handleAccessToken("");

                const navigateToPasswordSetup = selectScreen("password-setup");
                navigateToPasswordSetup();
            })
            .catch((error) => {
                console.error(error)
            });
    }, [accessToken]);

    const isLoading = formik.isSubmitting || isPending;
    
    return (
        <VStack width="100%" pt={{ md: "32px", base: "25px" }} gap="24px">
            <VStack width="100%" gap="24px" pointerEvents={isLoading ? "none" : "auto"} opacity={isLoading ? 0.6 : 1}>
                <InputField 
                    name="firstName" 
                    id="sign-up-first-name" 
                    inputType="text" 
                    placeholder="First Name" 
                    value={formik.values.firstName} 
                    onChange={formik.handleChange} 
                />
                <InputField 
                    name="lastName" 
                    id="sign-up-last-name" 
                    inputType="text" 
                    placeholder="Last Name" 
                    value={formik.values.lastName} 
                    onChange={formik.handleChange} 
                />
                <InputField 
                    name="email" 
                    id="sign-up-email" 
                    inputType="email" 
                    placeholder="Email Address" 
                    value={formik.values.email} 
                    onChange={formik.handleChange} 
                />
            </VStack>
            <VStack width="100%" gap="10px">
                <ProceedButton onClick={formik.submitForm} isLoading={isLoading} isDisabled={!formik.isValid} />
                <VStack alignItems="flex-start" gap="16px" width="100%" py="6px" fontSize="14px" fontWeight="500" lineHeight="130%">
                    <Text color="Grey.20">
                        <Text as="span">Have an Expert Listing account? </Text>
                        <Text as="button" onClick={selectScreen("sign-in")} color="Green.2" textDecoration="underline">Sign In</Text>
                    </Text>
                    <Text as="button" onClick={handleGlobalScreen("professional")} color="Green.2" textDecoration="underline">I am a professional</Text>
                </VStack>
            </VStack>
            <GoogleAuth handleAccessToken={handleAccessToken} />
        </VStack>
    );
};

type User = {first_name: string; last_name: string; email: string; user_type: string;};

const registerUser = (values: User) => new Promise<Result>(async (resolve, reject) => {
    try {
        const url = "https://expertlisting-a5870bda380c.herokuapp.com/api/v1/auth/register/"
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

type Result = {
    access: string;
    refresh: string;
    user: {
        id: string;
        email: string;
        first_name: string;
        last_name: string;
        phone_number: string;
        is_email_verified: boolean;
        is_phone_verified: boolean;
        two_factor_enabled: boolean;
        profile_image: string | null;
        date_of_birth: string | null;
        created_at: string;
        updated_at: string;
    }
}

export const submitGoogleAccessToken = (access_token: string) => new Promise<Result>(async (resolve, reject) => {
    try {
        const response = await axios.post("https://expertlisting-a5870bda380c.herokuapp.com/api/v1/auth/google/", { access_token, user_type: "customer" }, {
            headers: {
                "Content-Type": "application/json"
            }
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
})