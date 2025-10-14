import { Box, Heading, Text, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { ProceedButton } from "../User";
import { AuthScreensProps } from "@/utils/types/general";

import * as Yup from "yup";
import { useFormik } from "formik";
import { getAuthVariable } from "@/utils/getters/auth";
import { useEffect, useState } from "react";


export default function LagosStateComplianceCheck({ selectScreen, screen }: AuthScreensProps) {
    const validationSchema = Yup.object({
        registrationNumber: Yup.string().required("Please input Registration Number")
    });

    const formik = useFormik({
        validationSchema,
        initialValues: {
            registrationNumber: ""
        },
        validateOnChange: true,
        validateOnMount: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();
                const body = getAuthVariable("developmentCompanyDetails", "object");

                if (!formik.isValid || typeof body.registration_number !== "string") return;

                body.registration_number = values.registrationNumber;
                localStorage.setItem("developmentCompanyDetails", JSON.stringify(body));
                goToFinalScreen();
            } catch (error) {
                console.error(error);
            }
        }
    });

    const goToFinalScreen = selectScreen("final-step");
    
    const [errorMessages, setErrorMessages] = useState<{ registrationNumber?: string; }>({});
    
    useEffect(() => {
        formik.validateForm()
            .then((result) => {
                setErrorMessages(result);
            });
    }, [formik.values]);
    
    useEffect(() => {
        formik.resetForm();
    }, [screen]);

    return (
        <VStack width="100%" gap="24px">
            <VStack gap={{ md: "24px", base: "16px" }} width="100%" py="10px">
                <Heading width="100%" fontSize="25px" fontWeight="600" lineHeight="130%" color="text.1">Lagos State Compliance Check</Heading>
                <Text width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">Add your LASRERA registration number to build trust with clients and meet local compliance requirements.</Text>
            </VStack>
            <Box width="100%" pointerEvents={formik.isSubmitting ? "none" : "auto"} opacity={formik.isSubmitting ? 0.6 : 1}>
                <InputField
                    name="registrationNumber" 
                    id="company-registeration-name" 
                    inputType="text" 
                    placeholder="LASRERA Registration Number" 
                    value={formik.values.registrationNumber} 
                    onChange={formik.handleChange} 
                    inputStyling={{ onBlur: formik.handleBlur }}
                    isInvalid={Boolean(errorMessages.registrationNumber && formik.touched.registrationNumber && formik.dirty)}
                    errorMessage={errorMessages.registrationNumber}
                />
            </Box>
            <ProceedButton isDisabled={!formik.isValid} isLoading={formik.isSubmitting} onClick={formik.submitForm} />
        </VStack>
    )
}