import { ChakraProps, Heading, HStack, Text, useToast, VStack } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import InputField from "./InputField";
import { ProceedButton } from "./User";

import * as Yup from "yup";
import { useFormik } from "formik";
import axios from "axios";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getAuthHeaders, getAuthVariable } from "@/utils/getters/auth";
import { submitOTP } from "@/app/api/auth";

type Props = {
    title?: string;
    wrapperStyling?: ChakraProps;
    otpResendStyling?: ChakraProps;
    receivedFrom?: "email" | "phone";
    recipient?: string;
    screen?: string;
    url?: string;
    selectScreen?: (screen: string) => () => void;
    nextScreen?: string;
    isProfessional?: boolean;
}

export default function Otp({ title, url, selectScreen, isProfessional, screen, nextScreen, wrapperStyling={}, otpResendStyling = {}, receivedFrom = "email" }: Props) {
    const toast = useToast();
    const [otpIsInvalid, setOtpIsInvalid] = useState(false);
    const [isResendingOTP, setIsResendingOTP] = useState(false);
    
    const otpValidation = Yup.array().min(6, "OTP must be 6 digits").max(6, "OTP must be 6 digits").of(
        Yup.string().max(1, "Only one digit allowed per space").matches(/^[0-9]*$/, 'Digit can only be between 0 - 9').required("Each digit is required")
    );
    const validationSchema = Yup.object({
        otp: otpValidation,
        email: Yup.string().email("Invalid email address").when([], {
            is: () => receivedFrom === "email",
            then: (schema) => schema.required("Email is required")
        }),
        phone: Yup.string().when([], {
            is: () => receivedFrom === "phone",
            then: (schema) => schema.required("Phone number is required")
        })
    });

    const formik = useFormik({
        validationSchema,
        initialValues: {
            otp: ["", "", "", "", "", ""],
            email: "",
            phone: ""
        },
        validateOnChange: true,
        validateOnMount: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();

                if(!formik.isValid) return;

                const body: { otp: string; email?: string; phone_number?: string; } = {
                    otp: values.otp.join("")
                };
                if (receivedFrom === "email") body.email = values.email;
                else if (receivedFrom === "phone") body.phone_number = values.phone;

                if (!url) throw new Error("No URL provided for OTP submission");

                mutateAsync({ url, otp: body.otp, email: body.email, phone_number: body.phone_number });
            } catch (error) {
                console.error("Form submission error: ", error);
            }
        }
    });

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        reset();
        if (!event.target) return;

        setOtpIsInvalid(false);
        
        const inputName = Number(event.target.name);
        const inputValueString = event.target.value?.replace(/[^0-9]/ig, '');
        const inputValue = inputValueString.length > 1 ? 
            (
                inputValueString.slice(-6)[inputName] ?
                    Number(inputValueString.slice(-6)[inputName]) :
                    NaN
            ) :
            Number(inputValueString[inputValueString.length - 1]);
        
        if (!inputValueString) {
            formik.setFieldValue(`otp[${inputName}]`, "");
            return;
        } else if (inputValueString && !isNaN(inputValue) && !isNaN(inputName)) {
            formik.setFieldValue(`otp[${inputName}]`, inputValue);

            if (inputName < (formik.values.otp.length - 1)) {
                document.getElementById(`otp-field-${inputName + 1}`)?.focus();
            }
        };
    };

    const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
        const index = Number(event.currentTarget.name);

        if (event.key === "ArrowLeft" || (event.key === "Backspace" && !event.currentTarget.value)) {
            if (index > 0) {
                document.getElementById(`otp-field-${index - 1}`)?.focus();
            }
        } else if (event.key === "ArrowRight") {
            if (index < (formik.values.otp.length - 1)) {
                document.getElementById(`otp-field-${index + 1}`)?.focus();
            }
        }
    };

    const handlePaste: React.ClipboardEventHandler<HTMLInputElement> = (event) => {
        const element = event.currentTarget as HTMLInputElement;
        if (!element) return;
        const inputName = Number(element.name);
        const pasteData = event.clipboardData?.getData('text/plain') || '';
        const sanitizedData = pasteData.replace(/[^0-9]/ig, '').split('').slice(0, 6);

        if (sanitizedData?.length === 1) formik.setFieldValue(`otpName[${inputName}]`, sanitizedData[0])
        else if (sanitizedData?.length > 1) {
            for (let i = 0; i < sanitizedData.length; i++) {
                formik.setFieldValue(`otp[${i}]`, sanitizedData[i]);
            }
        };
        
        if (formik.values.otp.every(val => val)) formik.isValid = true;
    }

    const { isPending, isError, reset, mutateAsync } = useMutation({
        mutationFn: submitOTP,
        onSuccess: () => {
            const emailShouldPersist = getAuthVariable("emailShouldPersist", "boolean");
            if (emailShouldPersist && formik.values.email) localStorage.setItem("registrationEmail", formik.values.email);
            if (!selectScreen || !nextScreen) return;
            const navigate = selectScreen(nextScreen);
            navigate();
        },
        onError: (error) => {
            formik.setFieldValue('otp', ["", "", "", "", "", ""]);
            const otpValidationError = Array.isArray((error as any)?.response?.data?.detail) && (error as any)?.response?.data?.detail?.[0] ?
                (error as any)?.response?.data?.detail[0]?.toLowerCase()?.includes("invalid") :
                (error as any)?.response?.data?.detail?.toLowerCase()?.includes("invalid");

            if (otpValidationError) {
                setOtpIsInvalid(true);
            } else {
                const description = (error as Error).message ?
                    (error as Error).message :
                    "Your otp could not be submitted. Please try again."
                toast({
                    title: "Something went wrong",
                    description,
                    status: 'error',
                    duration: 4000,
                    isClosable: true,
                });
            }
        },
    });

    const { isFetching } = useQuery({
        enabled: isResendingOTP && Boolean(formik.values.email || formik.values.phone),
        queryKey: ["resending-otp", isResendingOTP, formik.values.email, formik.values.phone],
        queryFn: async () => {
            try {
                setOtpIsInvalid(false);

                const urlPath = receivedFrom == "phone" ? 
                    "/business/resend-phone-otp/" : 
                    isProfessional ? 
                        "/business/resend-email-otp/" : 
                        "/auth/resend-professional-otp/";
                const url = `https://expertlisting-a5870bda380c.herokuapp.com/api/v1${urlPath}`;
                const body: { email?: string; whatsapp_no?: string; } = {};
                if (receivedFrom === "email") body.email = formik.values.email;
                else if (receivedFrom === "phone") body.whatsapp_no = formik.values.phone;

                await axios.post(url, body, { headers: getAuthHeaders() });
                formik.setFieldValue("otp", ["", "", "", "", "", ""]);
            } catch (error) {
                const description = Array.isArray((error as any)?.response?.data?.detail) && (error as any)?.response?.data?.detail?.[0] ?
                    (error as any)?.response?.data?.detail[0] :
                    (error as any)?.response?.data?.detail || "An error occured when trying to resend the OTP. Please try again";
                toast({
                    title: "Failed to ressend OTP",
                    description,
                    status: 'error',
                    duration: 4000,
                    isClosable: true,
                });
            } finally {
                setIsResendingOTP(false);
            }
        },
    });

    const isLoading = isPending || formik.isSubmitting;

    useEffect(() => {
        formik.resetForm();
        
        if (receivedFrom === "phone") {
            formik.setFieldValue("phone", getAuthVariable("registrationPhone"));
        } else if (receivedFrom === "email") {
            formik.setFieldValue("email", getAuthVariable("registrationEmail"));
        }
        
        const authIsResendingOTP = getAuthVariable("isResendingOTP");
        setIsResendingOTP(authIsResendingOTP === "true");
    }, [screen, receivedFrom]);

    return (
        <VStack width="100%" alignItems="flex-start" gap="14px" pt="20px" {...wrapperStyling}>
            <VStack width="100%" gap={{ md: "24px", base: "16px" }}>
                <Heading width="100%" display={title ? "block" : "none"} fontSize={{ md: "25px", base: "24px" }} fontWeight="600" lineHeight="130%" color="text.1">{title}</Heading>
                <Text width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">
                    <Text>We have sent a 6 digit OTP code to your{receivedFrom == "email" ? " email address "  : " phone number "}<Text as="span" fontWeight="600" color="Grey.2">
                        {receivedFrom === "email" ? `(${formik.values.email})` : formik.values.phone}.</Text> Kindly input to verify and continue</Text>
                </Text>
            </VStack>
            <Text width='100%' minHeight="12px" textAlign="center" fontSize="12px" fontWeight={otpIsInvalid ? "500" : "400"} lineHeight="12px" color={isResendingOTP ? "Grey.20" : otpIsInvalid ? "Red.6" : "transparent"}>
                {
                    isResendingOTP ?
                        "Resending OTP..." :
                        otpIsInvalid ?
                            "Wrong OTP" :
                            ""
                }
            </Text>
            <VStack width="100%" gap="24px">
                <VStack width="100%" gap="16px" pointerEvents={isFetching || isLoading ? "none" : "auto"} opacity={isFetching || isLoading ? 0.6 : 1}>
                    <HStack width="100%" justify="space-between" gap="6px">
                        {
                            formik.values.otp.map((value, index) => (
                                <InputField 
                                    key={index}
                                    inputType="text"
                                    id={`otp-field-${index}`}
                                    name={String(index)}
                                    placeholder={value}
                                    onChange={handleChange}
                                    onKeyDown={handleKeyDown}
                                    isInvalid={isError}
                                    value={formik.values.otp[index] !== null ? formik.values.otp[index] : ""} 
                                    containerStyling={{ maxWidth: "55px" }}
                                    inputStyling={{ onPaste: handlePaste, px: "4px", fontSize: "32px", textAlign: "center", autoComplete: "off" }}
                                />
                            ))
                        }
                    </HStack>
                    <Text fontSize="12px" fontWeight="500" lineHeight='130%' {...otpResendStyling}>{`Didn’t receive OTP? `}<Text as='button' onClick={() => setIsResendingOTP(true)} color="Green.1" textDecoration="underline">Resend OTP</Text></Text>
                </VStack>
                <ProceedButton onClick={formik.submitForm} isLoading={isLoading} isDisabled={isFetching || !formik.isValid} />
            </VStack>
        </VStack>
    )
};