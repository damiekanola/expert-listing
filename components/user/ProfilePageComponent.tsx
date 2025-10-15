"use client";

import { Box, Button, Center, Heading, Grid, HStack, Skeleton, Text, useToast, VStack } from "@chakra-ui/react";
import { Suspense, useEffect, useMemo, useState } from "react";

import { useRouter } from "next/navigation";
import { Navbar } from "../layout/Navbar/Navbar";
import { useFilters } from "@/utils/hooks/useFilters";
import { Footer } from "../layout/Footer";
import Image from "next/image";
import { FiUser } from "react-icons/fi";
import EditUserProfile from "../auth/EditUser";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getUserDetail, updateProfile } from "@/app/api/auth";
import { object as YupObject, string as YupString } from "yup";
import FileInput, { CustomFile, DefaultFileStateProps, SelectedFileStateProps, UploadedFileLink } from "../auth/FileInput";
import { useFormik } from "formik";
import { MobileHeader } from "../home/HomeHeader";


interface ProfileDetail {
    label: string;
    description: string;
    isImage?: boolean;
    buttonText: string;
    buttonMobileText?: string;
    buttonAction?: () => void;
    value?: string;
    hideBorder?: boolean;
};

interface ProfileInformation {
    heading: string;
    details: ProfileDetail[];
};

