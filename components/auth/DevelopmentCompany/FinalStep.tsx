import { LightbulbIcon, UserIcon } from "@/components/assets";
import { Box, Center, Flex, Heading, HStack, Image, Input, List, ListItem, Text, VStack } from "@chakra-ui/react";
import FileInput from "../FileInput";
import React, { useEffect, useState } from "react";
import { ProceedButton } from "../User";
import { GoCheckCircleFill, GoXCircleFill } from "react-icons/go";
import { FaCircle } from "react-icons/fa6";
import { AuthScreensProps } from "@/utils/types/general";

import * as Yup from "yup";
import { TriangleProps } from "react-loader-spinner";
import axios from "axios";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";

type Document = {file: File; base64String?: string} | null;

const TIPS = [
    {
        title: "Use",
        Icon: GoCheckCircleFill,
        tips: [
            "Business Professional Attire", 
            "Friendly, confident expression",
            "Well-lit and clear image",
            "Direct eye contact"
        ]
    },
    {
        title: "Don't Use",
        Icon: GoXCircleFill,
        tips: [
            "Business Professional Attire", 
            "Friendly, confident expression",
            "Well-lit and clear image",
            "Direct eye contact"
        ]
    },
]

export default function FinalStep({ screen, handleGlobalScreen }: AuthScreensProps) {
    const [files, setFiles] = useState<{ profilePic: Document; document: Document; companyLogo: Document }>({ profilePic: null, document: null, companyLogo: null });

    const handleFile = (field: string) => {
        return (file: File, base64String?: string) => {
            if (!base64String) return;
            setFiles((prev) => ({ ...prev, [field]: {file, base64String} }));
            formik.setFieldValue(field, base64String);
        }
    };
    const removeFile = (field: string) => {
        return () => {
            setFiles((prev) => ({ ...prev, [field]: null }));
        }
    };
    const handleLogoChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target.files?.[0]) return;
        const file = event.target.files[0];
        const fileReader = new FileReader();

        fileReader.readAsDataURL(file);
        fileReader.onload = () => {
            setFiles((prev) => ({ ...prev, profilePic: { file, base64String: String(fileReader.result) } }));
            formik.setFieldValue("profilePic", fileReader.result);
        };
    }

    const validationSchema = Yup.object({
        companyLogo: Yup.string().required("Company logo is required"),
        profilePic: Yup.string().required("Profile picture is required"),
        document: Yup.string().required("Document is required"),   
        name: Yup.string().required("Company name is required"),
        email: Yup.string().email("Invalid Email Address").required("Company email is required"),
        phone: Yup.string().required("Company phone number is required"),
        website: Yup.string().required("Company website is required"),
        location: Yup.string().required("Location is required"),
        yearsInBusiness: Yup.number().min(0).required("Years in business is required"),
        registrationNumber: Yup.string().required("Registration number is required")
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            companyLogo: "",
            profilePic: "",
            document: "",
            name: "",
            email: "",
            phone: "",
            website: "",
            location: "",
            yearsInBusiness: 0,
            registrationNumber: ""
        },
        validateOnMount: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();
        
                if(!formik.isValid) return;
                const [profilePic, document, companyLogo] = (await Promise.all([values.profilePic, values.document, values.companyLogo].map(uploadBase64))).map((result) => result.file_url);

                const body = {
                    name: values.name,
                    company_email: values.email,
                    website: values.website,
                    years_in_business: values.yearsInBusiness,
                    location: values.location,
                    alternate_phone_number: values.phone,
                    registration_number: values.registrationNumber,
                    logo: profilePic,
                    kyc: {
                        cac_document: document,
                        personal_id: companyLogo
                    }
                };

                await mutateAsync(body);
            } catch (error) {
                console.error("Form submission error:", error);
            }

        }
    });
    
    const { isPending, mutateAsync } = useMutation({
        mutationFn: registerBusiness,
        onSuccess: () => {
            localStorage.setItem("developmentCompanyDetails", "");
            const closeScreen = handleGlobalScreen("");
            closeScreen();
        },
        onError: (err) => {
            console.error('Mutation error:', err.message);
        },
    });
    
    const isLoading = formik.isSubmitting || isPending;

    useEffect(() => {
        const bodyString = localStorage.getItem("developmentCompanyDetails");
        const bodyObject = JSON.parse(bodyString || "{}");

        if (!bodyObject) return;
        formik.setFieldValue("name", bodyObject.name);
        formik.setFieldValue("email", bodyObject.company_email);
        formik.setFieldValue("website", bodyObject.website);
        formik.setFieldValue("yearsInBusiness", bodyObject.years_in_business);
        formik.setFieldValue("location", location);
        formik.setFieldValue("phone", bodyObject.alternate_phone_number);
        formik.setFieldValue("registrationNumber", bodyObject.registration_number);

    }, [screen])

    return (
        <VStack width="100%" gap="24px">
            <VStack gap={{ md: "24px", base: "16px" }} width="100%" py="10px">
                <Heading width="100%" fontSize="25px" fontWeight="600" lineHeight="130%" color="text.1">{`Let’s Get to Know Your Business More`}</Heading>
                <Text width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">Upload your business documents to verify your company and build trust with potential clients.</Text>
            </VStack>
            <VStack gap="20px" width="100%" pointerEvents={isLoading ? "none" : "auto"} opacity={isLoading ? 0.6 : 1}>
                <HStack width="100%" align="center" justify="space-between" gap="24px">
                    <Flex as="label" htmlFor="dev-comp-logo" align="center" gap="10px">
                        <Input type="file" variant="unstyled" display="none" id="dev-comp-logo" name="profilePic" onChange={handleLogoChange} accept="image/*" />
                        <Center width="90px" height="90px" border="2px solid" borderColor="border_color.1" rounded="full" overflow="hidden">
                            {
                                files.profilePic?.base64String ?
                                    <Image src={files.profilePic?.base64String} alt="Company logo" flex="1" width="100%" height="100%" objectFit="cover" /> :
                                    <UserIcon boxSize="40px" baseColor="Grey.1" />
                            }
                        </Center>
                        <Center height="48px" rounded="full" border="1px solid" borderColor="border_color.1" px="20px">
                            <Text fontSize="16px" fontWeight="500" lineHeight="24px">Upload Photo</Text>
                        </Center>
                    </Flex>
                    <Tips />
                </HStack>
                <Box width="100%">
                    <FileInput
                        isConvertingToBase64
                        id="cac-document-file"
                        name="document"
                        placeholder="CAC Document"
                        file={files.document?.file}
                        handleFile={handleFile('document')}
                        removeFile={removeFile('document')}
                    />
                    <FileInput
                        isConvertingToBase64
                        id="company-logo-file"
                        name="companyLogo"
                        placeholder="Company Logo"
                        file={files.companyLogo?.file}
                        handleFile={handleFile('companyLogo')}
                        removeFile={removeFile('companyLogo')}
                    />
                </Box>
            </VStack>
            <ProceedButton isLoading={isLoading} isDisabled={!formik.isValid} onClick={formik.submitForm} />
        </VStack>
    )
};

