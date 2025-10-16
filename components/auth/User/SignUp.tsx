import { Text, useToast, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { AuthScreensProps } from "@/utils/types/general";
import { GoogleAuth, ProceedButton } from ".";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { registerUser, submitGoogleAccessToken } from "@/app/api/auth";

export default function SignUp({ selectScreen, handleGlobalScreen }: AuthScreensProps) {
    const toast = useToast();
    const [accessToken, setAccessToken] = useState("");
    const [errorMessages, setErrorMessages] = useState<{ firstName?: string; lastName?: string; email?: string }>({});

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
                toast({
                    title: "Submission failed!",
                    description: (error as Error)?.message || "Could not submit form",
                    position: "top-right",
                    status: 'error',
                    duration: 4000,
                    isClosable: true,
                });
              }

        }
    });

    const { isPending, mutateAsync } = useMutation({
        mutationFn: registerUser,
        onSuccess: (result) => {
            localStorage.setItem("registrationEmail", result.user.email);
            localStorage.setItem("emailShouldPersist", "true");
            localStorage.setItem("authAccessToken", result.access);
            localStorage.setItem("authRefreshToken", result.refresh);
            
            const navigateToOtp = selectScreen("otp");
            navigateToOtp();
        },
        onError: (err) => {
            const emailAlreadyExists = Boolean((err as unknown as any)?.response?.data?.email?.[0]);
            const title = emailAlreadyExists ?
                "Email already exists" :
                "Something went wrong";
            const description = emailAlreadyExists ?
                "This email address already has an account. Please use a different email address." :
                    (err as Error).message ?
                    (err as Error).message :
                "Your account could not be created. Please try again."
            toast({
                title,
                description,
                position: "top-right",
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
        },
    });

    useEffect(() => {
        if (!accessToken) return;

        submitGoogleAccessToken(accessToken)
            .then((result) => {
                localStorage.setItem("registrationEmail", result.user.email);
                localStorage.setItem("authAccessToken", result.access);
                localStorage.setItem("authRefreshToken", result.refresh);

                handleAccessToken("");

                const navigateToPasswordSetup = selectScreen("password-setup");
                navigateToPasswordSetup();
            })
            .catch((error) => {
                console.error(error)
            });
    }, [accessToken]);
    
    useEffect(() => {
        formik.validateForm()
            .then((result) => {
                setErrorMessages(result);
            });
    }, [formik.values]);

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
                    inputStyling={{ onBlur: formik.handleBlur }}
                    isInvalid={Boolean(formik.dirty && formik.touched.firstName && errorMessages.firstName)}
                    errorMessage={errorMessages.firstName}
                />
                <InputField 
                    name="lastName" 
                    id="sign-up-last-name" 
                    inputType="text" 
                    placeholder="Last Name" 
                    value={formik.values.lastName} 
                    onChange={formik.handleChange}
                    inputStyling={{ onBlur: formik.handleBlur }}
                    isInvalid={Boolean(formik.dirty && formik.touched.lastName && errorMessages.lastName)}
                    errorMessage={errorMessages.lastName} 
                />
                <InputField 
                    name="email" 
                    id="sign-up-email" 
                    inputType="email" 
                    placeholder="Email Address" 
                    value={formik.values.email} 
                    onChange={formik.handleChange} 
                    inputStyling={{ onBlur: formik.handleBlur }}
                    isInvalid={Boolean(formik.dirty && formik.touched.email && errorMessages.email)}
                    errorMessage={errorMessages.email}
                />
            </VStack>
            <VStack width="100%" gap="10px">
                <ProceedButton onClick={formik.submitForm} isLoading={isLoading} isDisabled={!formik.isValid} />
                <VStack alignItems="flex-start" gap="16px" width="100%" py="6px" fontSize="14px" fontWeight="500" lineHeight="130%">
                    <Text color="Grey.20">
                        <Text as="span">Have an Expert Listing account? </Text>
                        <Text as="button" onClick={selectScreen("sign-in")} color="Green.1" textDecoration="underline">Sign In</Text>
                    </Text>
                    <Text as="button" onClick={handleGlobalScreen("professional")} color="Green.1" textDecoration="underline">I am a professional</Text>
                </VStack>
            </VStack>
            <GoogleAuth handleAccessToken={handleAccessToken} />
        </VStack>
    );
};