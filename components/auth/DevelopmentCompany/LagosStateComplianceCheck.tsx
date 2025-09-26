import { Box, Heading, Text, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { ProceedButton } from "../User";
import { AuthScreensProps } from "@/utils/types/general";

import * as Yup from "yup";
import { useFormik } from "formik";


export default function LagosStateComplianceCheck({ selectScreen }: AuthScreensProps) {
    const validationSchema = Yup.object({
        registrationNumber: Yup.string().required("Please input Registration Number")
    });

    const formik = useFormik({
        validationSchema,
        initialValues: {
            registerationNumber: ""
        },
        validateOnChange: true,
        validateOnMount: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();
                const bodyString = localStorage.getItem("developmentCompanyDetails");
                const body = JSON.parse(bodyString || "{}");

                if (!formik.isValid || typeof body.registration_number !== "string") return;

                body.registration_number = values.registerationNumber;
                JSON.stringify("developmentCompanyDetails", body);
                selectScreen("final-step");
            } catch (error) {
                console.error(error);
            }
        }
    });

    return (
        <VStack width="100%" gap="24px">
            <VStack gap={{ md: "24px", base: "16px" }} width="100%" py="10px">
                <Heading width="100%" fontSize="25px" fontWeight="600" lineHeight="130%" color="text.1">Lagos State Compliance Check</Heading>
                <Text width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">Add your LASRERA registration number to build trust with clients and meet local compliance requirements.</Text>
            </VStack>
            <Box width="100%" pointerEvents={formik.isSubmitting ? "none" : "auto"} opacity={formik.isSubmitting ? 0.6 : 1}>
                <InputField
                    name="registerationNumber" 
                    id="company-registeration-name" 
                    inputType="text" 
                    placeholder="LASRERA Registration Number" 
                    value={formik.values.registerationNumber} 
                    onChange={formik.handleChange} 
                />
            </Box>
            <ProceedButton isDisabled={!formik.isValid} isLoading={formik.isSubmitting} onClick={formik.submitForm} />
        </VStack>
    )
}