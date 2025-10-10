
import { Box, Heading, HStack, Text, useToast, VStack } from "@chakra-ui/react";
import FileInput, { CustomFile, DefaultFileStateProps, SelectedFileStateProps, UploadedFileLink } from "../FileInput";
import React, { useContext, useEffect, useRef, useState } from "react";
import { ProceedButton } from "../User";
import { AuthScreensProps } from "@/utils/types/general";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { getAuthVariable } from "@/utils/getters/auth";
import { ProfilePictureInput } from "../DevelopmentCompany/FinalStep";
import { registerBusiness } from "@/app/api/auth";
import { UserContext } from "@/app/context";
import { URL_REGEX } from "../DevelopmentCompany/SignUp";
import { IoAlertCircleOutline } from "react-icons/io5";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB in bytes

export default function FinalStep({ screen, handleGlobalScreen }: AuthScreensProps) {
    const { getUserDetails } = useContext(UserContext);
    const toast = useToast();

    const uploadedFileLinks = useRef<{ profilePic?: string; personalID?: string }>({});
    const formValues = useRef({ name: "", company_email: "", website: "", years_in_business: "", location: "", alternate_phone_number: "", registration_number: "", logo: "", kyc: { cac_document: "", personal_id: "" }});
    const [isUploading, setIsUploading] = useState({ profilePic: false, personalID: false });
    const [errorMessages, setErrorMessages] = useState<{ profilePic?: string; document?: string; personalID?: string }>({});

    const startUploading = () => setIsUploading({ profilePic: true, personalID: true });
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
        if (uploadedFileLinks.current.personalID && uploadedFileLinks.current.profilePic) {
            formValues.current.logo = uploadedFileLinks.current.personalID;
            formValues.current.kyc.personal_id = uploadedFileLinks.current.profilePic;
            uploadedFileLinks.current = {};
            mutateAsync(formValues.current);
        }
    };
    const onUploadFailed = () => {
        setIsUploading({ profilePic: false, personalID: false });
    };

    const validationSchema = Yup.object({
        personalID: Yup.string().nullable().required("Personal ID / Passport is required"),
        profilePic: Yup.string().nullable().required("A Profile picture is required"),
        name: Yup.string(),
        email: Yup.string().email("Invalid Email Address"),
        phone: Yup.string().required("Company phone number is required"),
        website: Yup.string().matches(URL_REGEX, "Invalid website URL").required("Website is required"),
        location: Yup.string().required("Location is required"),
        yearsInBusiness: Yup.string(),
        registrationNumber: Yup.string().required("Registration number is required")
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            profilePic: null,
            personalID: null,
            name: "",
            email: "",
            phone: "",
            website: "",
            location: "",
            yearsInBusiness: "",
            registrationNumber: ""
        },
        validateOnMount: true,
        validateOnChange: true,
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
            });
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
        }
    });
    
    const isProfilePicInvalid = Boolean(formik.touched.profilePic && errorMessages.profilePic && formik.dirty)
    const isLoading = formik.isSubmitting || isPending || isUploading.personalID || isUploading.profilePic;
    
    useEffect(() => {
        formik.validateForm()
            .then((result) => {
                setErrorMessages(result);
            });
    }, [formik.values])

    useEffect(() => {
        const body = getAuthVariable("developmentCompanyDetails", "object");
        
        if (!body) return;
        formik.setFieldValue("name", body.name);
        formik.setFieldValue("website", body.website);
        formik.setFieldValue("location", body.location);
        formik.setFieldValue("phone", body.alternate_phone_number);
        formik.setFieldValue("registrationNumber", body.registration_number);
    }, [screen]);

    return (
        <VStack width="100%" gap="24px">
            <VStack gap={{ md: "24px", base: "16px" }} width="100%" py="10px">
                <Heading width="100%" fontSize="25px" fontWeight="600" lineHeight="130%" color="text.1">{`Let’s Get to Know You More`}</Heading>
                <Text width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">Upload your documents to complete your verification and build trust with potential clients.</Text>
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
                            category="personalID"
                            placeholder="ID / Passport"
                            handleFileChange={handleFile('personalID')}
                            handleFileError={handleError('personalID')}
                            onUploadSuccess={onUploadSuccess}
                            onUploadFailed={onUploadFailed}
                            acceptedFileTypes="image/jpg, image/jpeg, image/png, application/pdf"
                            isInvalid={Boolean(formik.dirty && formik.touched.personalID && errorMessages.personalID)}
                            parentIsUploading={isUploading.personalID}
                            maxFileSize={MAX_FILE_SIZE}
                        />
                    </Box>
                    {
                        (formik.touched.personalID && errorMessages.personalID && formik.dirty) ?
                            <VStack width="100%" gap="4px">
                                {
                                    [formik.touched.personalID ? errorMessages.personalID : ''].map((message, index) => (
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