import { Button, Center, Heading, HStack, Input, Text, VStack } from "@chakra-ui/react";
import { IoAlertCircleOutline, IoChevronDown } from "react-icons/io5";
import { ProceedButton } from "../User";
import Image from "next/image";
import { AuthScreensProps } from "@/utils/types/general";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { sendOTPToWhatsappNumber } from "@/app/api/auth";
import { useEffect, useState } from "react";

export default function CheckPhoneNumber({ selectScreen }: AuthScreensProps) {
    const validationSchema = Yup.object({
        countryCode: Yup.string().required("Country code is required"),
        phone: Yup.string().min(10, "Phone number can't be less than 10 digits").max(16, "Phone number can't be more than 16 digits").required("Phone number is required"),
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            countryCode: "+234",
            phone: ""
        },
        validateOnMount: true,
        validateOnChange: true,
        onSubmit: async (values) => {
            try {
            await formik.validateForm();
    
            if(!formik.isValid) return;

            await mutateAsync(values.phone);
            } catch (error) {
                console.error("Form submission error:", error);
            }
        }
    });

    const goToConfirmPhoneNumber = selectScreen("confirm-phone-number");
    const { isPending, mutateAsync } = useMutation({
        mutationKey: ["send-phone-otp"],
        mutationFn: sendOTPToWhatsappNumber,
        onSuccess: () => {
            localStorage.setItem("registrationPhone", formik.values.phone);
            goToConfirmPhoneNumber();
        }
    });
        
    const [errorMessages, setErrorMessages] = useState<{ phone?: string; }>({});
    
    useEffect(() => {
        formik.validateForm()
            .then((result) => {
                setErrorMessages(result);
            });
    }, [formik.values]);
    
    const isLoading = formik.isSubmitting || isPending

    return (
        <VStack width="100%" gap="24px">
            <VStack width="100%" py="10px" gap="24px">
                <Heading width="100%" fontSize={{ md: "25px", base: "24px" }} fontWeight="600" lineHeight="130%" color="text.1">One Quick Check Before You Continue</Heading>
                <Text display={{ md: "block", base: "none" }} width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">{`We'll send a quick verification code to your phone to confirm it's you and secure your account.`}</Text>
            </VStack>
            <PhoneInput
                placeholder="Phone Number"
                disclaimer="This number should be a whatsapp number" 
                name="phone"
                id="development-company-check-phone-number-input"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                isInvalid={Boolean(formik.dirty && formik.touched.phone && errorMessages.phone)}
                errorMessage={errorMessages.phone}
            />
            <ProceedButton onClick={formik.submitForm} isDisabled={!formik.isValid} isLoading={isLoading} />
        </VStack>
    )
};

interface PhoneInputProps { 
    id: string; 
    name: string;
    disclaimer?: string;
    placeholder?: string;
    value: string; 
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    onBlur: React.FocusEventHandler<HTMLInputElement>;
    isInvalid?: boolean;
    errorMessage?: string;
}

export function PhoneInput({ disclaimer, id, name, value, onChange, onBlur, isInvalid, errorMessage, placeholder = "Phone Number"}: PhoneInputProps) {
    return (
        <VStack width="100%" gap="6px">
            <HStack gap="0" width="100%" border="1px solid" bg={isInvalid ? "Red.12" : "#FAFAFA"} borderColor={isInvalid ? "Red.9" : "border_color.1"} rounded="8px" overflow="hidden">
                <Button variant="unstyled" display="flex" alignItems="center" justifyContent="center" px="12px" gap="4px" height="58px" roundedRight="none" borderRight="1px solid" borderColor={isInvalid ? "Red.9" : "border_color.1"} rounded="none">
                    <Image width={20} height={15} src="/images/nigerian-flag.jpg" alt="Nigerian flag" style={{ width: "20px", height: "15px", objectFit: "cover", borderRadius: "4px" }} />
                    <Center width="20px" color="Grey.20">
                        <IoChevronDown size={14} />
                    </Center>
                </Button>
                <Input
                    id={id}
                    name={name}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder={placeholder}
                    type="tel"
                    variant="unstyled"
                    flex="1"
                    height="48px"
                    px="12px"
                    fontSize="16px"
                    fontWeight="400"
                    lineHeight="140%"
                    bg="transparent"
                />
            </HStack>
            {
                isInvalid && errorMessage ?
                        <HStack width="100%" gap="4px" color="Red.6">
                            <IoAlertCircleOutline size={16} width="16px" />
                            <Text fontSize="12px" fontWeight="400" lineHeight="150%">{errorMessage}</Text>
                        </HStack> :
                        disclaimer ?
                            <HStack width="100%" gap="4px" color="Grey.20">
                                <IoAlertCircleOutline size={16} width="16px" />
                                <Text fontSize="13px" fontWeight="400" lineHeight="150%">{disclaimer}</Text>
                            </HStack> :
                            null
            }
        </VStack>
    )
};