function PropertyPageWithoutSuspenseBoundary() {
    const router = useRouter();
    const [screen, setScreen] = useState("");

    const handleScreen = (scrn: string) => () => setScreen(scrn);
    
    const {
        coordinates,
        location,
        locationSuggestions,
        isSuggestionsOpen,
        suggestionFetchError,
        handleSuggestionClick,
        handleLocationInputChange,
        removeLocation,
        submitFilters
    } = useFilters();
    
    const { isFetching, data, refetch } = useQuery({
        queryKey: ['get-user-details'],
        queryFn: getUserDetail
    });

    const pageInformations: ProfileInformation[] = useMemo(() => [
        {
            heading: "Personal Information",
            details: [
                {
                    label: "Name",
                    description: "Your first and last given names.",
                    buttonText: 'Edit',
                    value: `${data?.first_name || ''} ${data?.last_name || ''}`
                },
                {
                    label: "Screen Name",
                    description: "Your display name",
                    buttonText: 'Edit',
                    buttonAction: handleScreen("edit-display-name"),
                    value: data?.display_name
                },
                {
                    label: "Profile Photo",
                    description: "Personalize your profile pic with a custom photo.",
                    buttonText: 'Change',
                    isImage: true,
                    value: data?.profile_image
                },
                {
                    label: "Payments",
                    description: "Manage your saved cards and payment methods",
                    buttonText: 'Manage',
                },
            ]
        },
        {
            heading: "Manage my Account",
            details: [
                {
                    label: "Switch to Professional Account",
                    description: "Access business-grade tools, enhanced support, detailed analytics, and publishing features.",
                    buttonText: "Switch Account",
                    buttonAction: handleScreen("edit-professional-details")
                },
                {
                    label: "Password",
                    description: "Update your password to keep your account secure.",
                    buttonText: "Change Password",
                    buttonAction: handleScreen("change-password")
                },
                {
                    label: "Deactivate my account",
                    description: "This will shut down your account, but retain your information. You won't be able to sign in again until your account is reactivated.",
                    buttonText: "Deactivate my Account",
                    buttonMobileText: "Deactivate Account",
                    buttonAction: handleScreen("deactivate-account")
                },
            ]
        }
    ], [data]);

    if (!data && !isFetching) {
        router.push('/');
        return null;
    } else return (
        <>
        <Box width="100%" bg={{ md: "#FAFAFA", base: "background.2" }}>
            <Navbar 
                id="property-page-navbar" 
                isSticky
                coordinates={coordinates}
                location={location}
                suggestions={locationSuggestions}
                isSuggestionsOpen={isSuggestionsOpen}
                errorFetchingSuggestions={suggestionFetchError}
                handleSuggestionClick={handleSuggestionClick}
                handleLocationChange={handleLocationInputChange}
                removeLocation={removeLocation}
                submitFilters={submitFilters}
            />
            <MobileHeader isSticky />
            <Box width="100%" pt={{ md: "26px", base: "0" }} pb={{ md: "64px", base: "0" }} px={{ xl: "80px", lg: "40px", md: "32px", base: "0" }}>
                {
                    isFetching ?
                        <VStack width="100%" maxWidth="1360px" mx="auto" gap="28px">
                            <VStack pt={{ md: "0", base: "24px" }} px={{ md: "0", base: "24px" }} width="100%" gap="10px" align="flex-start">
                                <Skeleton width="100%" maxWidth="200px" height="32px" rounded="lg" />
                                <Skeleton width="100%" maxWidth="280px" height="16px" rounded="md" />
                            </VStack>
                            <VStack width="100%" gap="24px" borderTop="1px solid" borderX={{ md: "1px solid", base: "0" }} borderBottom={{ md: "1px solid", base: "0" }} bg="background.2" borderColor={{ md: "border_color.1", base: "border_color.1" }} p="24px">
                                {
                                    [
                                        [["64px", "280px", "64px"], ["80px", "200px", "100px"], ["80px", "320px", "64px"], ["64px", "280px", "84px"]], 
                                        [["64px", "280px", "64px"], ["80px", "200px", "100px"], ["80px", "320px", "64px"]
                                    ]].map((widths, index) => (
                                        <VStack key={index} width="100%" gap="24px" align="flex-start">
                                            <Skeleton width="100%" maxWidth="280px" height="32px" rounded="lg" />
                                            <VStack width="100%" gap="16px">
                                                {
                                                    widths.map(([titleMaxWidth, descMaxWidth, btnWidth], childIndex) => (
                                                        <HStack key={childIndex} width="100%" justify="space-between" gap="20px" align="center" pb="16px">
                                                            <VStack flex="1" align="flex-start" gap="8px">
                                                                <Skeleton width="100%" maxWidth={titleMaxWidth} height="16px" rounded="md" />
                                                                <Skeleton width="100%" maxWidth={descMaxWidth} height="16px" rounded="md" />
                                                            </VStack>
                                                            <Skeleton width={btnWidth} height="24px" rounded="md" />
                                                        </HStack>
                                                    ))
                                                }
                                            </VStack>
                                        </VStack>
                                    ))
                                }
                            </VStack>
                        </VStack> :
                        <VStack width="100%" maxWidth="1360px" mx="auto" gap={{ md: "28px", base: "0" }}>
                            <VStack width="100%" alignItems="flex-start" gap="10px" p={{ md: "0", base: "24px" }}>
                                <Heading fontSize="32px" fontWeight="600" lineHeight="100%" letterSpacing="0%" color="text.1">Profile</Heading>
                                <Text color="Grey.20" fontSize="16px" fontWeight="500" lineHeight="100%" letterSpacing="0%">Manage your account details and preferences.</Text>
                            </VStack>
                            <VStack width="100%" gap="24px" bg={{ md: "background.2", base: "transparent" }} borderTop="1px solid" borderX={{ md: "1px solid", base: "0" }} borderBottom={{ md: "1px solid", base: "0" }} borderColor={{ md: "border_color.1", base: "border_color.1" }} p="24px">
                                {
                                    pageInformations.map(({ heading, details }, index) => (
                                        <VStack key={heading} width="100%" gap="24px" align="flex-start">
                                            <Text fontSize={{ md: "24px", base: "20px" }} fontWeight="600" lineHeight="100%" letterSpacing="0%" color="text.1">{heading}</Text>
                                            <VStack width="100%" gap="16px">
                                                {
                                                    details.map(({ label, description, isImage, buttonText, buttonMobileText, buttonAction, value }) => (
                                                        <HStack 
                                                            key={label}
                                                            align="center" 
                                                            justify="space-between" 
                                                            gap="12px"
                                                            pb="16px" 
                                                            width="100%"
                                                            borderBottom="1px solid" 
                                                            borderColor="border_color.1"
                                                            _last={{ 
                                                                borderBottom: index === (pageInformations.length - 1) ? 
                                                                    "none" : 
                                                                    undefined
                                                            }}
                                                        >
                                                            <VStack flex="1" align="flex-start" gap="8px" width={{ md: "100%", base: "auto" }}>
                                                                <Text fontSize={{ md: "16px", base: "14px" }} fontWeight="600" lineHeight="100%" color="Grey.3">{label}</Text>
                                                                <Grid width="100%" columnGap="16px" rowGap="4px" gridTemplateColumns={{ md: "1fr", base: "1fr auto" }}>
                                                                    <Text fontSize={{ md: "16px", base: "14px" }} fontWeight="400" lineHeight="110%" color="Grey.20">{description}</Text>
                                                                        {
                                                                            isImage ?
                                                                                <ProfilePicture imageSrc={data?.profile_image} resetProfile={refetch} /> :
                                                                                    <>
                                                                                    <Box>
                                                                                        <Button onClick={buttonAction} display={{ md: "none", base: "block" }} variant="unstyled"  height="fit-content" lineHeight="100%" width="fit-content" color="Green.1" fontSize="16px" fontWeight="600">{buttonMobileText ? buttonMobileText : buttonText}</Button>  
                                                                                    </Box>                                                                              
                                                                                    {
                                                                                        value ?
                                                                                            <Text display={{ md: "none", base: "block" }} pt="4px" fontSize="16px" fontWeight="500" lineHeight="100%" letterSpacing="0%" color="Grey.2">{value}</Text> :
                                                                                            null
                                                                                    }
                                                                                    </>
                                                                        }
                                                                </Grid>
                                                            </VStack>
                                                            {
                                                                isImage ?
                                                                    <HStack display={{ md: "flex", base: "none" }} gap="12px">
                                                                        <ProfilePicture imageSrc={data?.profile_image} resetProfile={refetch} /> 
                                                                    </HStack>:
                                                                        <>
                                                                            {
                                                                                value ?
                                                                                    <Text display={{ md: "block", base: "none" }} fontSize="16px" fontWeight="500" lineHeight="100%" letterSpacing="0%" color="Grey.2">{value}</Text> :
                                                                                    null
                                                                            }
                                                                            <Button display={{ md: "block", base: "none" }} onClick={buttonAction} variant="unstyled" width="fit-content" color="Green.1" fontSize="16px" fontWeight="600">{buttonText}</Button>
                                                                        </>
                                                            }
                                                        </HStack>
                                                    ))
                                                }
                                            </VStack>
                                        </VStack>
                                    ))
                                }
                            </VStack>
                        </VStack>
                }
            </Box>
            <Footer />
        </Box>
        <EditUserProfile screen={screen} resetProfile={refetch} handleScreen={(val: string) => () => setScreen(val)} />
        </>
    )
};


