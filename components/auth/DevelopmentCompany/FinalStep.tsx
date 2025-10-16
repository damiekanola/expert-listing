import { LightbulbIcon, UserIcon } from "@/components/assets";
import { Box, Center, Flex, Heading, HStack, Image, List, ListItem, Text, useToast, VStack } from "@chakra-ui/react";
import FileInput, { DefaultFileStateProps, SelectedFileStateProps, UploadedFileLink, type CustomFile } from "../FileInput";
import React, { useContext, useEffect, useRef, useState } from "react";
import { ProceedButton } from "../User";
import { GoCheckCircleFill, GoXCircleFill } from "react-icons/go";
import { FaCircle } from "react-icons/fa6";
import { AuthScreensProps } from "@/utils/types/general";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { getAuthVariable } from "@/utils/getters/auth";
import { registerBusiness } from "@/app/api/auth";
import { UserContext } from "@/app/context";
import { URL_REGEX } from "./SignUp";
import { IoAlertCircleOutline } from "react-icons/io5";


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

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB in bytes

export default function FinalStep({ screen, handleGlobalScreen }: AuthScreensProps) {
    const { getUserDetails } = useContext(UserContext);
    const toast = useToast();

    const uploadedFileLinks = useRef<{ profilePic?: string; document?: string; companyLogo?: string }>({});
    const formValues = useRef({ name: "", company_email: "", website: "", years_in_business: "", location: "", alternate_phone_number: "", registration_number: "", logo: "", kyc: { cac_document: "", personal_id: "" }});
    const [isUploading, setIsUploading] = useState({ profilePic: false, companyLogo: false, document: false });
    const [errorMessages, setErrorMessages] = useState<{ profilePic?: string; document?: string; companyLogo?: string }>({});

    const startUploading = () => setIsUploading({ profilePic: true, companyLogo: true, document: true });
    const stopUploading = (field: string) => () => setIsUploading((prev) => ({ ...prev, [field]: false }));

    const handleFile = (field: string) => (file: CustomFile[]) => {
        setErrorMessages((prev) => ({ ...prev, [field]: undefined }))
        formik.setFieldValue(field, file[0]?.file?.name || null);
        formik.setFieldTouched(field, true);
        formik.setFieldError(field, undefined);
    };
    const handleError = (field: string) => (errorMessage?: string) => {
        setErrorMessages((prev) => ({ ...prev, [field]: errorMessage }));
        formik.setFieldError(field, errorMessage);
        formik.setFieldValue(field, null);
        formik.setFieldTouched(field, true);
    };
    const onUploadSuccess = (files: UploadedFileLink[]) => {
        const file = files[0];
        uploadedFileLinks.current[file.category as keyof typeof uploadedFileLinks.current] = file.link;
        
        stopUploading(file.category)();
        if (uploadedFileLinks.current.companyLogo && uploadedFileLinks.current.document && uploadedFileLinks.current.profilePic) {
            formValues.current.logo = uploadedFileLinks.current.companyLogo;
            formValues.current.kyc.cac_document = uploadedFileLinks.current.document;
            formValues.current.kyc.personal_id = uploadedFileLinks.current.profilePic;
            uploadedFileLinks.current = {};
            mutateAsync(formValues.current);
        }
    };
    const onUploadFailed = () => {
        setIsUploading({ profilePic: false, companyLogo: false, document: false });
    };

    const validationSchema = Yup.object({
        companyLogo: Yup.string().nullable().required("Company logo is required"),
        profilePic: Yup.string().nullable().required("A Profile picture is required"),
        document: Yup.string().nullable().required("CAC Document is required"),
        name: Yup.string().required("Company name is required"),
        email: Yup.string().email("Invalid Email Address").required("Company email is required"),
        phone: Yup.string().required("Company phone number is required"),
        website: Yup.string().matches(URL_REGEX, "URL is invalid"),
        location: Yup.string().required("Location is required"),
        yearsInBusiness: Yup.string().required("Years in business is required"),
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
            yearsInBusiness: "",
            registrationNumber: ""
        },
        validateOnMount: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();
                if(!formik.isValid) return;
                formValues.current = {
                    name: values.name,
                    company_email: values.email,
                    website: values.website,
                    years_in_business: values.yearsInBusiness,
                    location: values.location,
                    alternate_phone_number: values.phone,
                    registration_number: values.registrationNumber,
                    logo: "",
                    kyc: {
                        cac_document: "",
                        personal_id: ""
                    }
                };
                startUploading();
            } catch (error) {
                const description = (error as any)?.response?.data?.detail?.[0] || "Something went wrong when trying to submit the form, please try again.";

                toast({
                    position: "top-right",
                    title: 'Form submission failed.',
                    description,
                    status: 'error',
                    duration: 4000,
                    isClosable: true,
                })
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
                position: "top-right",
                title: 'Business account created.',
                description: "You can now explore and use your business account.",
                status: 'success',
                duration: 4000,
                isClosable: true,
            })
        },
        onError: (err) => {
            const errorMessage = (err as Error)?.message || "Your account could not be created. Please try again.";
            toast({
                position: "top-right",
                title: 'Something went wrong.',
                description: errorMessage,
                status: 'error',
                duration: 4000,
                isClosable: true,
            })
        },
    });
    
    const isProfilePicInvalid = Boolean(formik.dirty && formik.touched.profilePic && errorMessages.profilePic);
    const isLoading = formik.isSubmitting || isPending || isUploading.companyLogo || isUploading.document || isUploading.profilePic;

    useEffect(() => {
        formik.validateForm()
            .then((result) => {
                setErrorMessages(result);
            });
    }, [formik.values]);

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
                <FileInput
                    category="profilePic"
                    placeholder="Upload Photo"
                    handleFileChange={handleFile('profilePic')}
                    handleFileError={handleError('profilePic')}
                    onUploadSuccess={onUploadSuccess}
                    onUploadFailed={onUploadFailed}
                    acceptedFileTypes="image/jpg, image/jpeg, image/png"
                    isInvalid={isProfilePicInvalid}
                    renderDefaultState={ProfilePictureInput as unknown as (props: DefaultFileStateProps) => JSX.Element}
                    renderSelectedState={ProfilePictureInput as unknown as (props: SelectedFileStateProps) => JSX.Element}
                    parentIsUploading={isUploading.profilePic}
                    errorMessage={errorMessages.profilePic}
                    maxFileSize={MAX_FILE_SIZE}
                />
                <VStack width="100%" gap="6px">
                    <Box width="100%">
                        <FileInput
                            category="document"
                            placeholder="CAC Document"
                            handleFileChange={handleFile('document')}
                            handleFileError={handleError('document')}
                            onUploadSuccess={onUploadSuccess}
                            onUploadFailed={onUploadFailed}
                            acceptedFileTypes="image/jpg, image/jpeg, image/png, application/pdf"
                            isInvalid={Boolean(formik.dirty && formik.touched.document && errorMessages.document)}
                            maxFileSize={MAX_FILE_SIZE}
                        />
                        <FileInput
                            category="companyLogo"
                            placeholder="Company Logo"
                            handleFileChange={handleFile('companyLogo')}
                            handleFileError={handleError('companyLogo')}
                            onUploadSuccess={onUploadSuccess}
                            onUploadFailed={onUploadFailed}
                            acceptedFileTypes="image/jpg, image/jpeg, image/png, application/pdf"
                            isInvalid={Boolean(formik.dirty && formik.touched.companyLogo && errorMessages.companyLogo)}
                            maxFileSize={MAX_FILE_SIZE}
                        />
                    </Box>
                    {
                        ((formik.touched.companyLogo && errorMessages.companyLogo) || (formik.touched.document && errorMessages) && formik.dirty) ?
                            <VStack width="100%" gap="4px">
                                {
                                    [formik.touched.document ? errorMessages.document : '', formik.touched.companyLogo ? errorMessages.companyLogo : ''].map((message, index) => (
                                        message ?
                                            <HStack key={index} width="100%" gap="4px" color="Red.6">
                                                <IoAlertCircleOutline size={16} width="16px" />
                                                <Text fontSize="12px" fontWeight="400" lineHeight="150%">{message}</Text>
                                            </HStack> :
                                            null
                                    ))
                                }
                            </VStack> :
                            null
                    }
                </VStack>
            </VStack>
            <ProceedButton isLoading={isLoading} isDisabled={!formik.isValid} onClick={formik.submitForm} />
        </VStack>
    )
};

