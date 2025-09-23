import { Box, Heading, VStack } from "@chakra-ui/react";
import { useState } from "react";
import InputField from "../InputField";
import { PhoneInput } from "../DevelopmentCompany/CheckPhoneNumber";
import SelectInput from "../SelectInput";
import { AuthScreensProps } from "@/utils/types/general";
import { ProceedButton } from "../User";


export default function SignUpDevelopmentCompany({ selectScreen }: AuthScreensProps) {
    const [values, setValues] = useState<{ name: string; email: string; phone: string; countryCode: string; website: string; companyAge: string; location: string; }>({ name: "", email: "", phone: "", countryCode: "+234", website: "", companyAge: "", location: "" });

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;

        setValues((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    };
    const selectLocation = (location: string) => {
        if (location) {

        }
    };

    return (
        <VStack width="100%" gap="24px">
            <Box width="100%" py="10px" gap="24px">
                <Heading width="100%" fontSize={{ md: "25px", base: "24px" }} fontWeight="600" lineHeight="130%" color="text.1">{`Let’s get to know you`}</Heading>
            </Box>
            <VStack width="100%" gap="24px">
                <InputField
                    name="name" 
                    id="company-name" 
                    inputType="text" 
                    placeholder="Company Name" 
                    value={values.name} 
                    onChange={handleChange} 
                />
                <InputField 
                    name="email" 
                    id="company-email" 
                    inputType="email" 
                    placeholder="Company Email Address" 
                    value={values.email} 
                    onChange={handleChange} 
                />
                <PhoneInput
                    placeholder="Company's Phone Number"
                    name="phone"
                    id="company-phone-number"
                    value={values.phone}
                    onChange={handleChange}
                />
                <InputField 
                    name="website" 
                    id="company-website" 
                    inputType="url" 
                    placeholder="Company Website (Optional)" 
                    value={values.website} 
                    onChange={handleChange} 
                />
                <InputField 
                    name="companyAge" 
                    id="company-age" 
                    inputType="text" 
                    placeholder="How long have you been in business?" 
                    value={values.companyAge} 
                    onChange={handleChange} 
                />
                <SelectInput
                    name="location" 
                    id="company-location" 
                    placeholder="Operating Location" 
                    value={values.companyAge} 
                    onChange={handleChange} 
                    options={[]}
                    selectOption={selectLocation}
                />
            </VStack>
            <ProceedButton onClick={selectScreen("lagos-state-compliance")} />
        </VStack>
    );
};