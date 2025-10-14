import { Heading, Text, VStack } from "@chakra-ui/react";
import { ProceedButton } from "../User";
import { AuthScreensProps } from "@/utils/types/general";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { PhoneInput } from "../DevelopmentCompany/CheckPhoneNumber";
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
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                isInvalid={Boolean(formik.touched.phone && errorMessages.phone && formik.dirty)}
                errorMessage={errorMessages.phone}
            />
            <ProceedButton onClick={formik.submitForm} isDisabled={!formik.isValid} isLoading={isLoading} />
        </VStack>
    )
};