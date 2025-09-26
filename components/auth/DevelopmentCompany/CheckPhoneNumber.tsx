import { Button, Center, Heading, HStack, Input, Text, VStack } from "@chakra-ui/react";
import { IoAlertCircleOutline, IoChevronDown } from "react-icons/io5";
import { ProceedButton } from "../User";
import Image from "next/image";
import { useState } from "react";
import { AuthScreensProps } from "@/utils/types/general";

import * as Yup from "yup";
import { useFormik } from "formik";

export default function CheckPhoneNumber({ selectScreen }: AuthScreensProps) {
    const [phone, setPhone] = useState<{countryCode: string; number: string;}>({countryCode: "+234", number: "" });
    
    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        setPhone((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    };

    const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/
        
    const validationSchema = Yup.object({
        countryCode: Yup.string().required("Country code is required"),
        phone: Yup.string().matches(phoneRegExp, 'Phone number is not valid'),
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            countryCode: "234",
            phone: ""
        },
        validateOnMount: true,
        onSubmit: async (values) => {
            try {
            await formik.validateForm();
    
            if(!formik.isValid) return;
            resetOTP(values.phone);
            } catch (error) {
                console.error("Form submission error:", error);
            }
        }
    });

    const resetOTP = (phoneNumber: string) => {
        localStorage.setItem("registerationPhone", phoneNumber);
        localStorage.setItem("isResendingOTP", "true");
        selectScreen("confirm-phone-number");
    }
    
    const isLoading = formik.isSubmitting;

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
                value={phone.number}
                onChange={handleChange}
            />
            <ProceedButton onClick={formik.submitForm} isDisabled={formik.isValid} isLoading={isLoading} />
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
}

export function PhoneInput({ disclaimer, id, name, value, onChange, placeholder = "Phone Number"}: PhoneInputProps) {
    return (
        <VStack width="100%" gap="6px">
            <HStack gap="0" width="100%" border="1px solid" borderColor="border_color.1" bg="#FAFAFA" rounded="8px" overflow="hidden">
                <Button variant="unstyled" display="flex" alignItems="center" justifyContent="center" px="12px" gap="4px" height="58px" roundedRight="none" borderRight="1px solid" borderColor="border_color.1" rounded="none">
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