export function Tips() {

    return (
        <Box position="relative">
            <Center className="peer" gap="4px" as="button">
                <LightbulbIcon boxSize="20px" baseColor="Green.2" />
                <Text fontSize="16px" fontWeight="500" lineHeight="100%" color="Green.2" textDecoration="underline">Profile Tips</Text>
            </Center>
            <Box 
                position="absolute"
                zIndex="1"
                display="block"
                top={{ lg: "50%", base: "calc(100% + 8px)" }}
                left={{ lg: "calc(100% + 16px)", base: "auto" }}
                right={{ lg: "auto", md: "calc(100% + 16px)", base: "0" }}
                transform={{ lg: "translateY(-50%)" }}
                boxShadow="none"
                dropShadow="none"
                width={{ sm: "388px", base: "280px" }}
                bg="background.2"
                border="1px solid"
                borderColor="border_color.1"
                rounded="21.5px"
                transition="0.3s"
                opacity="0"
                _peerHover={{ opacity: "1" }}
                _peerFocus={{ opacity: "1" }}
            >
                <Text width="100%" fontSize="17.07px" fontWeight="600" lineHeight="100%" p="20px" borderBottom="1px solid" borderColor="border_color.1">What makes a good profile picture</Text>
                <VStack width="100%" p="20px" gap="28px">
                    {
                        TIPS.map(({ title, Icon, tips }) => (
                            <VStack key={title} width="100%" gap="8px">
                                <HStack width="100%" gap="6px">
                                    <Center width="24px" height="24px" color="Green.2"><Icon size={20} /></Center>
                                    <Text fontSize="20px" fontWeight="500" color="Grey.2">{title}</Text>
                                </HStack>
                                <List width="100%">
                                    {
                                        tips.map((tip) => (
                                            <ListItem key={tip} width="100%" display="flex" alignItems="center" justifyContent="flex-start" gap="6px" color="Grey.19">
                                                <Center width="24px"><FaCircle size={6} width="6px" /></Center>
                                                <Text fontSize="15px" fontWeight="400" lineHeight="21px">{tip}</Text>
                                            </ListItem>
                                        ))
                                    }
                                </List>
                            </VStack>
                        ))
                    }
                    <Text width="100%" fontSize="13px" fontWeight="500" lineHeight="24px" textDecoration="underline" color="Green.2">See more profile building tips →</Text>
                </VStack>
            </Box>
        </Box>
    )
};


type Params = {
    name: string;
    company_email: string;
    website: string;
    years_in_business: number;
    location: string;
    alternate_phone_number: string;
    registration_number: string;
    logo: string;
    kyc: {
        cac_document: string;
        personal_id: string;
    };
};

type Result = {
    details: string;
    data: {
        id: number;
        kyc: {
            id: number;
            deleted_at: string | null;
            created_at: string | null;
            updated_at: string | null;
            cac_document: string;
            personal_id: string;
            business: number;
        };
        deleted_at: string | null;
        created_at: string | null;
        updated_at: string | null;
        business_email: string;
        industry: string;
        whatsapp_no: string;
        country_code: string;
        name: TriangleProps;
        company_email: string;
        website: string;
        years_in_business: number;
        location: string;
        alternate_phone_number: string;
        registration_number: string;
        logo: string;
        is_email_verified: boolean;
        is_phone_number_verified: boolean;
    }
}

const registerBusiness = (values: Params) => new Promise<Result>(async (resolve, reject) => {
    try {
        const url = "https://expertlisting-a5870bda380c.herokuapp.com/api/v1/business/";
        const response = await axios.patch(url, values, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});


type FileResult = {file_url: string; message: string;};

const uploadBase64 = (value: string) => new Promise<FileResult>(async (resolve, reject) => {
    try {
        const url = "https://expertlisting-a5870bda380c.herokuapp.com/api/v1/storage/upload/base64/"
        const response = await axios.post(url, { file_data: value }, { headers: {'Content-Type': "application/json"} });
        return response.data;
    } catch (error) {
        reject(error);
    }
});