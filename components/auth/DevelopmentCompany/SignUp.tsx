import { Box, Heading, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { PhoneInput } from "./CheckPhoneNumber";
import SelectInput from "../SelectInput";
import { AuthScreensProps } from "@/utils/types/general";
import { ProceedButton } from "../User";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { useGetAddressAutoComplete } from "@/components/home/ListingFilter/PlaceSelection";


export const URL_REGEX = /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/;

export default function SignUpDevelopmentCompany({ selectScreen, screen }: AuthScreensProps) {

    const validationSchema = Yup.object({
        name: Yup.string().required("First name is required"),
        email: Yup.string().email("Invalid email address").required("Email is required"),
        phone: Yup.string().min(10, "Phone number can't be less than 10 characters").max(16, "Phone number can't be more than 16 characters").required("Phone number is required"),
        countryCode: Yup.string().required("Country code is required"),
        website: Yup.string().matches(URL_REGEX, "Please use a valid url"),
        companyAge: Yup.string().matches(/^\d+$/, "Please use only numbers").min(0, "Company age can't be less than zero").required("Your company has to have age"),
        location: Yup.string().required("Your location is required")
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            name: "",
            email: "",
            countryCode: "+234",
            phone: "",
            website: "",
            companyAge: "",
            location: ""
        },
        validateOnMount: true,
        onSubmit: async (values) => {
                try {
                await formik.validateForm();
        
                if(!formik.isValid) return;

                const body = {
                    name: values.name,
                    company_email: values.email,
                    website: values.website,
                    years_in_business: values.companyAge,
                    location: values.location,
                    alternate_phone_number: values.phone,
                    registration_number: ""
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

    const selectLocation = (value: string) => {
        formik.setFieldValue('location', value);
        formik.setFieldTouched('location', true);
    };
    const { handleInputChange, results } = useGetAddressAutoComplete({ selectLocation });
    
    const [errorMessages, setErrorMessages] = useState<{ name?: string; email?: string; phone?: string; countryCode?: string; website?: string; companyAge?: string; location?: string }>({});
    
    useEffect(() => {
        formik.validateForm()
            .then((result) => {
                setErrorMessages(result);
            });
    }, [formik.values]);

    useEffect(() => {
        formik.resetForm();
        localStorage.removeItem("devlopmentCompanyDetails");
    }, [screen]);

    return (
        <VStack width="100%" gap="24px">
            <Box width="100%" py="10px" gap="24px">
                <Heading width="100%" fontSize={{ md: "25px", base: "24px" }} fontWeight="600" lineHeight="130%" color="text.1">{`Let’s get to know you`}</Heading>
            </Box>
            <VStack width="100%" gap="24px" opacity={isLoading ? 0.6 : 1} pointerEvents={isLoading ? "none" : "auto"}>
                <InputField
                    name="name" 
                    id="company-name" 
                    inputType="text" 
                    placeholder="Company Name" 
                    value={formik.values.name} 
                    onChange={formik.handleChange}
                    inputStyling={{ onBlur: formik.handleBlur }}
                    isInvalid={Boolean(formik.touched.name && errorMessages.name)}
                    errorMessage={errorMessages.name}
                />
                <InputField 
                    name="email" 
                    id="company-email" 
                    inputType="email" 
                    placeholder="Company Email Address" 
                    value={formik.values.email} 
                    onChange={formik.handleChange} 
                    inputStyling={{ onBlur: formik.handleBlur }}
                    isInvalid={Boolean(formik.touched.email && errorMessages.email)}
                    errorMessage={errorMessages.email}
                />
                <PhoneInput
                    placeholder="Company's Phone Number"
                    name="phone"
                    id="company-phone-number"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    isInvalid={Boolean(formik.touched.phone && errorMessages.phone)}
                    errorMessage={errorMessages.phone}
                />
                <InputField 
                    name="website" 
                    id="company-website" 
                    inputType="url" 
                    placeholder="Company Website (Optional)" 
                    value={formik.values.website} 
                    onChange={formik.handleChange}
                    inputStyling={{ onBlur: formik.handleBlur }}
                    isInvalid={Boolean(formik.touched.website && errorMessages.website)}
                    errorMessage={errorMessages.website}
                />
                <InputField 
                    name="companyAge" 
                    id="company-age" 
                    inputType="number" 
                    placeholder="How many years have you been in business?" 
                    value={formik.values.companyAge} 
                    onChange={formik.handleChange} 
                    inputStyling={{ onBlur: formik.handleBlur }}
                    isInvalid={Boolean(formik.touched.companyAge && errorMessages.companyAge)}
                    errorMessage={errorMessages.companyAge}
                />
                <SelectInput
                    name="location" 
                    id="company-location" 
                    placeholder="Operating Location" 
                    value={formik.values.location} 
                    onChange={handleInputChange} 
                    onBlur={formik.handleBlur}
                    options={results}
                    handleClick={selectLocation}
                    isInvalid={Boolean(formik.touched.location && formik.errors.location)}
                    errorMessage={formik.errors.location}
                />
            </VStack>
            <ProceedButton isLoading={isLoading} isDisabled={!formik.isValid} onClick={formik.submitForm} />
        </VStack>
    );
};