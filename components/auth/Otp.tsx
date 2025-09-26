import { ChakraProps, Heading, HStack, Text, VStack } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import InputField from "./InputField";
import { ProceedButton } from "./User";

import * as Yup from "yup";
import { useFormik } from "formik";
import axios from "axios";
import { useMutation, useQuery } from "@tanstack/react-query";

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
    const [isResendingOTP, setIsResendingOTP] = useState(false);

    const { isFetching } = useQuery({
        enabled: isResendingOTP,
        queryKey: ["resending-otp", isResendingOTP],
        queryFn: async () => {
            try {
                const urlPath = receivedFrom == "phone" ? "/business/resend-phone-otp/" : isProfessional ? "/business/resend-email-otp/" : "/auth/resend-professional-otp/"
                const url = `https://expertlisting-a5870bda380c.herokuapp.com/api/v1${urlPath}`;
                const body: { email?: string; whatsapp_no?: string; } = {};
                if (receivedFrom === "email") body.email = localStorage.getItem("registrationEmail") || undefined;
                else if (receivedFrom === "phone") body.whatsapp_no = localStorage.getItem("registrationPhone") || undefined;

                await axios.post(url, body, { headers: { "Content-Type": "application/json" } });
            } catch (error) {
                console.error(error);
            } finally {
                setIsResendingOTP(false);
            }
        },
    });
    
    const otpValidation = Yup.array().min(6, "OTP must be 6 digits").max(6, "OTP must be 6 digits").of(
        Yup.number().nullable().min(0, "Each digit must be between 0 and 9").max(9, "Each digit must be between 0 and 9").required("Each digit is required")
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
            otp: [null, null, null, null, null, null],
            email: "",
            phone: ""
        },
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

                await mutateAsync({ url, otp: body.otp, email: body.email, phone_number: body.phone_number });
            } catch (error) {
                console.error("Form submission error:", error);
            }
        }
    })

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target.value) {
            formik.setFieldValue(`otp[${event.target.name}]`, null);
            if ((Number(event.target.name) > 0)) document.getElementById(`otp-field-${Number(event.target.name) - 1}`)?.focus();
        }
        else if (!event.target || isNaN(Number(event.target.value)) || isNaN(Number(event.target.name))) return;
        const inputValue = event.target.value;
        const numberValue = Number(event.target.value[inputValue.length - 1]);

        formik.setFieldValue(`otp[${event.target.name}]`, numberValue);
        if (Number(event.target.name) < formik.values.otp.length - 1) document.getElementById(`otp-field-${Number(event.target.name) + 1}`)?.focus();
    };

    const { isPending, mutateAsync } = useMutation({
        mutationFn: submitOTP,
        onSuccess: () => {
            if (!selectScreen || !nextScreen) return;
            const navigate = selectScreen(nextScreen);
            navigate();
        },
        onError: (err) => {
            console.error('Mutation error:', err.message);
        },
    });

    const isLoading = isPending || formik.isSubmitting;

    useEffect(() => {
        const email = localStorage.getItem("registrationEmail");
        const phone = localStorage.getItem("registrationPhone");
        
        if (receivedFrom === "email" && email) {
            formik.setFieldValue("email", email);
        } else if (receivedFrom === "phone" && phone) {
            formik.setFieldValue("phone", phone);
        }
        
        setIsResendingOTP(localStorage.getItem("isResendingOTP") === "true");
    }, [screen]);

    return (
        <VStack width="100%" alignItems="flex-start" gap={{ md: "30px", base: "24px" }} pt="20px" {...wrapperStyling}>
            <VStack width="100%" gap={{ md: "24px", base: "16px" }}>
                <Heading width="100%" display={title ? "block" : "none"} fontSize={{ md: "25px", base: "24px" }} fontWeight="600" lineHeight="130%" color="text.1">{title}</Heading>
                <Text width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">
                    <Text>We have sent a 6 digit OTP code to your{receivedFrom == "email" ? " email address "  : " phone number "}<Text as="span" fontWeight="600" color="Grey.2">
                        {receivedFrom === "email" ? formik.values.email || "(yourmail@email.com)" : formik.values.phone || "+234 701 901 1234"}.</Text> Kindly input to verify and continue</Text>
                </Text>
            </VStack>
            <VStack width="100%" gap="24px">
                <VStack width="100%" gap="16px" pointerEvents={isFetching || isLoading ? "none" : "auto"} opacity={isFetching || isLoading ? 0.6 : 1}>
                    <HStack width="100%" justify="space-between" gap="0">
                        {
                            formik.values.otp.map((value, index) => (
                                <InputField 
                                    key={index}
                                    id={`otp-field-${index}`}
                                    name={String(index)}
                                    value={formik.values.otp[index] !== null ? String(formik.values.otp[index]) : ""} 
                                    inputType="text"
                                    placeholder={value !== null ? value : ""}
                                    onChange={handleChange}
                                    inputStyling={{ px: "4px", fontSize: "32px", textAlign: "center" }}
                                    maxWidth="55px"
                                />
                            ))
                        }
                    </HStack>
                    <Text fontSize="12px" fontWeight="500" lineHeight='130%' {...otpResendStyling}>{`Didn’t receive OTP? `}<Text as='button' onClick={() => setIsResendingOTP(true)} color="Green.2" textDecoration="underline">Resend OTP</Text></Text>
                </VStack>
                <ProceedButton onClick={formik.submitForm} isLoading={isLoading} isDisabled={isFetching || !formik.isValid} />
            </VStack>
        </VStack>
    )
};

const submitOTP = ({ url, ...values }: { url: string, otp: string; email?: string; phone_number?: string; }) => new Promise(async (resolve, reject) => {
    try {
        const response = await axios.post(url, values, { headers: { 'Content-Type': 'application/json' } });
        resolve(response.data);
    } catch (error) {
        reject(error)
    }
});