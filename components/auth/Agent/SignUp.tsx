import { Box, Heading, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { PhoneInput } from "../DevelopmentCompany/CheckPhoneNumber";
import SelectInput from "../SelectInput";
import { AuthScreensProps } from "@/utils/types/general";
import { ProceedButton } from "../User";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useEffect } from "react";


export default function SignUpCompany({ selectScreen, screen }: AuthScreensProps) {    
    const validationSchema = Yup.object({
        name: Yup.string(),
        phone: Yup.string().min(10, "Phone number can't be less than 10 characters").max(16, "Phone number can't be more than 16 characters").required("Phone number is required"),
        countryCode: Yup.string().required("Country code is required"),
        website: Yup.string().url("Invalid URL").required("Website is required"),
        location: Yup.string().required("Your location is required")
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            name: "",
            countryCode: "+234",
            phone: "",
            website: "",
            location: ""
        },
        validateOnMount: true,
        onSubmit: async (values) => {
                try {
                await formik.validateForm();
        
                if(!formik.isValid) return;

                const body = {
                    name: values.name,
                    website: values.website,
                    location: values.location,
                    alternate_phone_number: values.phone,
                    company_email: "",
                    years_in_business: "",
                    registration_number: "",
                };
                
                localStorage.setItem("developmentCompanyDetails", JSON.stringify(body));
                goToLagosStateComplianceScreen();
            } catch (error) {
                console.error("Form submission error:", error);
            }

        }
    });

    const goToLagosStateComplianceScreen = selectScreen("lagos-state-compliance");

    const isLoading = formik.isSubmitting;
    
    useEffect(() => {
        formik.resetForm();
        localStorage.removeItem("devlopmentCompanyDetails");
    }, [screen]);

    return (
        <VStack width="100%" gap="24px">
            <Box width="100%" py="10px" gap="24px">
                <Heading width="100%" fontSize={{ md: "25px", base: "24px" }} fontWeight="600" lineHeight="130%" color="text.1">{`Let's get to know you`}</Heading>
            </Box>
            <VStack width="100%" gap="24px" opacity={isLoading ? 0.6 : 1} pointerEvents={isLoading ? "none" : "auto"}>
                <PhoneInput
                    placeholder="Alternate Phone Number"
                    name="phone"
                    id="agent-phone-number"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                />
                <InputField
                    name="name" 
                    id="agent-name" 
                    inputType="text" 
                    placeholder="Name of Agency (Optional)" 
                    value={formik.values.name} 
                    onChange={formik.handleChange} 
                />
                <InputField 
                    name="website" 
                    id="agent-website" 
                    inputType="url" 
                    placeholder="Website / Portfolio URL" 
                    value={formik.values.website} 
                    onChange={formik.handleChange} 
                />
                <SelectInput
                    name="location" 
                    id="company-location" 
                    placeholder="Operating Location" 
                    value={formik.values.location} 
                    onChange={formik.handleChange} 
                    options={[]}
                    selectOption={formik.handleChange}
                />
            </VStack>
            <ProceedButton isLoading={isLoading} isDisabled={!formik.isValid} onClick={formik.submitForm} />
        </VStack>
    );
};