export function ProfilePictureInput ({ isInvalid, placeholder, isUploading, errorMessage, isUploaded, uploadProgress, files, getInputProps, getRootProps }: DefaultFileStateProps & SelectedFileStateProps) {
    const file = files?.[0];

    return (
        <VStack key={file ? "selected" : "default"} width="100%" gap="6px" {...getRootProps()}>
            <HStack width="100%" align="center" justify="space-between" gap="24px">
                <Flex as="label" htmlFor="dev-comp-logo" align="center" gap="10px">
                    <input {...getInputProps()} />
                    <Center width="90px" height="90px" border="2px solid" borderColor={isInvalid ? "Red.9" : "border_color.1"} rounded="full" overflow="hidden">
                        {
                            file?.preview ?
                                <Image src={file.preview} alt="Company logo" flex="1" width="100%" height="100%" objectFit="cover" /> :
                                <UserIcon boxSize="40px" baseColor={isInvalid ? "Red.6" : "Grey.1"} />
                        }
                    </Center>
                    <Center height="48px" rounded="full" border="1px solid" borderColor={isInvalid ? "Red.9" : "border_color.1"} color={isInvalid ? "Red.6" : "Grey.2"} px="20px">
                        <Text fontSize="16px" fontWeight="500" lineHeight="24px">{isUploading ? isUploaded ? "Uploaded!" : `${Math.round(uploadProgress)}%` : file ? "Change Photo" : placeholder || "Upload Photo"}</Text>
                    </Center>
                </Flex>
                <Tips />
            </HStack>
            {
                isInvalid ?
                    <VStack width="100%" gap="4px">
                        <HStack width="100%" gap="4px" color="Red.6">
                            <IoAlertCircleOutline size={16} width="16px" />
                            <Text fontSize="12px" fontWeight="400" lineHeight="150%">{errorMessage}</Text>
                        </HStack> 
                    </VStack> :
                    null
            }
        </VStack>
    )
};

export function Tips() {

    return (
        <Box position="relative">
            <Center className="peer" gap="4px" as="button">
                <LightbulbIcon boxSize="20px" baseColor="Green.1" />
                <Text fontSize="16px" fontWeight="500" lineHeight="100%" color="Green.1" textDecoration="underline">Profile Tips</Text>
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
                                    <Center width="24px" height="24px" color="Green.1"><Icon size={20} /></Center>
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
                    <Text width="100%" fontSize="13px" fontWeight="500" lineHeight="24px" textDecoration="underline" color="Green.1">See more profile building tips →</Text>
                </VStack>
            </Box>
        </Box>
    )
};