const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB in bytes

function ProfilePicture({ imageSrc, resetProfile }: { imageSrc?: string; resetProfile: () => void; }) {
    const toast = useToast();
    const [isUploading, setIsUploading] = useState(false);
    const [canSubmit, setCanSubmit] = useState(false);

    const validationSchema = YupObject({
        profilePicture: YupString()
            .nullable()
            .required("Please upload a profile picture")
    });

    const formik = useFormik<{ profilePicture: string | null }>({
        validationSchema,
        initialValues: {
            profilePicture: null
        },
        validateOnMount: true,
        validateOnChange: true,
        onSubmit: async () => {
            try {
                await formik.validateForm();
                if (!formik.isValid) return;
                setIsUploading(true);
            } catch (error) {
                const description = (error as any)?.response?.data?.detail?.[0] || "Something went wrong when trying to submit the form, please try again.";

                toast({
                    position: "top-right",
                    title: 'Form submission failed.',
                    description,
                    status: 'error',
                    duration: 4000,
                    isClosable: true,
                });
            }
        },
    })

    const { isPending, mutate: mutateChangeProfilePicture } = useMutation({
        mutationFn: updateProfile,
        onSuccess: () => {
            resetProfile();
            toast({
                position: "top-right",
                title: 'Profile picture changed.',
                description: "Your profile picture has been changed successfully!",
                status: 'success',
                duration: 4000,
                isClosable: true,
            });
        },
        onError: () => {
            toast({
                position: "top-right",
                title: 'Something went wrong.',
                description: "Your profile picture could not be changed",
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
        }
    });

    const handleFile = (files: CustomFile[]) => {
        formik.setFieldValue("profilePicture", files[0]?.file?.name || null);
        formik.setFieldTouched("profilePicture", true);
        formik.setFieldError("profilePicture", undefined);
    };
    const handleError = (errMessage: string) => {
        formik.setFieldError("profiePicture", errMessage);
        formik.setFieldValue("profilePicture", null);
        formik.setFieldTouched("profilePicture", true);
    };
    const onUploadSuccess = (files: UploadedFileLink[]) => {
        const file = files[0];
        setIsUploading(false);
        mutateChangeProfilePicture({ profile_image: file.link });
    };
    const onUploadFailed = () => {
        setIsUploading(false);
    };

    const isLoading = isUploading || isPending || formik.isSubmitting;

    useEffect(() => {
        formik
            .validateForm()
            .then((result) => setCanSubmit(!result.profilePicture));
    }, [formik.values]);

    return (
        <>
            <FileInput
                category="profilePicture"
                placeholder="Change"
                handleFileChange={handleFile}
                handleFileError={handleError}
                onUploadSuccess={onUploadSuccess}
                onUploadFailed={onUploadFailed}
                acceptedFileTypes="image/jpg, image/jpeg, image/png"
                isInvalid={Boolean(formik.touched.profilePicture && !formik.isValid)}
                renderDefaultState={ProfilePictureDefaultState}
                renderSelectedState={ProfilePictureSelectedState}
                parentIsUploading={isUploading}
                maxFileSize={MAX_FILE_SIZE}
                defaultValue={imageSrc ? ([{ preview: imageSrc }] as (CustomFile & UploadedFileLink)[]): undefined}
            />
            {
                canSubmit ?
                    <Button 
                        onClick={formik.submitForm} 
                        isLoading={isLoading}
                        variant="unstyled"
                        display="flex" 
                        alignItems="center" 
                        justifyContent="center" 
                        px="16px" 
                        height="40px" 
                        rounded="full" 
                        bg="Green.1" 
                        color="White" 
                        _loading={{ opacity: 0.5, pointerEvents: "none" }} 
                        _disabled={{ opacity: 0.5, pointerEvents: "none" }}
                    >
                        <Box width="fit-content" fontSize="16px" fontWeight="600">Save</Box>
                    </Button> :
                    null
            }
        </>
    )
};

function ProfilePictureDefaultState({ placeholder, getInputProps, getRootProps }: DefaultFileStateProps) {
    return (
        <>
        <HStack gap="12px"{...getRootProps()}>
            <input {...getInputProps()} />
            <Center display={{ md: "flex", base: "none" }} width="40px" height="40px" cursor="pointer" rounded="full" border="1px solid" borderColor="border_color.1" color="Grey.20">
                <FiUser size={24} width="24px" />
            </Center>
            <Box width="fit-content" cursor="pointer" color="Green.1" fontSize="16px" fontWeight="600">{placeholder}</Box>
        </HStack>
        <Box display={{ md: "none", base: "block" }}>
            <Center width="40px" height="40px" cursor="pointer" rounded="full" border="1px solid" borderColor="border_color.1" color="Grey.20" {...getRootProps()}>
                <input {...getInputProps()} />
                <FiUser size={24} width="24px" />
            </Center>
        </Box>
        </>
    )
}

function ProfilePictureSelectedState({ files, getRootProps, getInputProps }: SelectedFileStateProps) {
    const file = files[0];

    return (
        <>
        <HStack gap="12px" {...getRootProps()}>
            <input {...getInputProps()} />
            <Box display={{ md: "block", base: "none" }}>
                {
                    file?.preview ?
                        <Image src={file.preview} alt="Profile picture" width={40} height={40} style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "50%", cursor: "pointer" }} /> :
                        <Center cursor="pointer" width="40px" height="40px" rounded="full" border="1px solid" borderColor="border_color.1" color="Grey.20">
                            <FiUser size={24} width="24px" />
                        </Center>
                }
            </Box>
            <Box width="fit-content" color="Green.1" fontSize="16px" fontWeight="600" cursor="pointer">Change</Box>
        </HStack>
        <Box display={{ md: "none", base: "block" }} {...getRootProps()}>
            <input {...getInputProps()} />
            {
                file?.preview ?
                    <Image src={file.preview} alt="Profile picture" width={40} height={40} style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "50%", cursor: "pointer" }} /> :
                    <Center cursor="pointer" width="40px" height="40px" rounded="full" border="1px solid" borderColor="border_color.1" color="Grey.20">
                        <FiUser size={24} width="24px" />
                    </Center>
            }
        </Box>
        </>
    )
}


export default function PropertyPageComponent() {
    return (
        <Suspense>
            <PropertyPageWithoutSuspenseBoundary />
        </Suspense>
    )
};