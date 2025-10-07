import { LightbulbIcon, UserIcon } from "@/components/assets";
import { Box, Center, Flex, Heading, HStack, Image, Input, List, ListItem, Text, useToast, VStack } from "@chakra-ui/react";
import FileInput from "../FileInput";
import React, { useContext, useEffect, useState } from "react";
import { ProceedButton } from "../User";
import { GoCheckCircleFill, GoXCircleFill } from "react-icons/go";
import { FaCircle } from "react-icons/fa6";
import { AuthScreensProps } from "@/utils/types/general";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { getAuthVariable } from "@/utils/getters/auth";
import { registerBusiness, uploadFile } from "@/app/api/auth";
import { UserContext } from "@/app/context";
import { URL_REGEX } from "./SignUp";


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
            "Group Photos",
            "Casual Photos",
            "Sunglasses or Hat",
            "Busy and Cluttered Backgrounds"
        ]
    },
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 1MB in bytes
const SUPPORTED_FORMATS = [
  "image/jpg",
  "image/jpeg",
  "image/png",
  "application/pdf"
];

export default function FinalStep({ screen, handleGlobalScreen }: AuthScreensProps) {
    const { getUserDetails } = useContext(UserContext);
    const toast = useToast();
    
    const [profilePicture, setProfilePicture] = useState("");
    const handleFile = (field: string) => {
        return (file: File) => {
            formik.setFieldValue(field, file);
        }
    };
    const removeFile = (field: string) => {
        return () => {
            formik.setFieldValue(field, null)
        }
    };
    const handleLogoChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target.files?.[0]) return;
        const file = event.target.files[0];
        const fileReader = new FileReader();

        fileReader.readAsDataURL(file);
        fileReader.onloadend = () => {
            setProfilePicture(String(fileReader.result));
        };

        formik.setFieldValue('profilePic', file);
    }

    const validationSchema = Yup.object({
        companyLogo: Yup
            .mixed()
            .nullable()
            .required("Company logo is required")
            .test(
                "fileSize",
                "File size must be less than 10MB",
                (value) => {
                    return value && (value as File).size <= MAX_FILE_SIZE;
                }
            )
            .test(
                "fileType",
                "Unsupported file format (only JPG, PNG, PDF)",
                (value) => {
                    return value && SUPPORTED_FORMATS.includes((value as File).type);
                }
            ),
        profilePic: Yup
            .mixed()
            .nullable()
            .required("A Profile picture is required")
            .test(
                "fileSize",
                "File size must be less than 10MB",
                (value) => {
                    return value && (value as File).size <= MAX_FILE_SIZE;
                }
            )
            .test(
                "fileType",
                "Unsupported file format (only JPG, PNG, PDF)",
                (value) => {
                    return value && SUPPORTED_FORMATS.includes((value as File).type);
                }
            ),
        document: Yup
            .mixed()
            .nullable()
            .required("CAC Document is required")
            .test(
                "fileSize",
                "File size must be less than 10MB",
                (value) => {
                    return value && (value as File).size <= MAX_FILE_SIZE;
                }
            )
            .test(
                "fileType",
                "Unsupported file format (only JPG, PNG, PDF)",
                (value) => {
                    return value && SUPPORTED_FORMATS.includes((value as File).type);
                }
            ),
        name: Yup.string().required("Company name is required"),
        email: Yup.string().email("Invalid Email Address").required("Company email is required"),
        phone: Yup.string().required("Company phone number is required"),
        website: Yup.string().matches(URL_REGEX, "URL is invalid"),
        location: Yup.string().required("Location is required"),
        yearsInBusiness: Yup.number().min(0).required("Years in business is required"),
        registrationNumber: Yup.string().required("Registration number is required")
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            companyLogo: null,
            profilePic: null,
            document: null,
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
                const [profilePic, document, companyLogo] = (await Promise.all([values.profilePic, values.document, values.companyLogo].map(uploadFile))).map((result) => result.file_url);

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
            const closeScreen = handleGlobalScreen("");
            closeScreen();
            getUserDetails();

            toast({
                title: 'Business account created.',
                description: "You can now explore and use your business account.",
                status: 'success',
                duration: 4000,
                isClosable: true,
            })
        },
        onError: (err) => {
            console.error('Mutation error:', err.message);

            const errorMessage = (err as Error)?.message || "Your account could not be created. Please try again.";
            toast({
                title: 'Something went wrong.',
                description: errorMessage,
                status: 'error',
                duration: 4000,
                isClosable: true,
            })
        },
    });
    
    const isLoading = formik.isSubmitting || isPending;

    useEffect(() => {
        formik.resetForm();

        const body = getAuthVariable("developmentCompanyDetails", "object");
        
        if (!body) return;
        formik.setFieldValue("name", body.name);
        formik.setFieldValue("email", body.company_email);
        formik.setFieldValue("website", body.website);
        formik.setFieldValue("yearsInBusiness", body.years_in_business);
        formik.setFieldValue("location", body.location);
        formik.setFieldValue("phone", body.alternate_phone_number);
        formik.setFieldValue("registrationNumber", body.registration_number);
    }, [screen]);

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
                                profilePicture ?
                                    <Image src={profilePicture} alt="Company logo" flex="1" width="100%" height="100%" objectFit="cover" /> :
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
                        id="cac-document-file"
                        name="document"
                        placeholder="CAC Document"
                        file={formik.values.document as File | null}
                        handleFile={handleFile('document')}
                        removeFile={removeFile('document')}
                        accept="image/jpg, image/jpeg, image/png, application/pdf"
                    />
                    <FileInput
                        id="company-logo-file"
                        name="companyLogo"
                        placeholder="Company Logo"
                        file={formik.values.companyLogo as File | null}
                        handleFile={handleFile('companyLogo')}
                        removeFile={removeFile('companyLogo')}
                        accept="image/jpg, image/jpeg, image/png, application/pdf"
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
                pointerEvents="none"
                _hover={{ opacity: "1", pointerEvents: "auto" }}
                _peerHover={{ opacity: "1", pointerEvents: "auto" }}
                _peerFocus={{ opacity: "1", pointerEvents: "auto" }}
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